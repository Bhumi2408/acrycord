"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/* ------------------------------------------------------------------ *
 * Scene is overlaid on the podium background (1672 x 941). The section
 * shows rows CROP_Y..941 of it (VIEW_H tall); the canvas box covers the
 * image from x = CROP_X to the right edge.
 * ------------------------------------------------------------------ */
export const IMG_W = 1671;
export const IMG_H = 941;
export const CROP_X = 600;
export const CROP_Y = 20;
const VIEW_H = IMG_H - CROP_Y;
const PODIUM = { x: 1046, y: 775 }; // podium top centre (image px)
const PPM = 505; // image px per metre — sets chair size
const EL = 0.125; // camera elevation (rad)
const DIST = 5.2; // camera distance (m)
const TARGET_Y = 0.42;
const BASE_ROT = -0.5; // resting orientation: open side faces viewer-left

// Chair footprint: superellipse, round at the back, squarer at the front.
const A = 0.46;
const B = 0.4;
const ZC = -0.02;
const TH_M = 2.08; // how far the arms wrap round (rad from back)
const Y_BASE = 0.42; // top of woven base band
const rimH = (th) => 0.64 + 0.17 * (0.5 + 0.5 * Math.cos((Math.PI * th) / TH_M));

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
function foot(th, s, y) {
  const n = 2.2 + 1.8 * smooth(1.2, 2.7, Math.abs(th));
  const sn = Math.sin(th);
  const cs = Math.cos(th);
  const x = s * A * Math.sign(sn) * Math.pow(Math.abs(sn), 2 / n);
  const z = ZC - s * B * Math.sign(cs) * Math.pow(Math.abs(cs), 2 / n);
  return new THREE.Vector3(x, y, z);
}

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t) => {
  const c1 = 1.5;
  return 1 + (c1 + 1) * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

/* ----------------------------- textures ----------------------------- */
function ropeTexture() {
  // Twisted 3-ply rope, tiles in both directions. u = along rope, v = around.
  const W = 192;
  const H = 64;
  const P = 24;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  const img = ctx.createImageData(W, H);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const d = ((((x + y * 0.75) % P) + P) % P) / P;
      const ply = Math.pow(Math.sin(Math.PI * d), 0.55);
      const fib = 0.5 + 0.5 * Math.sin(d * Math.PI * 2 * 4 + (x - y) * 0.15);
      let v = 0.5 + 0.42 * ply + 0.07 * fib * ply + (rnd() - 0.5) * 0.05;
      v = Math.max(0, Math.min(1, v));
      const i = (y * W + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v * 255;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function fabricTexture() {
  const S = 128;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const ctx = c.getContext("2d");
  const img = ctx.createImageData(S, S);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const weave = ((x >> 1) + (y >> 1)) % 2 ? 0.96 : 0.9;
      const v = weave + (Math.random() - 0.5) * 0.08;
      const i = (y * S + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = Math.min(255, v * 255);
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(10, 10);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function grainTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#c99560";
  ctx.fillRect(0, 0, 64, 256);
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * 64;
    ctx.strokeStyle = `rgba(${120 + Math.random() * 40},${70 + Math.random() * 30},30,${0.15 + Math.random() * 0.2})`;
    ctx.lineWidth = 0.5 + Math.random() * 1.5;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + 3, 80, x - 3, 170, x + 1, 256);
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ------------------------- rope material/mesh ------------------------ */
// Colour "flows" along each rope: uProg sweeps 0 → 1.12 along aRopeU,
// replacing uOld with uNew, with a soft glow at the front of the sweep.
function ropeMaterial(tex, colour) {
  const u = {
    uOld: { value: colour.clone() },
    uNew: { value: colour.clone() },
    uProg: { value: 0 },
    uDir: { value: 1 },
  };
  const m = new THREE.MeshStandardMaterial({
    map: tex,
    bumpMap: tex,
    bumpScale: 1.1,
    roughness: 0.8,
    metalness: 0,
  });
  m.userData.u = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nattribute float aRopeU;\nvarying float vRopeU;"
      )
      .replace("#include <uv_vertex>", "#include <uv_vertex>\nvRopeU = aRopeU;");
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <common>",
        "#include <common>\nuniform vec3 uOld;\nuniform vec3 uNew;\nuniform float uProg;\nuniform float uDir;\nvarying float vRopeU;"
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float rc = uDir > 0.0 ? vRopeU : 1.0 - vRopeU;
        float k = 1.0 - smoothstep(uProg - 0.08, uProg, rc);
        float glow = smoothstep(uProg - 0.12, uProg - 0.04, rc) * (1.0 - smoothstep(uProg - 0.04, uProg, rc));
        diffuseColor.rgb *= mix(uOld, uNew, k) * (1.0 + 1.3 * glow);`
      );
  };
  m.customProgramCacheKey = () => "acry-rope";
  return m;
}

function ropeGeometry(curve, radius, { tubular = 48, radial = 8, closed = false, wrap = 1 } = {}) {
  const g = new THREE.TubeGeometry(curve, tubular, radius, radial, closed);
  const uv = g.attributes.uv;
  const along = new Float32Array(uv.count);
  const scale = (curve.getLength() / (3 * 2 * Math.PI * radius)) * wrap;
  for (let i = 0; i < uv.count; i++) {
    along[i] = uv.getX(i);
    uv.setX(i, uv.getX(i) * scale);
  }
  g.setAttribute("aRopeU", new THREE.BufferAttribute(along, 1));
  g.userData.tubular = tubular;
  g.userData.radial = radial;
  return g;
}

function setGrow(mesh, p) {
  const { tubular, radial } = mesh.geometry.userData;
  const segs = Math.round(Math.min(1, Math.max(0, p)) * tubular);
  mesh.geometry.setDrawRange(0, segs * radial * 6);
}

/* ------------------------------- scene ------------------------------- */
function buildScene(canvas, initialHex) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.45;

  const camera = new THREE.PerspectiveCamera(20, 1, 0.1, 50);

  // Lights — warm sun from the left like the background's leaf shadows.
  scene.add(new THREE.HemisphereLight(0xfff4e2, 0xb8a98c, 0.75));
  const sun = new THREE.DirectionalLight(0xfff0d6, 2.1);
  sun.position.set(-2.4, 3.6, 2.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -1.4;
  sun.shadow.camera.right = 1.4;
  sun.shadow.camera.top = 1.6;
  sun.shadow.camera.bottom = -1.0;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 9;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 4;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xffd9a0, 1.3);
  rim.position.set(2, 2.2, -2.5);
  scene.add(rim);

  // Shadow catcher on the podium top
  const catcher = new THREE.Mesh(
    new THREE.CircleGeometry(0.7, 64),
    new THREE.ShadowMaterial({ opacity: 0.22 })
  );
  catcher.rotation.x = -Math.PI / 2;
  catcher.position.y = 0.001;
  catcher.receiveShadow = true;
  scene.add(catcher);

  const ropeTex = ropeTexture();
  const woodTex = grainTexture();
  const fabricTex = fabricTexture();
  const colour = new THREE.Color(initialHex);

  const chair = new THREE.Group();
  chair.rotation.y = BASE_ROT;
  chair.position.z = -0.08;
  scene.add(chair);

  const ropes = []; // { mesh, kind, order, dir }
  const addRope = (geo, parent, kind, order, dir) => {
    const mesh = new THREE.Mesh(geo, ropeMaterial(ropeTex, colour));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    ropes.push({ mesh, kind, order, dir });
    return mesh;
  };

  /* --- wooden legs + apron --- */
  const wood = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.5, metalness: 0 });
  const legs = [
    [0.31, -0.29],
    [-0.31, -0.29],
    [0.31, 0.25],
    [-0.31, 0.25],
  ];
  for (const [x, z] of legs) {
    const top = new THREE.Vector3(x, 0.31, z);
    const bot = new THREE.Vector3(x * 1.2, 0, z + Math.sign(z) * 0.07);
    const len = top.distanceTo(bot);
    const g = new THREE.CylinderGeometry(0.022, 0.014, len, 20);
    const leg = new THREE.Mesh(g, wood);
    leg.position.copy(top).add(bot).multiplyScalar(0.5);
    leg.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      top.clone().sub(bot).normalize()
    );
    leg.castShadow = true;
    chair.add(leg);
  }
  const ring = (s, y, n = 96) => {
    const pts = [];
    for (let i = 0; i < n; i++) pts.push(foot((i / n) * Math.PI * 2 - Math.PI, s, y));
    return new THREE.CatmullRomCurve3(pts, true, "centripetal");
  };
  const apron = new THREE.Mesh(new THREE.TubeGeometry(ring(0.96, 0.305), 160, 0.024, 12, true), wood);
  apron.castShadow = true;
  chair.add(apron);

  /* --- woven base band --- */
  [0.335, 0.36, 0.385, 0.41].forEach((y, j) => {
    addRope(ropeGeometry(ring(0.985, y), 0.0128, { tubular: 200, radial: 8, closed: true }), chair, "base", j, 1);
  });

  /* --- vertical strands round the back and arms --- */
  const N = 48;
  for (let i = 0; i < N; i++) {
    const th = -TH_M + 0.05 + ((2 * TH_M - 0.1) * i) / (N - 1);
    const top = rimH(th);
    const curve = new THREE.CatmullRomCurve3([
      foot(th, 0.975, Y_BASE - 0.015),
      foot(th, 1.03, Y_BASE + (top - Y_BASE) * 0.45),
      foot(th, 1.0, top - 0.01),
    ]);
    // order: rope enters on the right (th > 0), so weave right → left
    addRope(ropeGeometry(curve, 0.0088, { tubular: 28, radial: 6 }), chair, "strand", 1 - i / (N - 1), -1);
  }

  /* --- horizontal weave rows low on the back --- */
  [0.455, 0.485].forEach((y, j) => {
    const pts = [];
    for (let k = 0; k <= 60; k++) {
      const th = -TH_M + 0.04 + ((2 * TH_M - 0.08) * k) / 60;
      pts.push(foot(th, 1.005, y));
    }
    addRope(ropeGeometry(new THREE.CatmullRomCurve3(pts), 0.0098, { tubular: 140, radial: 6 }), chair, "row", j, -1);
  });

  /* --- wrapped top rim, rolling down at the arm fronts --- */
  {
    const pts = [foot(-TH_M - 0.1, 0.97, Y_BASE + 0.005), foot(-TH_M - 0.07, 0.995, Y_BASE + 0.12)];
    for (let k = 0; k <= 40; k++) {
      const th = -TH_M + (2 * TH_M * k) / 40;
      pts.push(foot(th, 1.0, rimH(th)));
    }
    pts.push(foot(TH_M + 0.07, 0.995, Y_BASE + 0.12), foot(TH_M + 0.1, 0.97, Y_BASE + 0.005));
    const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    addRope(ropeGeometry(curve, 0.027, { tubular: 260, radial: 12, wrap: 2.2 }), chair, "rim", 0, -1);
  }

  /* --- cushions + pillow --- */
  const fabric = new THREE.MeshPhysicalMaterial({
    color: 0xe9dfcf,
    map: fabricTex,
    bumpMap: fabricTex,
    bumpScale: 0.4,
    roughness: 1,
    sheen: 0.5,
    sheenRoughness: 0.8,
    sheenColor: new THREE.Color(0xffffff),
  });
  const seatShape = new THREE.Shape();
  for (let i = 0; i <= 80; i++) {
    const p = foot((i / 80) * Math.PI * 2 - Math.PI, 0.86, 0);
    if (i === 0) seatShape.moveTo(p.x, -p.z);
    else seatShape.lineTo(p.x, -p.z);
  }
  const seatGeo = new THREE.ExtrudeGeometry(seatShape, {
    depth: 0.07,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.035,
    bevelSegments: 6,
    curveSegments: 4,
  });
  seatGeo.rotateX(-Math.PI / 2);
  {
    const p = seatGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      if (p.getY(i) > 0.06) {
        const r2 = (p.getX(i) / 0.4) ** 2 + ((p.getZ(i) - ZC) / 0.36) ** 2;
        p.setY(i, p.getY(i) + 0.018 * Math.max(0, 1 - r2));
      }
    }
    seatGeo.computeVertexNormals();
  }
  const seat = new THREE.Mesh(seatGeo, fabric);
  seat.position.y = 0.43;
  seat.castShadow = seat.receiveShadow = true;
  chair.add(seat);

  const backGeo = new RoundedBoxGeometry(0.68, 0.36, 0.17, 10, 0.07);
  {
    const p = backGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const nx = p.getX(i) / 0.34;
      const ny = p.getY(i) / 0.18;
      const e = Math.min(1, Math.pow(nx ** 4 + ny ** 4, 0.25));
      const z = p.getZ(i) * (0.55 + 0.45 * Math.sqrt(Math.max(0, 1 - e * e)));
      p.setZ(i, z + 0.6 * p.getX(i) * p.getX(i));
    }
    backGeo.computeVertexNormals();
  }
  const back = new THREE.Mesh(backGeo, fabric);
  back.position.set(0, 0.72, ZC - 0.27);
  back.rotation.x = -0.22;
  back.castShadow = back.receiveShadow = true;
  chair.add(back);

  const pillowGeo = new RoundedBoxGeometry(0.38, 0.36, 0.17, 10, 0.075);
  {
    const p = pillowGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const nx = p.getX(i) / 0.19;
      const ny = p.getY(i) / 0.18;
      const e = Math.min(1, Math.pow(Math.pow(Math.abs(nx), 4) + Math.pow(Math.abs(ny), 4), 0.25));
      // thick, puffy middle tapering to thin seams; corners pulled out a little
      p.setZ(i, p.getZ(i) * (0.18 + 0.82 * Math.sqrt(Math.max(0, 1 - e * e))));
      const corner = Math.abs(nx * ny);
      p.setX(i, p.getX(i) * (1 + 0.08 * corner));
      p.setY(i, p.getY(i) * (1 + 0.08 * corner));
    }
    pillowGeo.computeVertexNormals();
  }
  const pillow = new THREE.Mesh(
    pillowGeo,
    new THREE.MeshPhysicalMaterial({
      color: 0x5d5e63, // charcoal, matches the grey theme
      map: fabricTex,
      bumpMap: fabricTex,
      bumpScale: 0.5,
      roughness: 1,
      sheen: 0.6,
      sheenRoughness: 0.6,
      sheenColor: new THREE.Color(0xb9babe),
    })
  );
  pillow.position.set(0.07, 0.665, ZC - 0.13);
  pillow.rotation.set(-0.32, -0.28, 0.12);
  pillow.castShadow = pillow.receiveShadow = true;
  chair.add(pillow);
  const softs = [seat, back, pillow];

  /* --- feed rope: braid from top-right that fans into the chair --- */
  const toWorld = (v) => v.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), BASE_ROT).add(chair.position);
  // Enters from beyond the right edge of the page (so it's never visibly
  // cut off) with a soft sag before fanning into the chair.
  const braidPath = new THREE.CatmullRomCurve3([
    new THREE.Vector3(2.2, 1.34, -0.52),
    new THREE.Vector3(1.6, 1.17, -0.45),
    new THREE.Vector3(1.12, 1.13, -0.36),
    new THREE.Vector3(0.8, 1.04, -0.3),
  ]);
  const M = 200;
  const frames = braidPath.computeFrenetFrames(M, false);
  const braidLen = braidPath.getLength();
  for (let k = 0; k < 3; k++) {
    const pts = [];
    for (let i = 0; i <= M; i++) {
      const t = i / M;
      const c = braidPath.getPointAt(t);
      const r = 0.036 * (1 + 0.5 * smooth(0.82, 1, t));
      const phi = (2 * Math.PI * k) / 3 + (t * braidLen * 2 * Math.PI) / 0.32;
      pts.push(
        c
          .add(frames.normals[i].clone().multiplyScalar(r * Math.cos(phi)))
          .add(frames.binormals[i].clone().multiplyScalar(r * Math.sin(phi)))
      );
    }
    addRope(ropeGeometry(new THREE.CatmullRomCurve3(pts), 0.034, { tubular: 260, radial: 10 }), scene, "braid", k, 1);
  }
  const braidEnd = braidPath.getPointAt(1);
  const braidDir = braidPath.getTangentAt(1);
  const FAN = 9;
  for (let k = 0; k < FAN; k++) {
    const th = 0.35 + (1.05 * k) / (FAN - 1);
    const end = toWorld(foot(th, 1.0, rimH(th) + 0.02));
    const start = braidEnd
      .clone()
      .add(new THREE.Vector3((k - (FAN - 1) / 2) * 0.012, ((k % 3) - 1) * 0.012, 0));
    const c1 = start.clone().add(braidDir.clone().multiplyScalar(0.22)).add(new THREE.Vector3(0, 0.02, 0));
    const c2 = end.clone().add(new THREE.Vector3(0.05, 0.16, 0.02));
    const curve = new THREE.CubicBezierCurve3(start, c1, c2, end);
    addRope(ropeGeometry(curve, 0.0085, { tubular: 60, radial: 6 }), scene, "fan", k / (FAN - 1), 1);
  }

  /* ---------------------------- layout ---------------------------- */
  const target = new THREE.Vector3(0, TARGET_Y, 0);
  camera.position.set(0, TARGET_Y + DIST * Math.sin(EL), DIST * Math.cos(EL));
  camera.lookAt(target);

  function resize(W, H) {
    if (!W || !H) return;
    const s = H / VIEW_H;
    const ppm = PPM * s;
    const tx = ((PODIUM.x - CROP_X) / (IMG_W - CROP_X)) * W;
    const ty = (PODIUM.y - CROP_Y) * s - TARGET_Y * ppm * Math.cos(EL);
    const fullW = 2 * Math.max(tx, W - tx);
    const fullH = 2 * Math.max(ty, H - ty);
    camera.aspect = fullW / fullH;
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(fullH / (2 * DIST * ppm)));
    camera.setViewOffset(fullW, fullH, fullW / 2 - tx, fullH / 2 - ty, W, H);
    camera.updateProjectionMatrix();
    renderer.setSize(W, H, false);
  }

  /* --------------------------- animation --------------------------- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timer = new THREE.Timer();
  const st = {
    flows: [], // { u, t0, dur }
    build: null, // t0
    built: false,
  };

  // Compile every shader up front so the build-in doesn't hitch when the
  // (initially empty) ropes first draw.
  renderer.compile(scene, camera);

  // Hidden until the build animation runs.
  ropes.forEach((r) => setGrow(r.mesh, 0));
  softs.forEach((m) => m.scale.setScalar(0.0001));

  const buildTiming = (r) => {
    switch (r.kind) {
      case "braid": return [0, 0.9];
      case "fan": return [0.65 + r.order * 0.25, 0.5];
      case "base": return [1.0 + r.order * 0.12, 0.45];
      case "strand": return [1.35 + r.order * 1.1, 0.4];
      case "row": return [2.3 + r.order * 0.15, 0.6];
      case "rim": return [2.5, 0.75];
      default: return [0, 0.5];
    }
  };
  const flowTiming = (r) => {
    switch (r.kind) {
      case "braid": return [0, 0.8];
      case "fan": return [0.55 + r.order * 0.2, 0.45];
      case "rim": return [0.85, 1.2];
      case "strand": return [0.95 + r.order * 1.0, 0.45];
      case "row": return [1.5 + r.order * 0.15, 0.9];
      case "base": return [1.6 + r.order * 0.12, 0.9];
      default: return [0, 0.5];
    }
  };

  function startBuild() {
    if (st.built || st.build !== null) return;
    if (reduce) {
      ropes.forEach((r) => setGrow(r.mesh, 1));
      softs.forEach((m) => m.scale.setScalar(1));
      st.built = true;
      return;
    }
    timer.update();
    st.build = timer.getElapsed();
  }

  function setColour(hex) {
    const c = new THREE.Color(hex);
    timer.update();
    const now = timer.getElapsed();
    const k = reduce ? 0.35 : 1;
    st.flows = ropes.map((r) => {
      const u = r.mesh.material.userData.u;
      u.uOld.value.copy(u.uProg.value > 0.5 ? u.uNew.value : u.uOld.value);
      u.uNew.value.copy(c);
      u.uProg.value = 0;
      u.uDir.value = r.dir;
      const [d, dur] = flowTiming(r);
      return { u, t0: now + d * k, dur: dur * k };
    });
  }

  function frame() {
    timer.update();
    const t = timer.getElapsed();

    // build-in
    if (st.build !== null) {
      const bt = t - st.build;
      let done = true;
      for (const r of ropes) {
        const [d, dur] = buildTiming(r);
        const p = (bt - d) / dur;
        if (p < 1) done = false;
        setGrow(r.mesh, easeOut(Math.min(1, Math.max(0, p))));
      }
      softs.forEach((m, i) => {
        const p = Math.min(1, Math.max(0, (bt - 2.9 - i * 0.18) / 0.55));
        if (p < 1) done = false;
        m.scale.setScalar(Math.max(0.0001, easeOutBack(p)));
      });
      if (done) {
        st.build = null;
        st.built = true;
      }
    }

    // colour flow
    if (st.flows.length) {
      let done = true;
      for (const f of st.flows) {
        const p = Math.min(1, Math.max(0, (t - f.t0) / f.dur));
        if (p < 1) done = false;
        f.u.uProg.value = easeInOut(p) * 1.14;
      }
      if (done) {
        for (const f of st.flows) {
          f.u.uOld.value.copy(f.u.uNew.value);
          f.u.uProg.value = 0;
        }
        st.flows = [];
      }
    }

    // Gentle half-turn sway only — a full spin would pull the chair away
    // from the feed rope.
    const sway = reduce ? 0 : 0.06 * Math.sin(t * 0.6);
    chair.rotation.y = BASE_ROT + sway;

    renderer.render(scene, camera);
  }

  function dispose() {
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) o.material.dispose();
    });
    ropeTex.dispose();
    woodTex.dispose();
    fabricTex.dispose();
    envTex.dispose();
    pmrem.dispose();
    renderer.dispose();
  }

  return { resize, frame, setColour, startBuild, dispose };
}

/* ------------------------------ component ----------------------------- */
export default function RopeChairScene({ colour, className = "" }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const apiRef = useRef(null);
  const firstColour = useRef(colour);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    let api;
    try {
      api = buildScene(canvas, firstColour.current);
    } catch {
      return; // no WebGL: the podium background still shows
    }
    apiRef.current = api;

    let raf = 0;
    let visible = false;
    const loop = () => {
      api.frame();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      api.resize(Math.round(width), Math.round(height));
      if (!visible) api.frame();
    });
    ro.observe(wrap);

    // Measure visibility directly; IntersectionObserver only tells us *when*
    // to look (a missed crossing would otherwise leave the chair unbuilt).
    const check = () => {
      const r = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const shown = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
      visible = shown > 0;
      if (!visible) return;
      if (shown / Math.max(1, r.height) > 0.25) api.startBuild();
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(check, { threshold: [0, 0.25, 0.5] });
    io.observe(wrap);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    const first = requestAnimationFrame(check);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      ro.disconnect();
      io.disconnect();
      api.dispose();
      apiRef.current = null;
    };
  }, []);

  const shownColour = useRef(colour);
  useEffect(() => {
    if (!apiRef.current || colour === shownColour.current) return;
    shownColour.current = colour;
    apiRef.current.setColour(colour);
  }, [colour]);

  return (
    <div ref={wrapRef} className={className}>
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        aria-label="3D chair woven from the selected rope colour"
        role="img"
      />
    </div>
  );
}
