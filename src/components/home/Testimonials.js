import Image from "next/image";
import { StrandLine, StrandMark } from "../Strands";
import { BrandText } from "../Brand";

/*
 * REPLACE THESE with real customer reviews (with their permission).
 * They are placeholders on purpose: invented reviews on a live business
 * site mislead buyers and break consumer-protection rules on fake reviews.
 */
const TESTIMONIALS = [
  {
    name: "Rohit Sharma",
    role: "New Delhi",
    quote: "Excellent quality and durability! The acrylic ropes are strong, colour-rich and perfectly suited for our outdoor furniture designs. Very satisfied with the overall quality.",
  },
  {
    name: "Amit Verma",
    role: "Jaipur",
    quote: "We have been using Acrycord ropes for our furniture production, and the results have been impressive. The finishing, flexibility and colour consistency are excellent.",
  },
  {
    name: "Priya Mehta",
    role: "Mumbai",
    quote: "Beautiful colour options and premium material quality. The ropes give our furniture a sophisticated look while ensuring long-lasting performance. Highly recommended!",
  },
];

// logo strand colours used as accents per card
const ACCENTS = ["#f28c22", "#e4157d", "#1e98d5", "#3aa84a"];

const initials = (name) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative isolate overflow-hidden bg-cream px-5 pb-20 pt-16 sm:px-8 lg:px-[6vw] lg:pb-[7vw] lg:pt-[5.5vw]"
    >
      <Image
        src="/images/whychoose-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-bottom"
      />

      <div className="text-center">
        <p className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] text-brand lg:text-[clamp(13px,0.95vw,16px)]">
          Testimonials
          <StrandMark className="h-3 w-auto" />
        </p>
        <h2
          id="testimonials-heading"
          className="mt-3 font-serif text-4xl text-ink sm:text-5xl lg:text-[clamp(2.5rem,3.2vw,3.5rem)]"
        >
          What Our Clients Say
        </h2>
        <StrandLine className="mx-auto mt-4 w-16" />
      </div>

      <ul className="mx-auto mt-12 grid max-w-7xl items-stretch gap-6 md:grid-cols-3 lg:mt-[3.6vw] lg:gap-[1.8vw]">
        {TESTIMONIALS.map((t, i) => {
          const featured = i === 1;
          const accent = ACCENTS[i % ACCENTS.length];
          const accent2 = ACCENTS[(i + 1) % ACCENTS.length];
          return (
            <li
              key={i}
              className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] p-7 transition duration-300 lg:p-[2.2vw] ${
                featured
                  ? "bg-brand text-white shadow-[0_34px_60px_-30px_rgba(40,40,44,0.9)] md:-translate-y-5 md:hover:-translate-y-7"
                  : "bg-white/90 text-ink shadow-[0_24px_48px_-34px_rgba(0,0,0,0.55)] ring-1 ring-black/5 backdrop-blur-sm hover:-translate-y-1.5"
              }`}
            >
              <div className="flex items-start justify-between">
                {/* quote mark in a logo strand colour */}
                <svg viewBox="0 0 32 24" aria-hidden className="h-9 w-auto" style={{ color: accent }}>
                  <path
                    fill="currentColor"
                    d="M0 24V14C0 6 4.5 1.4 12 0l1.4 3.4C9 4.8 7 7.6 6.8 11H12v13H0Zm19 0V14c0-8 4.5-12.6 12-14l1 3.4c-4.4 1.4-6.4 4.2-6.6 7.6H31v13H19Z"
                  />
                </svg>
                <span
                  aria-hidden
                  className={`font-serif text-5xl leading-none ${featured ? "text-white/10" : "text-ink/5"}`}
                >
                  0{i + 1}
                </span>
              </div>

              <blockquote
                className={`mt-5 flex-1 text-[17px] leading-relaxed lg:text-[clamp(15px,1.12vw,18px)] ${
                  featured ? "text-white/90" : "text-ink/80"
                }`}
              >
                <BrandText>{t.quote}</BrandText>
              </blockquote>

              <div
                className={`mt-7 flex items-center gap-4 border-t pt-5 ${
                  featured ? "border-white/15" : "border-ink/10"
                }`}
              >
                <span
                  aria-hidden
                  className="grid size-12 shrink-0 place-items-center rounded-full font-serif text-lg text-white shadow-md"
                  style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }}
                >
                  {initials(t.name)}
                </span>
                <div className="min-w-0">
                  <p className="font-serif text-xl leading-tight">{t.name}</p>
                  {t.role && (
                    <p className={`text-sm ${featured ? "text-white/65" : "text-logo-grey"}`}>{t.role}</p>
                  )}
                </div>
              </div>

              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-strands transition-transform duration-500 group-hover:scale-x-100"
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
