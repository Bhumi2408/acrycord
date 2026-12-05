import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "../Icons";
import { StrandLine } from "../Strands";
import ProductScroller from "./ProductScroller";

/*
 * Desktop mirrors the 1024 x 235 design band; 1cqw = 10.24 design px.
 * The band sits above the Colour section, which slides up beneath the
 * wave's lower edge — so the space under the wave is the next section's
 * artwork, not a flat fill. Only the area above the wave is painted here.
 */
export default function ProductRange({ products }) {
  if (!products?.length) return null;
  const scroll = products.length > 2;

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="@container relative z-10 lg:-mt-[4.5vw] lg:aspect-[1024/235] lg:py-0"
    >
      <Image
        src="/images/grey-wave.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 hidden object-fill lg:block"
      />

      {/*
        Mobile / tablet: portrait artwork (941 x 1672). Top and bottom waves
        are pinned to the section edges; the plain dark middle is recreated
        as a matching gradient so the band can grow with the product list.
      */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 overflow-hidden lg:hidden"
        style={{ background: "radial-gradient(ellipse 80% 55% at 50% 50%, #363a44, #272a34)" }}
      >
        <div className="absolute inset-x-0 top-0 aspect-[941/1672] [mask-image:linear-gradient(to_bottom,black_17%,transparent_30%)]">
          <Image src="/images/product-range-mobile-matched.webp" alt="" fill sizes="(min-width: 1024px) 1px, 100vw" className="object-cover" />
        </div>
        <div className="absolute inset-x-0 bottom-0 aspect-[941/1672] [mask-image:linear-gradient(to_top,black_17%,transparent_30%)]">
          <Image src="/images/product-range-mobile-matched.webp" alt="" fill sizes="(min-width: 1024px) 1px, 100vw" className="object-cover" />
        </div>
      </div>

      <div className="px-6 pb-[27vw] pt-[29vw] sm:px-10 lg:absolute lg:inset-0 lg:p-0">
        <div className="lg:absolute lg:left-[6.05cqw] lg:top-[45%] lg:-translate-y-1/2">
          <h2
            id="products-heading"
            className="font-serif text-4xl text-white lg:text-[2.8cqw] lg:leading-tight"
          >
            Our Product Range
          </h2>
          <StrandLine className="mt-3 w-20 lg:mt-[0.7cqw] lg:w-[6cqw]" />
          <p className="mt-3 max-w-xs text-lg leading-snug text-white/85 lg:mt-[0.8cqw] lg:max-w-[22cqw] lg:text-[1.3cqw]">
            Versatile acrylic and polypropylene ropes designed for a wide range of applications.
          </p>
        </div>

        <List scroll={scroll}>
          {products.map((p) => (
            <li key={p.id} className="min-w-0 snap-start lg:h-full">
              <Link
                href={`/products#${p.id}`}
                className="group relative flex h-full items-stretch gap-4 overflow-hidden rounded-2xl bg-[#fbf8f2] p-1.5 shadow-[0_16px_30px_-18px_rgba(0,0,0,0.6)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_40px_-18px_rgba(0,0,0,0.7)] lg:gap-[1.3cqw] lg:rounded-[1.4cqw] lg:p-[0.5cqw]"
              >
                <div className="relative aspect-[152/88] w-[46%] shrink-0 sm:w-[50%] lg:w-[48%] overflow-hidden rounded-xl lg:aspect-auto lg:rounded-[1cqw]">
                  <Image
                    src={p.image}
                    alt={`${p.size} ${p.name}`}
                    fill
                    sizes="(min-width: 1024px) 16vw, 45vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-between py-2 pr-2 lg:py-[1.2cqw] lg:pr-[1.6cqw]">
                  <div>
                    <p className="font-serif text-2xl font-bold leading-none text-ink lg:text-[1.85cqw]">
                      {p.size}
                    </p>
                    <p className="mt-1 font-serif text-base leading-tight text-ink sm:text-lg lg:mt-[0.45cqw] lg:text-[1.05cqw] lg:leading-[1.25]">
                      {p.name}
                    </p>
                  </div>
                  <span className="grid size-9 place-items-center self-end rounded-full border-[1.5px] border-brand text-brand transition group-hover:bg-brand group-hover:text-white lg:size-[2.6cqw]">
                    <ArrowRight className="size-4 lg:size-[1.3cqw]" />
                  </span>
                </div>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-strands transition-transform duration-500 group-hover:scale-x-100"
                />
              </Link>
            </li>
          ))}
        </List>
      </div>
    </section>
  );
}

const LIST =
  "mt-8 grid gap-4 lg:absolute lg:left-[33.5cqw] lg:top-[33.6%] lg:mt-0 lg:h-[41.7%] lg:w-[61.7cqw] lg:gap-[2.3cqw]";
const RAIL =
  "auto-cols-[85%] grid-flow-col snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] sm:auto-cols-[calc(50%-0.5rem)] lg:auto-cols-[29.7cqw] [&::-webkit-scrollbar]:hidden";

function List({ scroll, children }) {
  if (!scroll) return <ul className={`${LIST} sm:grid-cols-2`}>{children}</ul>;
  return <ProductScroller className={`${LIST} ${RAIL}`}>{children}</ProductScroller>;
}
