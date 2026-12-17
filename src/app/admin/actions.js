"use server";

import { randomBytes } from "node:crypto";
import sharp from "sharp";
import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import {
  checkPassword,
  createSession,
  destroySession,
  isConfigured,
  requireAdmin,
} from "@/lib/auth";
import { readSiteData, updateSiteData, SITE_TAG } from "@/lib/site-data";

const text = (v, max) => String(v ?? "").trim().slice(0, max);
const newId = () => randomBytes(6).toString("hex");

/**
 * Applies one change to the site data and uploads (queued, see updateSiteData)
 * and refreshes pages. `change(data, files)` — see updateSiteData.
 */
async function mutate(change) {
  let result;
  try {
    result = await updateSiteData(change);
  } catch (err) {
    console.error("Admin save failed:", err);
    return { error: "Could not save — please try again in a moment." };
  }
  if (!result?.error) {
    updateTag(SITE_TAG); // public pages
    refresh(); // the admin view itself
  }
  return result;
}

/* ------------------------------ session ------------------------------ */

export async function login(_prev, formData) {
  if (!isConfigured()) {
    return { error: "Admin login is not set up. Add ADMIN_PASSWORD and ADMIN_SECRET to the server environment." };
  }
  if (!checkPassword(String(formData.get("password") ?? ""))) {
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return { error: "Incorrect password." };
  }
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

/* ------------------------------ helpers ------------------------------ */

const HEX = /^#[0-9a-f]{6}$/;
const LISTS = new Set(["colours", "products", "weaves"]);

const IMAGE_TYPES = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };
const MAX_IMAGE = 4 * 1024 * 1024;

function looksLikeImage(buf, type) {
  if (type === "image/jpeg") return buf[0] === 0xff && buf[1] === 0xd8;
  if (type === "image/png") return buf.subarray(0, 4).toString("hex") === "89504e47";
  if (type === "image/webp") return buf.subarray(0, 4).toString() === "RIFF" && buf.subarray(8, 12).toString() === "WEBP";
  return false;
}

const hasFile = (file) => file && typeof file !== "string" && file.size > 0;

/** Case- and space-insensitive comparison key, for duplicate checks. */
const norm = (v) => String(v ?? "").toLowerCase().replace(/\s+/g, " ").trim();

/** Another item (not the one being edited) whose field matches. */
const clash = (list, id, field, value) => list.find((x) => x.id !== id && norm(x[field]) === norm(value));

/**
 * Validates an uploaded image and converts it to an optimised WebP.
 * Returns { image, w, h, data } or { error }; the change that uses it saves
 * `data` with files.add(image, data).
 */
async function storeImage(file, width) {
  if (!IMAGE_TYPES[file.type]) return { error: "Image must be JPG, PNG or WebP." };
  if (file.size > MAX_IMAGE) return { error: "Image must be 4 MB or smaller." };
  const buf = Buffer.from(await file.arrayBuffer());
  if (!looksLikeImage(buf, file.type)) return { error: "That file is not a valid image." };
  let out;
  try {
    out = await sharp(buf).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer({ resolveWithObject: true });
  } catch {
    return { error: "That file is not a valid image." };
  }
  return { image: `/uploads/${newId()}.webp`, w: out.info.width, h: out.info.height, data: out.data };
}

async function removeFrom(list, id) {
  await mutate((data, files) => {
    const item = data[list].find((x) => x.id === id);
    if (!item) return { error: "already removed" };
    data[list] = data[list].filter((x) => x.id !== id);
    files.drop(item.image); // only admin uploads are deleted, never /images/…
  });
}

/** Moves an item one place up or down in its list (display order). */
export async function moveItem(formData) {
  await requireAdmin();
  const list = String(formData.get("list"));
  const id = String(formData.get("id"));
  const dir = formData.get("dir") === "up" ? -1 : 1;
  if (!LISTS.has(list)) return;
  await mutate((data) => {
    const i = data[list].findIndex((x) => x.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= data[list].length) return { error: "nothing to move" };
    [data[list][i], data[list][j]] = [data[list][j], data[list][i]];
  });
}

/* ------------------------------ colours ------------------------------ */

/** Adds a colour, or updates one when the form carries its id. */
export async function saveColour(_prev, formData) {
  await requireAdmin();
  const id = text(formData.get("id"), 40);
  const name = text(formData.get("name"), 40);
  const code = text(formData.get("code"), 20).toUpperCase();
  const hex = text(formData.get("hex"), 7).toLowerCase();

  if (!name) return { error: "Enter a colour name." };
  if (!code) return { error: "Enter the colour code." };
  if (!HEX.test(hex)) return { error: "Pick a valid colour." };

  return mutate((data) => {
    if (clash(data.colours, id, "code", code)) return { error: `A colour with code ${code} already exists.` };
    const sameName = clash(data.colours, id, "name", name);
    if (sameName) return { error: `A colour named "${sameName.name}" already exists (${sameName.code}).` };
    if (id) {
      const c = data.colours.find((x) => x.id === id);
      if (!c) return { error: "That colour no longer exists." };
      Object.assign(c, { name, code, hex });
      return { ok: `${name} updated.`, reset: newId(), done: true };
    }
    data.colours.push({ id: newId(), name, code, hex });
    return { ok: `${name} added.`, reset: newId() };
  });
}

export async function removeColour(formData) {
  await requireAdmin();
  await removeFrom("colours", String(formData.get("id")));
}

/* ------------------------------ products ----------------------------- */

/** Adds a product, or updates one when the form carries its id (image optional on edit). */
export async function saveProduct(_prev, formData) {
  await requireAdmin();
  const id = text(formData.get("id"), 40);
  const size = text(formData.get("size"), 20);
  const name = text(formData.get("name"), 60);
  const details = {
    material: text(formData.get("material"), 80),
    yarn: text(formData.get("yarn"), 60),
    colours: text(formData.get("colours"), 60),
  };
  const file = formData.get("image");

  if (!size) return { error: "Enter the product size or title (e.g. 5MM)." };
  if (!name) return { error: "Enter the product name." };
  if (!id && !hasFile(file)) return { error: "Choose a product image." };
  const isDuplicate = (products) =>
    products.find((p) => p.id !== id && norm(p.size) === norm(size) && norm(p.name) === norm(name));
  if (isDuplicate((await readSiteData()).products)) {
    return { error: `"${size} ${name}" already exists.` };
  }

  let upload = null;
  if (hasFile(file)) {
    upload = await storeImage(file, 900);
    if (upload.error) return upload;
  }

  return mutate((data, files) => {
    if (isDuplicate(data.products)) return { error: `"${size} ${name}" already exists.` };
    if (upload) files.add(upload.image, upload.data);
    if (id) {
      const p = data.products.find((x) => x.id === id);
      if (!p) return { error: "That product no longer exists." };
      if (upload) {
        files.drop(p.image);
        p.image = upload.image;
      }
      Object.assign(p, { size, name, ...details });
      return { ok: `${size} ${name} updated.`, reset: newId(), done: true };
    }
    data.products.push({ id: newId(), size, name, ...details, image: upload.image });
    return { ok: `${size} ${name} added.`, reset: newId() };
  });
}

export async function removeProduct(formData) {
  await requireAdmin();
  await removeFrom("products", String(formData.get("id")));
}

/* ---------------------------- wicker weaves -------------------------- */

/** Adds a synthetic wicker weave, or updates one when the form carries its id. */
export async function saveWeave(_prev, formData) {
  await requireAdmin();
  const id = text(formData.get("id"), 40);
  const code = text(formData.get("code"), 20).toUpperCase();
  const name = text(formData.get("name"), 60);
  const hex = text(formData.get("hex"), 7).toLowerCase();
  const fields = {
    summary: text(formData.get("summary"), 160),
    finish: text(formData.get("finish"), 60),
    texture: text(formData.get("texture"), 60),
    pattern: text(formData.get("pattern"), 60),
    width: text(formData.get("width"), 40),
    tags: text(formData.get("tags"), 80),
  };
  const file = formData.get("image");

  if (!code) return { error: "Enter the weave code (e.g. RW-06)." };
  if (!name) return { error: "Enter the weave name." };
  if (!HEX.test(hex)) return { error: "Pick a valid colour." };
  if (!id && !hasFile(file)) return { error: "Choose a photo of the weave sample." };
  const duplicateError = (weaves) => {
    if (clash(weaves, id, "code", code)) return `A weave with code ${code} already exists.`;
    const same = clash(weaves, id, "name", name);
    return same ? `A weave named "${same.name}" already exists (${same.code}).` : null;
  };
  const early = duplicateError((await readSiteData()).weaves);
  if (early) return { error: early };

  let upload = null;
  if (hasFile(file)) {
    upload = await storeImage(file, 1200);
    if (upload.error) return upload;
  }

  return mutate((data, files) => {
    const dup = duplicateError(data.weaves);
    if (dup) return { error: dup };
    if (upload) files.add(upload.image, upload.data);
    const photo = upload ? { image: upload.image, w: upload.w, h: upload.h } : {};
    if (id) {
      const w = data.weaves.find((x) => x.id === id);
      if (!w) return { error: "That weave no longer exists." };
      if (upload) files.drop(w.image);
      Object.assign(w, { code, name, hex, ...fields }, photo);
      return { ok: `${code} ${name} updated.`, reset: newId(), done: true };
    }
    data.weaves.push({ id: newId(), code, name, hex, ...fields, ...photo });
    return { ok: `${code} ${name} added.`, reset: newId() };
  });
}

export async function removeWeave(formData) {
  await requireAdmin();
  await removeFrom("weaves", String(formData.get("id")));
}

/* ------------------------------ contact ------------------------------ */

export async function saveContact(_prev, formData) {
  await requireAdmin();
  const email = text(formData.get("email"), 120);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email address." };
  }
  const contact = {
    phone: text(formData.get("phone"), 40),
    whatsapp: text(formData.get("whatsapp"), 40),
    email,
    address: text(formData.get("address"), 400),
  };
  return mutate((data) => {
    data.contact = contact;
    return { ok: "Contact details saved." };
  });
}
