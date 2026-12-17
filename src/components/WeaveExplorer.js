"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { WICKER } from "@/data/wicker";
import { ArrowRight } from "./Icons";
import { StrandMark } from "./Strands";

const ZOOM = 2.2;
const LENS = 170;

/** Sample photo with a hover magnifier (mouse only), cover-fit aware. */
function Magnifier({ weave }) {
  const box = useRef(null);
  const [lens, setLens] = useState(null);

  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = box.current.getBoundingClientRect();
    const s = Math.max(r.width / weave.w, r.height / weave.h);
    const rw = weave.w * s;
    const rh = weave.h * s;
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    setLens({
      x,
      y,
      size: `${rw * ZOOM}px ${rh * ZOOM}px`,
      pos: `${LENS / 2 - (x - (r.width - rw) / 2) * ZOOM}px ${LENS / 2 - (y - (r.height - rh) / 2) * ZOOM}px`,
    });
  };

  return (
    <div
      ref={box}
      onPointerMove={move}
      onPointerLeave={() => setLens(null)}
      className="relative aspect-[3.1/1] w-full cursor-zoom-in overflow-hidden rounded-xl shadow-[0_18px_30px_-22px_rgba(0,0,0,0.7)]"
    >
      <Image
        key={weave.code}
        src={weave.image}
        alt={`${weave.name} synthetic wicker sample`}
        fill
        sizes="(min-width: 1024px) 45vw, 90vw"
        className="animate-fade-in object-cover"
      />
      {lens && (
        <span
          aria-hidden
          className="pointer-events-none absolute z-10 rounded-full border-4 border-white shadow-[0_18px_40px_-10px_rgba(0,0,0,0.6)]"
          style={{
            width: LENS,
            height: LENS,
            left: lens.x - LENS / 2,
            top: lens.y - LENS / 2,
            backgroundImage: `url(${weave.image})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: lens.size,
            backgroundPosition: lens.pos,
          }}
        />
      )}
    </div>
  );
}

// Two rows of five on desktop; the full range lives on the Products page.
const LIMIT = 10;

export default function WeaveExplorer({ id = "wicker", weaves: all }) {
  const weaves = (all ?? []).slice(0, LIMIT);
  const more = (all?.length ?? 0) - weaves.length;
  const [index, setIndex] = useState(0);
  if (!weaves?.length) return null;
  const w = weaves[Math.min(index, weaves.length - 1)];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-grid relative bg-[#faf6f0] px-5 py-16 sm:px-8 lg:px-[6vw] lg:py-[5vw]"
    >
      <div data-reveal className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] text-brand">
            New Range
            <StrandMark className="h-3 w-auto" />
          </p>
          <h2
            id={`${id}-heading`}
            className="mt-3 font-serif text-4xl uppercase leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-[clamp(2.75rem,4vw,4.25rem)]"
          >
            Synthetic Wicker
            <br />
            <em className="text-brand">Collection</em>
          </h2>
          <p className="mt-4 text-sm uppercase tracking-[0.14em] text-ink/60">{WICKER.tagline}</p>
        </div>
        <dl className="grid grid-cols-3 gap-6 border-t border-ink/10 pt-5 sm:gap-10">
          {WICKER.meta.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[11px] uppercase tracking-[0.2em] text-ink/50">{k}</dt>
              <dd className="mt-1 text-sm font-semibold uppercase tracking-wide text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div
        data-reveal
        className="mt-10 grid overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_60px_-40px_rgba(0,0,0,0.5)] ring-1 ring-black/5 lg:grid-cols-[1.15fr_1fr]"
      >
        <div className="relative flex flex-col justify-center gap-4 bg-linear-to-br from-[#f5f0e9] to-white p-6 sm:p-10">
          <div className="flex gap-2">
            <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold tracking-wider text-white">{w.code}</span>
            <span className="rounded-full border border-ink/15 px-3 py-1 text-xs tracking-wider text-ink/60">
              {String(index + 1).padStart(2, "0")} / {String(weaves.length).padStart(2, "0")}
            </span>
          </div>
          <Magnifier weave={w} />
          <p className="hidden text-xs text-ink/45 lg:block">Hover over the sample to zoom into the weave.</p>
        </div>

        <div className="flex flex-col p-6 sm:p-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 key={w.code} className="animate-fade-in font-serif text-3xl text-ink lg:text-[2.4rem]">
                {w.name}
              </h3>
              <p className="mt-1 text-ink/60">{w.summary}</p>
            </div>
            <span
              aria-hidden
              className="size-12 shrink-0 rounded-full shadow-[inset_0_-3px_8px_rgba(0,0,0,0.3)] ring-4 ring-[#f3eee7]"
              style={{ background: w.hex }}
            />
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-dashed border-ink/15 pt-6">
            {[
              ["Finish", w.finish],
              ["Texture", w.texture],
              ["Pattern", w.pattern],
              ["Width", w.width],
            ].filter(([, v]) => v).map(([k, v]) => (
              <div key={k}>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-ink/50">{k}</dt>
                <dd className="mt-1 font-medium text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
            <p className="text-sm tracking-wide text-ink/55">{w.tags}</p>
            <Link href="/products/#wicker" className="btn btn-primary px-5 py-2.5 text-sm">
              View Catalogue <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* phones: one scrolling row · md+: up to two rows of five */}
      <ul
        role="tablist"
        aria-label="Wicker weaves"
        className="-mx-5 mt-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {weaves.map((v, k) => {
          const on = k === index;
          return (
            <li key={v.code} className="w-56 shrink-0 snap-start md:w-auto">
              <button
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setIndex(k)}
                className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl bg-white p-2 text-left ring-1 transition duration-300 hover:-translate-y-0.5 ${
                  on ? "ring-2 ring-brand shadow-lg" : "ring-black/5 hover:ring-black/15"
                }`}
              >
                <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg">
                  <Image src={v.image} alt="" fill sizes="64px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold tracking-wider text-ink/50">{v.code}</span>
                  <span className="block truncate text-sm font-semibold text-ink">{v.name}</span>
                </span>
                <span
                  aria-hidden
                  className={`absolute inset-x-0 bottom-0 h-[3px] origin-left bg-strands transition-transform duration-500 ${
                    on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ul>
      {more > 0 && (
        <div className="mt-5 text-center md:text-right">
          <Link href="/products/#wicker" className="text-sm font-semibold uppercase tracking-[0.15em] text-ink transition hover:text-brand">
            View all {all.length} weaves →
          </Link>
        </div>
      )}
    </section>
  );
}
