import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./Icons";
import { BrandText } from "@/components/Brand";
import { BTN_PAIR } from "@/lib/ui";

/** Closing call-to-action strip shown above the footer on inner pages. */
export default function CtaBand({
  title = "Made for the Details That Matter",
  text = "Experience the quality, colour and craftsmanship of Acrycord ropes.",
  href = "/products/",
  label = "Explore Our Ropes",
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#2b2b2d] text-white">
      {/* mirrored About artwork: rope chair on the left, text on the right */}
      <Image src="/about/hero-bg.webp" alt="" fill sizes="100vw" className="-z-10 -scale-x-100 object-cover object-right" />
      <div className="absolute inset-0 -z-10 bg-linear-to-l from-[#1e1e20]/95 via-[#1e1e20]/60 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-[#1e1e20]/65 lg:hidden" />
      <div className="flex min-h-[18rem] items-center justify-end px-5 py-16 sm:px-8 lg:min-h-[max(20rem,22vw)] lg:px-[6vw]">
        <div data-reveal className="max-w-xl lg:text-right">
          <h2 className="font-serif text-4xl leading-tight sm:text-5xl lg:text-[clamp(2.4rem,3.2vw,3.5rem)]"><BrandText>{title}</BrandText></h2>
          <p className="mt-3 text-white/80 lg:text-lg"><BrandText>{text}</BrandText></p>
          <div className={`mt-7 flex flex-wrap gap-3 lg:justify-end ${BTN_PAIR}`}>
            <Link href={href} className="btn btn-outline-light px-6 py-3 text-sm">
              {label} <ArrowRight className="size-4" />
            </Link>
            <Link href="/contact/" className="btn btn-light px-6 py-3 text-sm">
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
