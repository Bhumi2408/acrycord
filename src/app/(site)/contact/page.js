import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { StrandMark } from "@/components/Strands";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/SiteIcons";
import { getSiteData } from "@/lib/site-data";

export const metadata = {
  title: "Contact Us | Acrycord",
  description: "Get in touch with Acrycord for acrylic and polypropylene ropes, synthetic wicker, colour samples and quotes.",
};

const tel = (v) => v.replace(/[^\d+]/g, "");

export default async function ContactPage() {
  const { contact, products, colours, weaves } = await getSiteData();
  const interests = [
    ...products.map((p, i) => ({ label: `${p.size} ${p.name}`, color: colours[i * 3]?.hex ?? "#d8c3a0" })),
    ...(weaves.length ? [{ label: "Synthetic Wicker", color: weaves[0].hex }] : []),
  ];

  const cards = [
    contact.address && {
      icon: PinIcon,
      label: "Visit Us",
      value: contact.address,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`,
      external: true,
    },
    contact.phone && { icon: PhoneIcon, label: "Call Us", value: contact.phone, href: `tel:${tel(contact.phone)}` },
    contact.email && { icon: MailIcon, label: "Email Us", value: contact.email, href: `mailto:${contact.email}` },
  ].filter(Boolean);

  return (
    <main>
      <PageHero
        eyebrow="Contact Us"
        image="/images/footer-bg.webp"
        imageClass="object-center"
        title={
          <>
            Let&rsquo;s Talk <em className="text-gold">Rope</em>
          </>
        }
        text="Questions about colours, sizes, weaves or samples? Send us a message."
      />

      <section className="relative bg-cream-light px-5 pb-16 sm:px-8 lg:px-[6vw] lg:pb-[5vw]">
        {/* info cards overlap the banner */}
        <ul className="relative z-10 -mt-14 grid gap-4 md:grid-cols-3 lg:-mt-[4.5vw] lg:gap-6">
          {cards.map(({ icon: Icon, label, value, href, external }, i) => (
            <li key={label} data-reveal style={{ "--d": `${i * 100}ms` }}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group relative flex h-full gap-5 overflow-hidden rounded-[1.75rem] bg-white p-6 shadow-[0_28px_56px_-34px_rgba(0,0,0,0.55)] ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 lg:p-7"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand text-white transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-105">
                  <Icon className="size-6" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-ink/50">{label}</span>
                  <span className="mt-1 block leading-snug text-ink">{value}</span>
                </span>
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-strands transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-8 lg:mt-[4.5vw] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-[3.5vw]">
          <div data-reveal id="enquiry">
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] text-brand">
              Send an Enquiry
              <StrandMark className="h-3 w-auto" />
            </p>
            <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">
              Tell Us What You <em className="text-brand">Need</em>
            </h2>
            <div className="mt-8">
              <ContactForm email={contact.email} whatsapp={contact.whatsapp} interests={interests} />
            </div>
          </div>

          {contact.address && (
            <div data-reveal style={{ "--d": "150ms" }} className="relative min-h-[24rem] overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-38px_rgba(0,0,0,0.6)] ring-1 ring-black/5">
              <iframe
                title="Acrycord location map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full grayscale-[0.85] contrast-[1.05] transition duration-700 hover:grayscale-0"
              />
              <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-strands" />
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
