import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Palette, ShieldCheck, Spool, SunCloud } from "../Icons";
import { StrandMark } from "../Strands";
import { Brand } from "../Brand";

const FEATURES = [
  { icon: Spool, label: "Premium Acrylic &\nPolypropylene Yarn" },
  { icon: ShieldCheck, label: "Long-Lasting\nDurability" },
  { icon: SunCloud, label: "All-Weather\nPerformance" },
  { icon: Palette, label: "Fade-Resistant\nColours" },
];

/*
 * The section slides up underneath the hero (by the hero's corner radius),
 * so the artwork itself — not an empty strip — fills the hero's rounded
 * corners. Desktop frame: top 830px of the 1672-wide artwork.
 */
export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="@container relative isolate -mt-10 overflow-hidden bg-cream-light lg:-mt-[2.75rem] lg:aspect-[1672/905]"
    >
      <Image
        src="/images/about-bgg.webp"
        alt="Acrycord ropes in beige, green and grey with a rope-woven lounge chair"
        fill
        sizes="100vw"
        className="hidden object-cover object-top [mask-image:linear-gradient(to_bottom,black_82%,transparent_92%)] lg:block"
      />

      {/*
        Mobile / tablet: portrait artwork (941 x 1672). Its plain cream middle
        matches the section colour, so the same image is shown twice — the
        rope/leaves top behind the heading, the collage under the text — and
        the cream between them stretches to fit the copy.
      */}
      <div className="absolute inset-0 -z-10 bg-[#fdf6f2] lg:hidden">
        <div className="absolute inset-x-0 top-0 aspect-[941/1672] [mask-image:linear-gradient(to_bottom,black_24%,transparent_34%)]">
          <Image src="/images/about-mobile.webp" alt="" fill sizes="(min-width: 1024px) 1px, 100vw" className="object-cover" />
        </div>
        <div className="absolute inset-x-0 bottom-0 aspect-[941/1672] [mask-image:linear-gradient(to_top,black_47%,transparent_53%)]">
          <Image src="/images/about-mobile.webp" alt="" fill sizes="(min-width: 1024px) 1px, 100vw" className="object-cover" />
        </div>
      </div>

      <div className="px-5 pb-[86vw] pt-[38vw] sm:px-8 lg:absolute lg:left-[48.9cqw] lg:top-[calc(50%-2.24cqw+1.375rem)] lg:w-[46cqw] lg:-translate-y-1/2 lg:p-0">
        <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] text-brand lg:gap-[0.9cqw] lg:text-[1.05cqw]">
          About Us
          <StrandMark className="h-3 w-auto lg:h-[0.85cqw]" />
        </p>
        <h2
          id="about-heading"
          className="mt-3 font-serif text-4xl leading-[1.1] text-ink sm:text-5xl lg:mt-[1cqw] lg:text-[3.35cqw]"
        >
          Behind Every Durable
          <br className="hidden lg:block" /> Design is{" "}
          <Brand className="text-brand" />
        </h2>
        <p className="mt-4 text-[17px] leading-relaxed text-ink/80 lg:mt-[1.1cqw] lg:max-w-[41cqw] lg:text-[1.18cqw] lg:leading-[1.55]">
          We are a leading Indian manufacturer of premium acrylic and polypropylene ropes,
          crafted using European 100% solution dyed acrylic and polypropylene yarn. Our ropes
          are designed to bring lasting strength, vibrant colour and
          all-weather performance to modern outdoor and indoor furniture.
        </p>

        <ul className="mt-8 grid grid-cols-2 gap-y-7 sm:grid-cols-4 lg:-ml-[1.6cqw] lg:mt-[2cqw] lg:w-[46cqw] lg:gap-y-0">
          {FEATURES.map(({ icon: Icon, label }, i) => (
            <li
              key={label}
              className={`group flex flex-col items-center gap-2.5 px-2 text-center lg:gap-[0.7cqw] ${
                i > 0 ? "sm:border-l sm:border-ink/15" : ""
              } ${i % 2 === 1 ? "border-l border-ink/15" : ""}`}
            >
              <span className="grid size-14 place-items-center rounded-full bg-white/70 text-brand ring-1 ring-brand/10 transition duration-300 group-hover:-translate-y-1 group-hover:bg-brand group-hover:text-white lg:size-[3.9cqw]">
                <Icon className="size-7 lg:size-[2.1cqw]" />
              </span>
              <span className="whitespace-pre-line text-[14px] font-medium leading-snug text-ink lg:text-[1cqw]">
                {label}
              </span>
            </li>
          ))}
        </ul>

        <Link
          href="/about"
          className="btn btn-primary mt-8 px-7 py-3.5 lg:mt-[2cqw] lg:h-[3.1cqw] lg:px-[2cqw] lg:py-0 lg:text-[1.05cqw]"
        >
          Know More About Us <ArrowRight className="size-4 lg:size-[1.15cqw]" />
        </Link>
      </div>
    </section>
  );
}
