import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { StrandMark } from "@/components/Strands";
import { WEAVES } from "@/data/wicker";
import { getSiteData } from "@/lib/site-data";

export const metadata = {
  title: "Colour Collection | Acrycord",
  description: "Explore the Acrycord acrylic and polypropylene rope colour collection and synthetic wicker finishes.",
};

export default async function ColourCollectionPage() {
  const { colours } = await getSiteData();

  return (
    <main>
      <PageHero
        eyebrow="Colour Collection"
        image="/images/grey-waves-bg.webp"
        imageClass="object-center"
        title={
          <>
            Colour That <em className="text-gold">Lasts</em>
          </>
        }
        text="Solution dyed acrylic and polypropylene ropes in a palette made for modern outdoor and indoor furniture."
        aside={
          <div className="grid grid-cols-5 gap-3">
            {colours.slice(0, 10).map((c, i) => (
              <span
                key={c.id}
                className="animate-fade-up aspect-square rounded-full shadow-[inset_0_-4px_10px_rgba(0,0,0,0.3),0_10px_20px_-10px_rgba(0,0,0,0.8)]"
                style={{
                  backgroundColor: c.hex,
                  backgroundImage: "url(/images/rope-swatch.jpg)",
                  backgroundSize: "cover",
                  backgroundBlendMode: "overlay",
                  animationDelay: `${i * 60}ms`,
                }}
              />
            ))}
          </div>
        }
      />

      <section className="bg-cream-light px-5 py-16 sm:px-8 lg:px-[6vw] lg:py-[5vw]">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] text-brand">
              Acrylic & Polypropylene Rope
              <StrandMark className="h-3 w-auto" />
            </p>
            <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">{colours.length} Rope Colours</h2>
          </div>
          <p className="text-ink/60">Available in 5MM &amp; 7MM.</p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {colours.map((c, i) => (
            <li
              key={c.id}
              id={c.code}
              data-reveal
              style={{ "--d": `${(i % 5) * 70}ms` }}
              className="target-ring group overflow-hidden rounded-[1.5rem] bg-white shadow-[0_24px_44px_-34px_rgba(0,0,0,0.55)] ring-1 ring-black/5 transition duration-300 hover:-translate-y-1.5"
            >
              <div
                className="aspect-square transition-[background-size] duration-700 [background-size:100%] group-hover:[background-size:130%]"
                style={{
                  backgroundColor: c.hex,
                  backgroundImage: "url(/images/rope-swatch.jpg)",
                  backgroundPosition: "center",
                  backgroundBlendMode: "overlay",
                }}
              />
              <div className="flex items-center justify-between gap-2 p-4">
                <div className="min-w-0">
                  <p className="truncate font-serif text-xl text-ink">{c.name}</p>
                  <p className="text-xs tracking-wider text-logo-grey">{c.code}</p>
                </div>
                <span aria-hidden className="size-4 shrink-0 rounded-full ring-2 ring-white shadow" style={{ background: c.hex }} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-grid bg-[#faf6f0] px-5 py-16 sm:px-8 lg:px-[6vw] lg:py-[5vw]">
        <div data-reveal>
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] text-brand">
            Synthetic Wicker
            <StrandMark className="h-3 w-auto" />
          </p>
          <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">{WEAVES.length} Wicker Finishes</h2>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {WEAVES.map((w, i) => (
            <li key={w.code} data-reveal style={{ "--d": `${i * 70}ms` }}>
              <Link
                href={`/products/#${w.code.toLowerCase()}`}
                className="group block overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-black/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="relative aspect-[2/1] overflow-hidden">
                  <Image src={w.image} alt={w.name} fill sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="flex items-center justify-between gap-2 p-4">
                  <div>
                    <p className="font-serif text-lg text-ink">{w.name}</p>
                    <p className="text-xs tracking-wider text-logo-grey">{w.code}</p>
                  </div>
                  <span aria-hidden className="size-4 rounded-full ring-2 ring-white shadow" style={{ background: w.hex }} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title="Want to See the Colours in Person?" text="Ask us for colour samples of the ropes and weaves you like." href="/products/" label="View Products" />
    </main>
  );
}
