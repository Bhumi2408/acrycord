import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getSiteData } from "@/lib/site-data";
import CtaBand from "@/components/CtaBand";
import { StrandMark } from "@/components/Strands";
import { ArrowRight } from "@/components/Icons";
import { ChairIcon, CheckCircleIcon, DiningIcon, PatioIcon, SofaIcon } from "@/components/SiteIcons";

export const metadata = {
  title: "Applications | Acrycord",
  description: "Acrycord ropes and synthetic wicker for outdoor chairs, dining furniture, outdoor sofas and garden & patio spaces.",
};


const USES = [
  {
    title: "Outdoor Chairs",
    icon: ChairIcon,
    image: "/images/app-outdoor-chairs.webp",
    text: "Lounge chairs, armchairs and accent seating — woven backs and arms that bring colour and texture to any terrace or balcony.",
    spaces: ["Lounge chairs", "Armchairs", "Accent seating"],
    materials: ["5mm", "7mm", "wicker"],
  },
  {
    title: "Dining Furniture",
    icon: DiningIcon,
    image: "/images/app-dining.webp",
    text: "Dining chairs and seating for outdoor terraces, patios and poolside dining areas.",
    spaces: ["Dining chairs", "Bar stools", "Café seating"],
    materials: ["5mm", "wicker"],
  },
  {
    title: "Outdoor Sofas",
    icon: SofaIcon,
    image: "/images/app-sofas.webp",
    text: "Sofas, sectionals and daybeds for decks, lounges and garden seating.",
    spaces: ["Sofas", "Sectionals", "Daybeds"],
    materials: ["7mm", "wicker"],
  },
  {
    title: "Garden & Patio",
    icon: PatioIcon,
    image: "/images/app-garden.webp",
    text: "Swings, loungers and garden furniture for hospitality and residential spaces.",
    spaces: ["Swings", "Sun loungers", "Hospitality & residential"],
    materials: ["7mm", "wicker"],
  },
];

/** "Works with" chips: suggested products that exist, plus any newer ones, plus wicker. */
function worksWith(use, products, weaves) {
  const chips = products
    .filter((p) => use.materials.includes(p.id) || !["5mm", "7mm"].includes(p.id))
    .map((p) => ({ label: `${p.size} ${p.name}`, href: `/products/#${p.id}` }));
  if (use.materials.includes("wicker") && weaves.length) chips.push({ label: "Synthetic Wicker", href: "/products/#wicker" });
  return chips;
}

function compare(products, colours, weaves) {
  const sizes = [...new Set(products.map((p) => p.size))].join(" & ");
  const widths = [...new Set(weaves.map((w) => w.width).filter(Boolean))].join(" / ");
  return [
    {
      name: "Acrylic & Polypropylene Rope",
      dark: true,
      href: "/products/#acrylic",
      points: [
        "100% solution dyed acrylic & polypropylene",
        "European yarn",
        sizes,
        colours.length && `${colours.length} colour options`,
        "UV resistance & all-weather performance",
        "5-year warranty",
      ].filter(Boolean),
    },
    {
      name: "Synthetic Wicker",
      href: "/products/#wicker",
      points: [
        "100% virgin HDPE",
        widths && `${widths} weave`,
        weaves.length && `${weaves.length} finishes — ${weaves.map((w) => w.name).join(", ")}`,
        "100% waterproof",
        "Mold & mildew resistant",
        "Washable, low maintenance",
      ].filter(Boolean),
    },
  ];
}

export default async function ApplicationsPage() {
  const { products, colours, weaves } = await getSiteData();
  const COMPARE = compare(products, colours, weaves);
  return (
    <main>
      <PageHero
        eyebrow="Applications"
        image="/images/app-garden.webp"
        imageClass="object-center"
        title={
          <>
            Designed for
            <br />
            <em className="text-gold">Real Spaces</em>
          </>
        }
        text="Versatile and durable, Acrycord ropes are perfect for a wide range of indoor and outdoor furniture."
      >
        <ul className="mt-8 flex flex-wrap gap-2">
          {USES.map((u) => (
            <li key={u.title}>
              <a
                href={`#${u.title.toLowerCase().replace(/\W+/g, "-")}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm backdrop-blur transition hover:bg-white hover:text-ink"
              >
                <u.icon className="size-4" />
                {u.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="bg-cream-light px-5 py-16 sm:px-8 lg:px-[6vw] lg:py-[6vw]">
        <div className="space-y-20 lg:space-y-[7vw]">
          {USES.map((u, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={u.title}
                id={u.title.toLowerCase().replace(/\W+/g, "-")}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[5vw]"
              >
                <div data-reveal className={`relative ${flip ? "lg:order-2" : ""}`}>
                  <span
                    aria-hidden
                    className={`absolute -bottom-5 h-3/4 w-3/4 rounded-[2.5rem] bg-beige ${flip ? "-right-5" : "-left-5"}`}
                  />
                  <div className="group relative aspect-[3/2] overflow-hidden rounded-[2rem] shadow-[0_34px_60px_-36px_rgba(0,0,0,0.6)]">
                    <Image
                      src={u.image}
                      alt={u.title}
                      fill
                      sizes="(min-width: 1024px) 45vw, 95vw"
                      className="object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                    />
                    <span className="absolute left-5 top-5 font-serif text-6xl leading-none text-white/90 drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
                      0{i + 1}
                    </span>
                  </div>
                </div>
                <div data-reveal style={{ "--d": "120ms" }}>
                  <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] text-brand">
                    <u.icon className="size-5" />
                    Application 0{i + 1}
                    <StrandMark className="h-3 w-auto" />
                  </p>
                  <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">{u.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink/75">{u.text}</p>
                  <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
                    {u.spaces.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-ink/80">
                        <CheckCircleIcon className="size-4 shrink-0 text-brand" />
                        {s}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-7 text-[11px] uppercase tracking-[0.2em] text-ink/50">Works with</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {worksWith(u, products, weaves).map((m) => (
                      <li key={m.href}>
                        <Link
                          href={m.href}
                          className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-black/10 transition hover:bg-brand hover:text-white"
                        >
                          {m.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Choose your material */}
      <section className="bg-cream px-5 py-16 sm:px-8 lg:px-[6vw] lg:py-[5vw]">
        <div data-reveal className="text-center">
          <p className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] text-brand">
            Choose Your Material
            <StrandMark className="h-3 w-auto" />
          </p>
          <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Rope or Wicker?</h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
          {COMPARE.map((m, i) => (
            <div
              key={m.name}
              data-reveal
              style={{ "--d": `${i * 120}ms` }}
              className={`relative flex flex-col overflow-hidden rounded-[2rem] p-8 lg:p-10 ${
                m.dark ? "bg-brand text-white" : "bg-white text-ink ring-1 ring-black/5"
              } shadow-[0_30px_60px_-38px_rgba(0,0,0,0.7)]`}
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-strands" />
              <h3 className="font-serif text-3xl">{m.name}</h3>
              <ul className="mt-6 space-y-3">
                {m.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <CheckCircleIcon className={`mt-0.5 size-5 shrink-0 ${m.dark ? "text-gold" : "text-brand"}`} />
                    <span className={m.dark ? "text-white/85" : "text-ink/80"}>{p}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={m.href}
                className={`btn mt-8 max-w-full self-start whitespace-normal px-6 py-3 text-left text-sm ${m.dark ? "btn-light" : "btn-primary"}`}
              >
                Explore {m.name} <ArrowRight className="size-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="Have a Project in Mind?"
        text="Tell us what you're building and we'll suggest the right rope or weave."
        href="/products/"
        label="View Products"
      />
    </main>
  );
}
