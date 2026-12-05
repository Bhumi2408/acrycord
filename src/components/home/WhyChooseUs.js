import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Droplet, Palette, ShieldCheck, Spool, Sun, SunCloud } from "../Icons";
import { StrandMark } from "../Strands";
import { Brand } from "../Brand";
import { BTN_PAIR } from "@/lib/ui";

// Every point here comes from Acrycord's own design copy (hero, about, stats).
// Icon colours are the logo strands, darkened slightly for contrast on white.
const POINTS = [
  { icon: Spool, color: "#c99a00", title: "100% Solution Dyed Acrylic & Polypropylene", text: "Crafted using premium European acrylic and polypropylene yarn." },
  { icon: Sun, color: "#de7810", title: "UV Resistance", text: "Lasting colour for outdoor furniture." },
  { icon: SunCloud, color: "#d1136d", title: "All-Weather Performance", text: "For modern outdoor and indoor furniture." },
  { icon: Droplet, color: "#7d4290", title: "Low Moisture Absorption", text: "Lasting strength for outdoor use." },
  { icon: Palette, color: "#1a87bf", title: "Fade-Resistant Colours", text: "10+ colour options to match your designs." },
  { icon: ShieldCheck, color: "#2f9640", title: "5-Year Warranty", text: "Long-lasting durability you can count on." },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-heading"
      className="relative isolate overflow-hidden bg-cream px-5 py-16 sm:px-8 lg:px-[6vw] lg:py-[5.5vw]"
    >
      <Image src="/images/whychoose-bg.webp" alt="" fill sizes="100vw" className="-z-10 object-cover object-bottom" />

      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] lg:gap-[4vw]">
        <div>
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] text-brand lg:text-[clamp(13px,0.95vw,16px)]">
            Why Choose Us
            <StrandMark className="h-3 w-auto" />
          </p>
          <h2
            id="why-heading"
            className="mt-3 font-serif text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[clamp(2.5rem,3.3vw,3.75rem)]"
          >
            Why Choose <Brand className="text-brand" />
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-ink/75 lg:text-[clamp(15px,1.15vw,19px)]">
            Premium acrylic and polypropylene ropes crafted using European 100% solution dyed
            acrylic and polypropylene yarn — for lasting colour, strength and all-weather
            performance.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-ink ring-1 ring-black/5">
            <span aria-hidden className="block h-2 w-8 rounded-full bg-strands" />
            Available in 5MM &amp; 7MM
          </p>
          <div className={`mt-8 flex flex-wrap gap-3 ${BTN_PAIR}`}>
            <Link href="/contact" className="btn btn-primary px-6 py-3 text-sm lg:text-[clamp(14px,1vw,16px)]">
              Request a Quote <ArrowRight className="size-4" />
            </Link>
            <Link href="/products" className="btn btn-outline px-6 py-3 text-sm lg:text-[clamp(14px,1vw,16px)]">
              Explore Products
            </Link>
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[1.4vw]">
          {POINTS.map(({ icon: Icon, color, title, text }, i) => (
            <li
              key={title}
              className="group relative overflow-hidden rounded-[1.5rem] bg-white/85 p-6 shadow-[0_22px_44px_-34px_rgba(0,0,0,0.55)] ring-1 ring-black/5 backdrop-blur-sm transition duration-300 hover:-translate-y-1.5 hover:bg-white lg:p-[1.8vw]"
            >
              <div className="flex items-start justify-between">
                <span
                  className="grid size-14 place-items-center rounded-2xl transition duration-300 group-hover:scale-105 lg:size-[3.6vw]"
                  style={{ backgroundColor: `${color}17`, color }}
                >
                  <Icon className="size-7 lg:size-[1.9vw]" />
                </span>
                <span aria-hidden className="font-serif text-3xl leading-none text-ink/10 lg:text-[2.2vw]">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-serif text-xl leading-snug text-ink lg:mt-[1.3vw] lg:text-[clamp(1.1rem,1.4vw,1.6rem)]">
                {title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/65 lg:text-[clamp(14px,1vw,17px)]">{text}</p>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{ background: color }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
