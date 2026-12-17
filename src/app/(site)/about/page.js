import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getSiteData } from "@/lib/site-data";
import { Brand } from "@/components/Brand";
import CtaBand from "@/components/CtaBand";
import WeaveExplorer from "@/components/WeaveExplorer";
import { ArrowRight, Palette, Spool } from "@/components/Icons";
import { CheckCircleIcon, HandshakeIcon, RopeTwistIcon, TargetIcon } from "@/components/SiteIcons";

export const metadata = {
  title: "About Us | Acrycord",
  description:
    "Acrycord is an Indian manufacturer of premium acrylic and polypropylene ropes, crafted using European 100% solution dyed acrylic and polypropylene yarn.",
};

const STEPS = [
  { icon: Spool, title: "Choose the Yarn", text: "We use 100% solution-dyed acrylic and polypropylene yarn for lasting colour." },
  { icon: Palette, title: "Build the Colour", text: "A refined palette for versatile design needs." },
  { icon: RopeTwistIcon, title: "Form the Rope", text: "Precision construction for superior strength." },
  { icon: CheckCircleIcon, title: "Check the Finish", text: "A flawless finish, ready for creative use." },
];

const GUIDES = [
  { title: "Material Focus", text: "Premium acrylic and polypropylene yarn for strength and longevity.", image: "/about/rope-stack.webp" },
  { title: "Colour Consistency", text: "Rich, lasting colours across every batch.", image: "/images/rope-5mm.jpg" },
  { title: "Designed for Use", text: "Ropes that perform beautifully in real spaces.", image: "/about/rope-grey.webp" },
];

const ROPE = "M0 20 C 62 2, 125 2, 187 20 S 312 38, 375 20 S 500 2, 562 20 S 687 38, 750 20 S 875 2, 1000 20";

function SectionTitle({ children }) {
  return (
    <div className="flex items-center justify-center gap-5">
      <span aria-hidden className="h-px w-16 bg-ink/25 sm:w-28" />
      <h2 className="text-center font-serif text-3xl text-ink sm:text-4xl lg:text-[clamp(2.2rem,2.8vw,3rem)]">{children}</h2>
      <span aria-hidden className="h-px w-16 bg-ink/25 sm:w-28" />
    </div>
  );
}

export default async function AboutPage() {
  const { weaves, products } = await getSiteData();
  const sizes = [...new Set(products.map((p) => p.size))].join(" & ");
  return (
    <main>
      <PageHero
        eyebrow="About Acrycord"
        image="/about/hero-bg.webp"
        title={
          <>
            Crafted Around the
            <br />
            Strength of <em className="text-gold">Every Strand</em>
          </>
        }
        text="An Indian acrylic and polypropylene rope manufacturer, working with European 100% solution-dyed acrylic and polypropylene yarn to create rope for furniture makers and design applications."
      />

      {/* Our Story — background artwork carries the collage on the left */}
      <section className="relative overflow-hidden bg-[#fbf4ee] xl:aspect-[1024/344]">
        <Image
          src="/about/story-bg.webp"
          alt="Rope-woven lounge chair in a garden with a close-up of the rope weave"
          fill
          sizes="100vw"
          className="hidden object-cover xl:block"
        />
        {/*
          below xl: portrait artwork (1024 x 1536). Its waves sit behind the
          heading, its collage below the text, and the plain cream between
          them stretches with the copy.
        */}
        <div aria-hidden className="absolute inset-0 bg-[#fcf3ed] xl:hidden">
          <div className="absolute inset-x-0 top-0 aspect-[1024/1536] [mask-image:linear-gradient(to_bottom,black_20%,transparent_32%)]">
            <Image src="/about/story-mobile.webp" alt="" fill sizes="(min-width: 1280px) 1px, 100vw" className="object-cover" />
          </div>
          <div className="absolute inset-x-0 bottom-0 aspect-[1024/1536] [mask-image:linear-gradient(to_top,black_42%,transparent_48%)]">
            <Image src="/about/story-mobile.webp" alt="" fill sizes="(min-width: 1280px) 1px, 100vw" className="object-cover" />
          </div>
        </div>

        <div
          data-reveal
          className="relative px-5 pb-[66vw] pt-[22vw] sm:px-8 sm:pt-[16vw] xl:absolute xl:left-[54.5%] xl:right-[4.5vw] xl:top-1/2 xl:-translate-y-1/2 xl:p-0"
        >
          <div className="flex items-center gap-5">
            <h2 className="font-serif text-5xl text-ink xl:text-[clamp(3rem,3.6vw,4.4rem)]">
              Our <em className="text-[#a07a3c]">Story</em>
            </h2>
            <span aria-hidden className="h-px max-w-40 flex-1 bg-[#a07a3c]/60" />
          </div>
          <p className="mt-5 text-lg leading-relaxed text-ink/80 xl:mt-[1.2vw] xl:text-[clamp(16px,1.2vw,20px)]">
            <Brand /> is a proudly Indian manufacturer of premium acrylic and polypropylene ropes, crafted using European
            100% solution dyed acrylic and polypropylene yarn. We combine advanced manufacturing expertise with a passion
            for durable, beautiful and weather-ready woven solutions for modern indoor and outdoor spaces.
          </p>
          <p className="mt-4 leading-relaxed text-ink/70 xl:mt-[0.9vw] xl:text-[clamp(14px,1vw,17px)]">
            We carefully select premium acrylic and polypropylene yarn, plan colours with precision and craft ropes that are
            strong, smooth and consistent. Every strand goes through a thoughtful process to ensure the
            perfect balance of durability, flexibility and refined finish.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2 xl:mt-[1.4vw]">
            {["100% Solution Dyed Acrylic & Polypropylene", "European Yarn", sizes, "Indoor & Outdoor"].filter(Boolean).map((t) => (
              <li key={t} className="rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-ink ring-1 ring-black/5">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How We Work */}
      <section className="bg-cream-light px-5 pb-16 pt-14 sm:px-8 lg:px-[6vw] lg:pb-[5vw] lg:pt-[4vw]">
        <SectionTitle>How We Work</SectionTitle>
        <div data-reveal className="relative mt-12">
          {/* a rope that draws itself through the numbered steps */}
          <svg
            aria-hidden
            viewBox="0 0 1000 40"
            preserveAspectRatio="none"
            className="absolute inset-x-[8%] top-1 hidden h-10 w-[84%] lg:block"
          >
            <defs>
              <mask id="rope-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="40">
                <path d={ROPE} pathLength="1" className="rope-draw" stroke="#fff" strokeWidth="16" fill="none" />
              </mask>
            </defs>
            <g mask="url(#rope-reveal)" fill="none">
              <path d={ROPE} stroke="#b9a68a" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <path d={ROPE} stroke="#6f5f49" strokeWidth="2.4" strokeDasharray="2 5" vectorEffect="non-scaling-stroke" />
            </g>
          </svg>
          <ol className="relative grid gap-10 pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                className="group relative rounded-[1.75rem] bg-brand px-6 pb-8 pt-12 text-center text-white shadow-[0_26px_50px_-30px_rgba(30,30,32,0.9)] transition duration-300 hover:-translate-y-1.5"
              >
                <span className="absolute -top-6 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full bg-cream font-serif text-xl text-ink ring-4 ring-cream-light shadow-md">
                  {i + 1}
                </span>
                <Icon className="mx-auto size-11 text-white/90 transition duration-300 group-hover:scale-110" />
                <h3 className="mt-4 font-serif text-2xl">{title}</h3>
                <p className="mt-2 text-white/75">{text}</p>
                <span
                  aria-hidden
                  className="absolute inset-x-8 bottom-0 h-[3px] origin-left scale-x-0 rounded-full bg-strands transition-transform duration-500 group-hover:scale-x-100"
                />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What Guides Our Work */}
      <section className="bg-cream px-5 py-16 sm:px-8 lg:px-[6vw] lg:py-[5vw]">
        <SectionTitle>What Guides Our Work</SectionTitle>
        <ul className="mt-10 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {GUIDES.map((g, i) => (
            <li
              key={g.title}
              data-reveal
              style={{ "--d": `${i * 120}ms` }}
              className="group flex min-w-0 items-stretch gap-4 rounded-[1.5rem] bg-white p-3 sm:gap-5 shadow-[0_24px_44px_-34px_rgba(0,0,0,0.55)] ring-1 ring-black/5 transition duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-2xl sm:w-36">
                <Image src={g.image} alt="" fill sizes="150px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="flex items-stretch gap-4 py-3 pr-3">
                <span aria-hidden className="w-[3px] shrink-0 rounded-full bg-strands-y" />
                <div className="self-center">
                  <h3 className="font-serif text-2xl text-ink">{g.title}</h3>
                  <p className="mt-2 text-ink/65">{g.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Vision & Commitment */}
      <section className="bg-cream-light px-5 py-16 sm:px-8 lg:px-[6vw] lg:py-[5vw]">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-0">
          {[
            {
              icon: TargetIcon,
              title: "Vision",
              text: "To be a trusted global choice for premium acrylic and polypropylene rope solutions that elevate the beauty, comfort and durability of modern living spaces.",
            },
            {
              icon: HandshakeIcon,
              title: "Commitment",
              text: "To deliver consistent quality, long-lasting performance and reliable value through innovation, craftsmanship and customer-focused manufacturing.",
            },
          ].map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              data-reveal
              style={{ "--d": `${i * 150}ms` }}
              className={`flex gap-6 ${i === 1 ? "lg:border-l lg:border-[#a07a3c]/40 lg:pl-[4vw]" : "lg:pr-[4vw]"}`}
            >
              <span className="grid size-20 shrink-0 place-items-center rounded-full bg-[#f1e4d3] text-[#a07a3c] shadow-inner">
                <Icon className="size-10" />
              </span>
              <div>
                <h2 className="font-serif text-4xl text-ink">
                  Our <em className="text-[#a07a3c]">{title}</em>
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-ink/75">{text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Link href="/products/" className="btn btn-primary px-7 py-3.5">
            See Our Products <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <WeaveExplorer id="about-wicker" weaves={weaves} />

      <CtaBand />
    </main>
  );
}

