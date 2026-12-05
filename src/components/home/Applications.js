import Image from "next/image";
import { ChairIcon, DiningIcon, PatioIcon, SofaIcon } from "../SiteIcons";
import { StrandMark } from "../Strands";
import { Brand } from "../Brand";

const ITEMS = [
  { label: "Outdoor Chairs", icon: ChairIcon, image: "/images/app-outdoor-chairs.webp" },
  { label: "Dining Furniture", icon: DiningIcon, image: "/images/app-dining.webp" },
  { label: "Outdoor Sofas", icon: SofaIcon, image: "/images/app-sofas.webp" },
  { label: "Garden & Patio", icon: PatioIcon, image: "/images/app-garden.webp" },
];

/* Desktop follows the 2000 x 393 design band, given a little extra height so
 * the text clears the wave lines at the bottom. 1cqw = 20 design px. */
export default function Applications() {
  return (
    <section
      id="applications"
      aria-labelledby="applications-heading"
      className="@container relative isolate overflow-hidden bg-[#4a4b4f] px-5 py-14 sm:px-8 lg:aspect-[2000/430] lg:p-0"
    >
      <Image
        src="/images/grey-waves-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover lg:object-fill"
      />

      {/* logo strands accent */}
      <span
        aria-hidden
        className="absolute left-2 top-14 h-28 w-[3px] rounded-full bg-strands-y sm:left-4 lg:left-[4.6cqw] lg:top-[3.45cqw] lg:h-[8.25cqw] lg:w-[0.22cqw]"
      />

      <div className="lg:absolute lg:left-[7.25cqw] lg:top-[3.4cqw] lg:w-[20.5cqw]">
        <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] text-white/90 lg:gap-[0.8cqw] lg:text-[0.9cqw]">
          Applications
          <StrandMark className="h-3 w-auto lg:h-[0.75cqw]" />
        </p>
        <h2
          id="applications-heading"
          className="mt-3 font-serif text-4xl leading-[1.02] text-white sm:text-5xl lg:mt-[0.8cqw] lg:text-[2.9cqw]"
        >
          Designed for
          <br />
          Real Spaces
        </h2>
        <p className="mt-4 max-w-md text-[17px] leading-relaxed text-white/85 lg:mt-[1.1cqw] lg:text-[1cqw] lg:leading-[1.4]">
          Versatile and durable, <Brand /> ropes are perfect for a wide range of
          indoor and outdoor furniture.
        </p>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:absolute lg:left-[28.9cqw] lg:top-[3.2cqw] lg:mt-0 lg:h-[13.55cqw] lg:w-[68.3cqw] lg:grid-cols-4 lg:gap-[1.3cqw]">
        {ITEMS.map(({ label, icon: Icon, image }) => (
          <li
            key={label}
            className="group relative flex flex-col overflow-hidden rounded-2xl bg-[#f6f1ea] shadow-[0_18px_34px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/40 transition duration-300 hover:-translate-y-1 lg:rounded-[0.8cqw]"
          >
            <div className="relative aspect-[3/2] overflow-hidden lg:aspect-auto lg:flex-[0_0_77%]">
              <Image
                src={image}
                alt={label}
                fill
                sizes="(min-width: 1024px) 17vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="flex flex-1 items-center gap-2 px-3 py-3 text-sm font-bold text-ink sm:text-base lg:gap-[0.8cqw] lg:px-[1.6cqw] lg:py-0 lg:text-[1.1cqw]">
              <Icon className="size-5 shrink-0 text-brand lg:size-[1.7cqw]" />
              {label}
            </p>
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-strands transition-transform duration-500 group-hover:scale-x-100"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
