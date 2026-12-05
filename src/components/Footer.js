import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { getSiteData } from "@/lib/site-data";
import { ArrowRight } from "./Icons";
import { Brand } from "./Brand";
import { ChevronRight, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./SiteIcons";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const tel = (v) => v.replace(/[^\d+]/g, "");

/* Desktop mirrors the 2000 x 667 footer design; 1cqw = 20 design px. */
export default async function Footer() {
  const [{ contact }, year] = await Promise.all([getSiteData(), currentYear()]);

  const links = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Applications", href: "/applications" },
    { label: "Products", href: "/products" },
    { label: "Colour Collection", href: "/colour-collection" },
    { label: "Contact Us", href: "/contact" },
  ];

  const reach = [
    contact.address && { icon: PinIcon, text: contact.address },
    contact.phone && { icon: PhoneIcon, text: contact.phone, href: `tel:${tel(contact.phone)}` },
    contact.whatsapp && {
      icon: WhatsAppIcon,
      text: contact.whatsapp,
      href: `https://wa.me/${tel(contact.whatsapp).replace(/^\+/, "")}`,
      external: true,
    },
    contact.email && { icon: MailIcon, text: contact.email, href: `mailto:${contact.email}` },
  ].filter(Boolean);

  const heading = "font-serif text-3xl text-white lg:text-[1.7cqw] lg:leading-none";
  const underline = "mt-3 block h-[2px] w-14 bg-white/85 lg:mt-[0.75cqw] lg:w-[3.5cqw]";

  return (
    <footer className="@container relative isolate overflow-hidden bg-[#3b3c40] text-white lg:aspect-[2000/667]">
      <Image src="/images/footer-bg.webp" alt="" fill sizes="100vw" className="-z-10 object-cover" />

      <div className="grid gap-12 px-6 pb-10 pt-16 sm:grid-cols-2 sm:px-10 lg:block lg:p-0">
        {/* Brand */}
        <div className="relative pl-6 lg:absolute lg:left-[5.65cqw] lg:top-[6.8cqw] lg:w-[23cqw] lg:pl-[2.85cqw]">
          <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] rounded-full bg-strands-y lg:bottom-auto lg:h-[10.1cqw] lg:w-[0.25cqw]" />
          <Link href="/" aria-label="Acrycord home" className="block">
            <Image
              src="/logo.webp"
              alt="Acrycord"
              width={4328}
              height={776}
              sizes="(min-width: 1024px) 20vw, 260px"
              className="h-auto w-64 brightness-[1.6] lg:w-[19cqw]"
            />
          </Link>
          <p className="mt-3 text-lg leading-snug text-white/90 lg:mt-[1cqw] lg:text-[1.2cqw]">
            Premium Rope Furniture
            <br />
            for Indoor &amp; Outdoor Spaces
          </p>
          <span aria-hidden className="mt-4 block h-px w-20 bg-white/30 lg:mt-[1.4cqw] lg:w-[4.6cqw]" />
          <p className="mt-4 text-[15px] leading-relaxed text-white/80 lg:mt-[1.3cqw] lg:text-[1.05cqw]">
            Crafting comfort, style and durability
            <br className="hidden lg:block" /> with our premium rope furniture.
          </p>
        </div>

        {/* column dividers */}
        {["31cqw", "50.5cqw", "74.75cqw"].map((left) => (
          <span
            key={left}
            aria-hidden
            className="absolute top-[6.65cqw] hidden h-[16.35cqw] w-px bg-white/25 lg:block"
            style={{ left }}
          />
        ))}

        {/* Quick links */}
        <nav aria-label="Footer" className="lg:absolute lg:left-[33.75cqw] lg:top-[6.7cqw]">
          <h2 className={heading}>Quick Links</h2>
          <span aria-hidden className={underline} />
          <ul className="mt-5 space-y-2.5 lg:mt-[1.4cqw] lg:space-y-[0.85cqw]">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="group inline-flex items-center gap-3 text-lg text-white/90 transition hover:text-white lg:gap-[1.2cqw] lg:text-[1.2cqw]"
                >
                  <ChevronRight className="size-4 transition-transform group-hover:translate-x-1 lg:size-[1cqw]" />
                  <span className="bg-strands bg-[length:0%_2px] bg-bottom-left bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]">
                    {l.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Collections */}
        <div className="sm:col-span-2 lg:absolute lg:left-[50.5cqw] lg:text-center lg:top-[6.6cqw] lg:w-[24.25cqw]">
          <div className="inline-flex flex-col items-start">
            <h2 className={`${heading} flex items-center gap-3 lg:gap-[1.1cqw]`}>
              <Image src="/images/rope-icon.webp" alt="" width={107} height={75} className="h-8 w-auto lg:h-[2.4cqw]" />
              Our Collections
            </h2>
            <span aria-hidden className={`${underline} ml-[3.4rem] lg:ml-[4.7cqw]`} />
          </div>
          <Image
            src="/images/rope-knot.webp"
            alt="Rope"
            width={157}
            height={85}
            className="mt-6 h-16 w-auto lg:mx-auto lg:mt-[1.2cqw] lg:h-[4cqw]"
          />
          <p className="mt-3 font-serif text-3xl lg:mt-[0.9cqw] lg:text-[1.85cqw] lg:leading-none">Rope</p>
          <p className="mt-2 text-white/85 lg:mt-[0.8cqw] lg:text-[1.05cqw]">Strong. Flexible. Stylish.</p>
          <Link
            href="/colour-collection"
            className="btn btn-outline-light mt-5 px-6 py-2.5 text-sm lg:mt-[1.6cqw] lg:h-[2.5cqw] lg:px-[1.4cqw] lg:py-0 lg:text-[0.95cqw]"
          >
            Explore Collection <ArrowRight className="size-4 lg:size-[1cqw]" />
          </Link>
        </div>

        {/* Contact */}
        <div className="lg:absolute lg:left-[78.4cqw] lg:top-[6.7cqw] lg:w-[19cqw]">
          <h2 className={heading}>Get in Touch</h2>
          <span aria-hidden className={underline} />
          {reach.length > 0 ? (
            <ul className="mt-6 space-y-4 lg:mt-[2.3cqw] lg:space-y-[1.4cqw]">
              {reach.map(({ icon: Icon, text, href, external }) => {
                const body = (
                  <>
                    <Icon className="mt-0.5 size-6 shrink-0 lg:size-[1.6cqw]" />
                    <span className="whitespace-pre-line">{text}</span>
                  </>
                );
                const cls = "flex items-start gap-4 text-lg text-white/90 lg:gap-[1.8cqw] lg:text-[1.2cqw] lg:leading-snug";
                return (
                  <li key={text}>
                    {href ? (
                      <a
                        href={href}
                        className={`${cls} transition hover:text-white`}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {body}
                      </a>
                    ) : (
                      <p className={cls}>{body}</p>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <Link
              href="/contact"
              className="btn btn-outline-light mt-6 px-6 py-2.5 text-sm lg:mt-[2.3cqw] lg:h-[2.5cqw] lg:px-[1.4cqw] lg:py-0 lg:text-[0.95cqw]"
            >
              Contact Us <ArrowRight className="size-4 lg:size-[1cqw]" />
            </Link>
          )}
        </div>
      </div>

      {/* copyright */}
      <div className="flex items-center gap-4 px-6 pb-8 text-sm text-white/85 sm:px-10 lg:absolute lg:inset-x-0 lg:top-[29.6cqw] lg:gap-[1.4cqw] lg:p-0 lg:px-[2cqw] lg:text-[1.05cqw]">
        <span aria-hidden className="h-px flex-1 bg-white/35" />
        <p className="text-center">
          © {year} <Brand />. All Rights Reserved.
          <span aria-hidden className="mx-2 text-white/40">|</span>
          <a
            href="https://www.cybertricksmedia.com/"
            target="_blank"
            rel="noopener"
            className="whitespace-nowrap text-white underline-offset-4 transition hover:underline"
          >
            cybertricksmedia Pvt Ltd
          </a>
        </p>
        <span aria-hidden className="h-px flex-1 bg-white/35" />
      </div>
    </footer>
  );
}
