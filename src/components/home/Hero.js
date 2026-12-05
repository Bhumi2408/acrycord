import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Droplet, ShieldCheck, Sun, SunCloud } from "../Icons";
import { BTN_PAIR } from "@/lib/ui";

const FEATURES = [
  { icon: Sun, label: "UV\nResistance" },
  { icon: SunCloud, label: "All-Weather\nPerformance" },
  { icon: Droplet, label: "Low Moisture\nAbsorption" },
  { icon: ShieldCheck, label: "5-Year\nWarranty" },
];

export default function Hero() {
  return (
    <section className="relative isolate z-10 overflow-hidden rounded-b-[2.5rem] bg-[#2b2a25] lg:rounded-b-[2.75rem]">
      <Image
        src="/images/hero-bg.webp"
        alt="Outdoor lounge chair woven with acrylic and polypropylene rope, framed by a giant braided rope loop"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[72%_center] lg:object-right"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#2a2722]/90 via-[#2a2722]/55 to-transparent lg:via-[#2a2722]/25" />
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-black/40 to-transparent" />
      {/* phones: text covers the photo, so darken it */}
      <div className="absolute inset-0 -z-10 bg-[#1e1e20]/55 lg:hidden" />

      <div className="flex min-h-svh flex-col justify-center px-5 pb-14 pt-28 lg:h-[clamp(560px,46.7vw,900px)] lg:min-h-0 lg:px-[50px] lg:pb-[3.2vw] lg:pt-[7.2vw]">
        <div className="animate-fade-up relative pl-5 lg:pl-[2.6vw]">
          {/* logo strands as the accent rule */}
          <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] rounded-full bg-strands-y opacity-90" />
          <p className="mb-[0.9em] text-[11px] font-semibold uppercase tracking-[0.28em] text-white/90 lg:text-[clamp(11px,0.95vw,15px)]">
            100% Solution Dyed Acrylic & Polypropylene
          </p>
          <h1 className="font-serif text-[2.6rem] leading-[1.05] text-white sm:text-5xl lg:text-[clamp(2.6rem,4.3vw,4.4rem)]">
            Weaving
            <br />
            <em className="text-gold">Durability</em>
            <br />
            into Every Space
          </h1>
        </div>

        <p
          className="animate-fade-up mt-5 max-w-[26em] pl-5 text-base leading-relaxed text-white/85 lg:mt-[1.5vw] lg:pl-[2.6vw] lg:text-[clamp(15px,1.25vw,19px)]"
          style={{ animationDelay: "120ms" }}
        >
          Premium acrylic and polypropylene ropes crafted for lasting colour, strength and
          all-weather performance.
        </p>

        <div
          className={`animate-fade-up mt-7 flex flex-wrap gap-3 pl-5 lg:mt-[2.2vw] lg:gap-[1.2vw] lg:pl-[2.6vw] ${BTN_PAIR}`}
          style={{ animationDelay: "220ms" }}
        >
          <Link
            href="/products"
            className="btn btn-light px-6 py-3 text-sm lg:text-[clamp(14px,1.1vw,16px)]"
          >
            Explore Products <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/contact"
            className="btn btn-outline-light px-6 py-3 text-sm lg:text-[clamp(14px,1.1vw,16px)]"
          >
            Request a Quote
          </Link>
        </div>

        <ul
          className="animate-fade-up mt-10 grid max-w-[24rem] grid-cols-4 gap-x-2 lg:mt-[2.6vw] lg:w-[28vw] lg:max-w-[34rem]"
          style={{ animationDelay: "320ms" }}
        >
          {FEATURES.map(({ icon: Icon, label }) => (
            <li key={label} className="flex flex-col items-center gap-2 text-center">
              <Icon className="size-8 text-white lg:size-[clamp(26px,2.4vw,38px)]" />
              <span className="whitespace-pre-line text-[11px] font-medium leading-tight text-white/90 lg:text-[clamp(11px,0.92vw,14px)]">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
