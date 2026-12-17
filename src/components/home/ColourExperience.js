"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "../Icons";
import { StrandMark } from "../Strands";
import { BTN_PAIR } from "@/lib/ui";

const RopeChairScene = dynamic(() => import("./RopeChairScene"), { ssr: false });

/*
 * Desktop mirrors the 1672-wide design: rows 20–941 of the artwork
 * (1672 x 921). The top ~3.67vw slides up under the Product Range wave so
 * the two sections blend. 1cqw = 16.72 design px.
 */
// The design has room for two rows of five; the full range is on /colour-collection.
const HOME_LIMIT = 10;

export default function ColourExperience({ colours: all }) {
  const colours = (all ?? []).slice(0, HOME_LIMIT);
  const [activeId, setActiveId] = useState(colours[0]?.id);
  if (!colours.length) return null;
  const active = colours.find((c) => c.id === activeId) ?? colours[0];

  return (
    <section
      id="colours"
      aria-labelledby="colours-heading"
      className="@container relative isolate overflow-hidden bg-[#fbf0e9] lg:-mt-[3.67vw] lg:aspect-[1672/921]"
    >
      <Image
        src="/images/podium-bgg.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 hidden object-cover object-bottom lg:block"
      />

      <div className="flex flex-col lg:block">
        {/* Heading + intro */}
        <div className="order-1 px-5 pt-14 sm:px-8 lg:absolute lg:left-[6cqw] lg:top-[6.87cqw] lg:w-[34cqw] lg:p-0">
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] text-brand lg:gap-[0.9cqw] lg:text-[1.05cqw]">
            Colour Experience
            <StrandMark className="h-3 w-auto lg:h-[0.85cqw]" />
          </p>
          <h2
            id="colours-heading"
            className="mt-3 font-serif text-[2.6rem] leading-[1.04] text-ink sm:text-5xl lg:mt-[1cqw] lg:text-[4cqw]"
          >
            See Our Ropes
            <br />
            <em className="text-brand">Come to Life</em>
          </h2>
          <svg
            viewBox="0 0 300 20"
            className="ml-[30%] mt-1 w-[55%] text-brand lg:ml-[11cqw] lg:mt-[0.1cqw] lg:w-[15.5cqw]"
            aria-hidden
          >
            <path
              d="M2 18 C 70 10, 170 4, 298 2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <p className="mt-4 max-w-md text-[17px] leading-snug text-ink/80 lg:mt-[1cqw] lg:max-w-[28cqw] lg:text-[1.2cqw] lg:leading-[1.45]">
            Select a colour and watch it transform into a beautifully woven
            chair in real time.
          </p>
        </div>

        {/* 3D chair on the podium */}
        <div className="relative order-2 mt-6 aspect-[1072/921] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:left-[35.885%] lg:right-0 lg:mt-0 lg:aspect-auto lg:w-auto lg:overflow-visible">
          <div className="absolute left-[-55.97%] top-[-2.17%] h-[102.17%] w-[155.97%] lg:hidden">
            <Image src="/images/podium-bgg.webp" alt="" fill sizes="160vw" className="object-cover" />
          </div>
          <RopeChairScene colour={active.hex} className="absolute inset-0" />
        </div>

        {/* Swatches */}
        <ul
          aria-label="Rope colours"
          className="relative z-10 order-3 mt-8 grid grid-cols-5 gap-x-1 gap-y-6 px-2 sm:px-6 lg:absolute lg:left-[5.3cqw] lg:top-[25.47cqw] lg:mt-0 lg:w-[31cqw] lg:gap-0 lg:px-0"
        >
          {colours.map((c) => {
            const selected = c.id === active.id;
            return (
              <li key={c.code} className="lg:h-[8.7cqw]">
                <button
                  type="button"
                  onClick={() => setActiveId(c.id)}
                  aria-pressed={selected}
                  aria-label={`${c.name} ${c.code}`}
                  className="group flex w-full flex-col items-center text-center focus-visible:outline-none"
                >
                  <span
                    className={`block size-14 rounded-full shadow-[inset_0_-4px_10px_rgba(0,0,0,0.25),0_6px_14px_-6px_rgba(0,0,0,0.45)] transition duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-brand sm:size-16 lg:size-[4.2cqw] ${
                      selected
                        ? "scale-105 outline-[2.5px] outline-offset-[3px] outline-brand outline-solid"
                        : ""
                    }`}
                    style={{
                      backgroundColor: c.hex,
                      backgroundImage: "url(/images/rope-swatch.jpg)",
                      backgroundSize: "cover",
                      backgroundBlendMode: "overlay",
                    }}
                  />
                  <span
                    className={`mt-2 text-[11px] font-bold leading-tight sm:text-[13px] lg:mt-[0.75cqw] lg:text-[0.9cqw] ${
                      selected ? "text-brand" : "text-ink"
                    }`}
                  >
                    {c.name}
                  </span>
                  <span className="text-[10px] leading-tight text-logo-grey sm:text-[11px] lg:text-[0.76cqw]">
                    {c.code}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className={`order-4 flex flex-wrap gap-3 px-5 pb-14 pt-8 sm:px-8 lg:absolute lg:left-[6cqw] lg:top-[44.27cqw] lg:gap-[1.1cqw] lg:p-0 ${BTN_PAIR}`}>
          <Link
            href={`/colour-collection#${active.code}`}
            className="btn btn-primary px-6 py-3 lg:h-[2.9cqw] lg:px-[1.8cqw] lg:py-0 lg:text-[1.02cqw]"
          >
            <span>
              View <span className="hidden sm:inline">This </span>Colour<span className="hidden sm:inline"> in Detail</span>
            </span>
            <ArrowRight className="size-4 lg:size-[1.1cqw]" />
          </Link>
          <Link
            href="/contact"
            className="btn btn-outline px-6 py-3 lg:h-[2.9cqw] lg:px-[2cqw] lg:py-0 lg:text-[1.02cqw]"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
