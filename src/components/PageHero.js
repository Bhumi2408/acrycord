import Image from "next/image";
import { StrandMark } from "./Strands";
import { BrandText } from "@/components/Brand";

/** Dark banner used at the top of inner pages (header sits over it). */
export default function PageHero({ eyebrow, title, text, image, imageClass = "object-right", aside, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#2b2b2d] text-white">
      <Image src={image} alt="" fill priority sizes="100vw" className={`-z-10 object-cover ${imageClass}`} />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#1e1e20]/90 via-[#1e1e20]/55 to-transparent" />
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-black/40 to-transparent" />
      {/* phones: text spans the full width, so darken the whole image */}
      <div className="absolute inset-0 -z-10 bg-[#1e1e20]/60 lg:hidden" />

      <div className="grid min-h-[30rem] items-center gap-10 px-5 pb-16 pt-32 sm:px-8 lg:min-h-[max(34rem,33vw)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:px-[50px] lg:pb-[5vw] lg:pt-[8.5vw]">
        <div className="animate-fade-up relative max-w-2xl pl-5 lg:pl-[2.2vw]">
          <span aria-hidden className="absolute inset-y-1 left-0 w-[3px] rounded-full bg-strands-y" />
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-white/90 lg:text-sm [&_.font-brand]:text-[1.45em] [&_.font-brand]:tracking-[0.04em]">
            <BrandText>{eyebrow}</BrandText>
            <StrandMark className="h-3 w-auto" />
          </p>
          <h1 className="mt-4 font-serif text-[2.6rem] leading-[1.05] sm:text-5xl lg:text-[clamp(2.75rem,4vw,4.4rem)]">
            {title}
          </h1>
          {text && (
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 lg:text-[clamp(16px,1.2vw,19px)]">
              <BrandText>{text}</BrandText>
            </p>
          )}
          {children}
        </div>
        {aside && <div className="hidden lg:block">{aside}</div>}
      </div>
    </section>
  );
}
