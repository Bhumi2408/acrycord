import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { StrandMark } from "@/components/Strands";
import { ArrowRight } from "@/components/Icons";
import { MailIcon, PhoneIcon } from "@/components/SiteIcons";
import { WICKER } from "@/data/wicker";
import { getSiteData } from "@/lib/site-data";
import { BTN_PAIR } from "@/lib/ui";

export const metadata = {
  title: "Products | Acrycord",
  description:
    "Acrycord acrylic and polypropylene ropes in 5MM and 7MM, and the Synthetic Wicker Collection of HDPE rattan weaves for outdoor furniture.",
};

const tel = (v) => v.replace(/[^\d+]/g, "");

function Eyebrow({ children, light }) {
  return (
    <p className={`flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] ${light ? "text-white/80" : "text-brand"}`}>
      {children}
      <StrandMark className="h-3 w-auto" />
    </p>
  );
}

/** Fanned stack of wicker samples; spreads out on hover. */
function SampleFan({ weaves }) {
  const mid = (weaves.length - 1) / 2;
  return (
    <div className="group relative mx-auto h-[24rem] w-full max-w-xl">
      {weaves.map((w, k) => (
        <div
          key={w.code}
          className="absolute left-1/2 top-1/2 w-[80%] overflow-hidden rounded-xl shadow-[0_24px_40px_-18px_rgba(0,0,0,0.85)] ring-4 ring-white/90 transition-transform duration-700 ease-out [transform:translate(-50%,-50%)_translateY(var(--y))_rotate(var(--r))] group-hover:[transform:translate(-50%,-50%)_translateY(var(--y2))_rotate(0deg)]"
          style={{ "--y": `${(k - mid) * 34}px`, "--y2": `${(k - mid) * Math.min(74, 300 / weaves.length)}px`, "--r": `${(k - mid) * -4}deg`, zIndex: k }}
        >
          <div className="relative aspect-[3.6/1]">
            <Image src={w.image} alt="" fill sizes="30vw" className="object-cover" />
          </div>
          <span className="absolute bottom-1.5 left-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white backdrop-blur">
            {w.code}
          </span>
        </div>
      ))}
    </div>
  );
}

export default async function ProductsPage() {
  const { products, colours, contact, weaves } = await getSiteData();

  return (
    <main>
      <PageHero
        eyebrow="Our Products"
        image="/images/grey-waves-bg.webp"
        imageClass="object-center"
        title={
          <>
            Ropes &amp; Weaves for
            <br />
            <em className="text-gold">Outdoor Living</em>
          </>
        }
        text="Premium acrylic and polypropylene ropes and synthetic wicker weaves for furniture makers and design applications."
        aside={weaves.length ? <SampleFan weaves={weaves.slice(0, 5)} /> : null}
      >
        <div className={`mt-8 flex flex-wrap gap-3 ${BTN_PAIR}`}>
          <a href="#acrylic" className="btn btn-light px-6 py-3 text-sm">
            <span className="sm:hidden">Ropes</span>
            <span className="hidden sm:inline">Acrylic &amp; Polypropylene Ropes</span>
          </a>
          <a href="#wicker" className="btn btn-outline-light px-6 py-3 text-sm">
            Synthetic Wicker
          </a>
        </div>
      </PageHero>

      {/* Acrylic ropes */}
      <section id="acrylic" className="bg-cream-light px-5 py-16 sm:px-8 lg:px-[6vw] lg:py-[5vw]">
        <div data-reveal className="max-w-2xl">
          <Eyebrow>Acrylic & Polypropylene Rope</Eyebrow>
          <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">
            Premium <em className="text-brand">Acrylic & Polypropylene Ropes</em>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/75">
            Crafted using European 100% solution dyed acrylic and polypropylene yarn — lasting strength, vibrant colour and
            all-weather performance for modern outdoor and indoor furniture.
          </p>
        </div>

        <ul className="mt-10 grid gap-6 lg:grid-cols-2">
          {products.map((p, i) => (
            <li
              key={p.id}
              id={p.id}
              data-reveal
              style={{ "--d": `${i * 120}ms` }}
              className="target-ring group overflow-hidden rounded-[2rem] bg-white shadow-[0_28px_56px_-38px_rgba(0,0,0,0.6)] ring-1 ring-black/5"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={p.image}
                  alt={`${p.size} ${p.name}`}
                  fill
                  sizes="(min-width: 1024px) 45vw, 95vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-1.5 font-serif text-2xl text-ink backdrop-blur">
                  {p.size}
                </span>
              </div>
              <div className="p-7">
                <h3 className="font-serif text-3xl text-ink">
                  {p.size} {p.name}
                </h3>
                <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-dashed border-ink/15 pt-5 sm:grid-cols-3">
                  {[
                    ["Material", p.material],
                    ["Yarn", p.yarn],
                    ["Colours", p.colours || `${colours.length} options`],
                  ].filter(([, v]) => v).map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[11px] uppercase tracking-[0.2em] text-ink/50">{k}</dt>
                      <dd className="mt-1 font-medium text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <ul aria-label="Available colours" className="flex -space-x-1.5">
                    {colours.map((c) => (
                      <li
                        key={c.id}
                        title={`${c.name} ${c.code}`}
                        className="size-6 rounded-full ring-2 ring-white"
                        style={{ background: c.hex }}
                      />
                    ))}
                  </ul>
                  <div className={`flex w-full gap-2 sm:w-auto ${BTN_PAIR}`}>
                    <Link href="/colour-collection/" className="btn btn-outline px-5 py-2.5 text-sm">
                      Colours
                    </Link>
                    <Link href="/contact/" className="btn btn-primary px-5 py-2.5 text-sm">
                      Get a Quote <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Synthetic wicker catalogue */}
      <section id="wicker" className="bg-grid bg-[#faf6f0] px-5 py-16 sm:px-8 lg:px-[6vw] lg:py-[5vw]">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-8 border-b border-ink/10 pb-8">
          <div className="max-w-2xl">
            <Eyebrow>Catalogue</Eyebrow>
            <h2 className="mt-3 font-serif text-5xl uppercase leading-[1] tracking-tight text-ink lg:text-[clamp(3rem,4.5vw,4.75rem)]">
              Synthetic Wicker
              <br />
              <em className="text-brand">Collection</em>
            </h2>
            <p className="mt-4 text-sm uppercase tracking-[0.14em] text-ink/60">{WICKER.tagline}</p>
          </div>
          <dl className="grid grid-cols-3 gap-6 sm:gap-10">
            {WICKER.meta.map(([k, v]) => (
              <div key={k}>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-ink/50">{k}</dt>
                <dd className="mt-1 text-sm font-semibold uppercase tracking-wide text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p data-reveal className="mt-6 max-w-2xl leading-relaxed text-ink/70">
          {WICKER.intro}
        </p>

        <div className="mt-10 space-y-6">
          {weaves.map((w, i) => (
            <article
              key={w.code}
              id={w.code.toLowerCase()}
              data-reveal
              className="target-ring grid overflow-hidden rounded-[1.75rem] bg-white shadow-[0_26px_50px_-38px_rgba(0,0,0,0.55)] ring-1 ring-black/5 lg:grid-cols-[1.1fr_1fr]"
            >
              <div className="relative flex flex-col justify-center bg-linear-to-br from-[#f5f0e9] to-white p-6 sm:p-10">
                <div className="flex gap-2">
                  <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold tracking-wider text-white">{w.code}</span>
                  <span className="rounded-full border border-ink/15 px-3 py-1 text-xs tracking-wider text-ink/60">
                    {String(i + 1).padStart(2, "0")} / {String(weaves.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="relative mt-6 overflow-hidden rounded-xl shadow-[0_18px_30px_-22px_rgba(0,0,0,0.7)]">
                  <Image
                    src={w.image}
                    alt={`${w.name} synthetic wicker sample`}
                    width={w.w}
                    height={w.h}
                    sizes="(min-width: 1024px) 45vw, 90vw"
                    className="h-auto w-full"
                  />
                </div>
                <span aria-hidden className="absolute bottom-5 right-5 size-2.5 rounded-full" style={{ background: w.hex }} />
              </div>
              <div className="flex flex-col p-6 sm:p-10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-3xl text-ink lg:text-[2.3rem]">{w.name}</h3>
                    <p className="mt-1 text-ink/60">{w.summary}</p>
                  </div>
                  <span
                    aria-hidden
                    className="size-12 shrink-0 rounded-full shadow-[inset_0_-3px_8px_rgba(0,0,0,0.3)] ring-4 ring-[#f3eee7]"
                    style={{ background: w.hex }}
                  />
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-dashed border-ink/15 pt-6">
                  {[
                    ["Finish", w.finish],
                    ["Texture", w.texture],
                    ["Pattern", w.pattern],
                    ["Width", w.width],
                  ].filter(([, v]) => v).map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[11px] uppercase tracking-[0.2em] text-ink/50">{k}</dt>
                      <dd className="mt-1 font-medium text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                  <p className="flex items-center gap-2 text-sm tracking-wide text-ink/55">
                    <span aria-hidden className="size-4 rounded-full" style={{ background: w.hex }} />
                    {w.tags}
                  </p>
                  <Link href="/contact/" className="text-sm font-semibold uppercase tracking-[0.15em] text-ink transition hover:text-brand">
                    Request Sample →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Technical specifications + samples */}
        <div
          data-reveal
          className="mt-10 grid overflow-hidden rounded-[2rem] bg-[#232325] text-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] lg:grid-cols-[1.2fr_1fr]"
        >
          <div className="p-7 sm:p-10">
            <p className="flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-white/55">
              Technical Specifications <span aria-hidden className="h-px flex-1 bg-white/15" />
            </p>
            <dl className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {WICKER.specs.map(([k, a, b]) => (
                <div key={k} className="border-l border-white/15 pl-4">
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-white/50">{k}</dt>
                  <dd className="mt-1.5 text-white">{a}</dd>
                  <dd className="text-white/60">{b}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-6">
              {WICKER.tags.map((t) => (
                <li key={t} className="rounded-full border border-white/20 px-4 py-1.5 text-sm text-white/80">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col border-t border-white/10 p-7 sm:p-10 lg:border-l lg:border-t-0">
            <h3 className="font-serif text-4xl leading-tight">
              Request samples
              <br />
              <em className="text-white/60">&amp; bulk pricing</em>
            </h3>
            <p className="mt-3 text-white/65">
              Tell us the weave, quantity and application and we&rsquo;ll get back to you.
            </p>
            <ul className="mt-7 space-y-4">
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="group flex items-center gap-4">
                    <span className="grid size-11 place-items-center rounded-full border border-white/20 transition group-hover:bg-white group-hover:text-ink">
                      <MailIcon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-[11px] uppercase tracking-[0.2em] text-white/50">Email</span>
                      {contact.email}
                    </span>
                  </a>
                </li>
              )}
              {contact.phone && (
                <li>
                  <a href={`tel:${tel(contact.phone)}`} className="group flex items-center gap-4">
                    <span className="grid size-11 place-items-center rounded-full border border-white/20 transition group-hover:bg-white group-hover:text-ink">
                      <PhoneIcon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-[11px] uppercase tracking-[0.2em] text-white/50">Phone</span>
                      {contact.phone}
                    </span>
                  </a>
                </li>
              )}
            </ul>
            <div className="mt-auto border-t border-white/10 pt-6">
              <p className="flex justify-between text-[11px] uppercase tracking-[0.2em] text-white/50">
                <span>RW Collection</span>
                <span>{weaves.length} weaves</span>
              </p>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {weaves.map((w) => (
                  <a key={w.code} href={`#${w.code.toLowerCase()}`} title={w.name} className="relative aspect-[2/1] overflow-hidden rounded-md ring-1 ring-white/15 transition hover:-translate-y-0.5 hover:ring-white/60">
                    <Image src={w.image} alt={w.name} fill sizes="80px" className="object-cover" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Need a Custom Requirement?"
        text="Share your size, colour and quantity — we'll help you pick the right rope or weave."
        href="/colour-collection/"
        label="Browse Colours"
      />
    </main>
  );
}
