"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "./Icons";

/** Main menu; the Products dropdown lists whatever products exist in /admin. */
function buildNav(productLinks) {
  return [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    {
      label: "Products",
      href: "/products",
      children: productLinks?.length ? productLinks : undefined,
    },
    { label: "Applications", href: "/applications" },
    { label: "Colour Collection", href: "/colour-collection" },
    { label: "Contact", href: "/contact" },
  ];
}

export default function Header({ productLinks }) {
  const NAV = buildNav(productLinks);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // Desktop dropdown: label of a menu just clicked — kept shut until the
  // pointer leaves it, so it doesn't hang open over the new page.
  const [shut, setShut] = useState(null);
  const closeMenus = (label) => {
    setShut(label);
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        solid
          ? "bg-cream/95 shadow-[0_10px_30px_-18px_rgba(31,31,28,0.45)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      {/* Logo strands along the bottom edge once the bar turns solid */}
      <span
        aria-hidden
        className={`absolute inset-x-0 bottom-0 h-[2px] bg-strands transition-opacity duration-300 ${
          solid ? "opacity-90" : "opacity-0"
        }`}
      />

      <div className="flex h-20 items-center justify-between gap-6 px-5 lg:h-24 lg:px-[50px]">
        <Link href="/" aria-label="Acrycord home" className="shrink-0">
          <Image
            src="/logo.webp"
            alt="Acrycord"
            width={4328}
            height={776}
            priority
            className={`h-auto w-44 transition duration-300 lg:w-[230px] ${
              solid ? "" : "brightness-[1.45] drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
            }`}
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-[clamp(1.5rem,2.6vw,2.75rem)]">
            {NAV.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              const isShut = shut === item.label;
              return (
                <li
                  key={item.label}
                  className="group relative"
                  onMouseLeave={() => isShut && setShut(null)}
                >
                  <Link
                    href={item.href}
                    onClick={() => closeMenus(item.label)}
                    className={`relative flex items-center gap-1 py-2 text-[15px] font-medium transition-colors ${
                      solid ? "text-ink hover:text-brand" : "text-white/90 hover:text-white"
                    }`}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        className={`size-4 transition-transform duration-300 ${
                          isShut ? "" : "group-hover:rotate-180 group-has-[:focus-visible]:rotate-180"
                        }`}
                      />
                    )}
                    <span
                      className={`absolute -bottom-1 left-0 h-[2.5px] rounded-full bg-strands transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                  {item.children && (
                    <ul
                      className={`invisible absolute left-1/2 top-full w-72 -translate-x-1/2 translate-y-2 overflow-hidden rounded-2xl bg-white p-2 opacity-0 shadow-xl ring-1 ring-black/5 transition-all duration-200 ${
                        isShut
                          ? ""
                          : "group-hover:visible group-hover:translate-y-1 group-hover:opacity-100 group-has-[:focus-visible]:visible group-has-[:focus-visible]:translate-y-1 group-has-[:focus-visible]:opacity-100"
                      }`}
                    >
                      {item.children.map((c) => (
                        <li key={c.label}>
                          <Link
                            href={c.href}
                            onClick={() => closeMenus(item.label)}
                            className="block rounded-xl px-4 py-2.5 text-sm text-ink transition-colors hover:bg-beige hover:text-brand"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className={`btn hidden px-6 py-3 text-[15px] sm:inline-flex ${
              solid ? "btn-primary" : "btn-light"
            }`}
          >
            Get a Quote <ArrowRight className="size-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid size-11 place-items-center rounded-full lg:hidden ${
              solid ? "text-ink" : "text-white"
            }`}
          >
            <span className="relative block h-3.5 w-6">
              <span
                className={`absolute left-0 h-0.5 w-6 rounded bg-current transition-all ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-6 rounded bg-current transition-opacity ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-6 rounded bg-current transition-all ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-[max-height] duration-300 lg:hidden ${
          open ? "max-h-[32rem]" : "max-h-0"
        }`}
      >
        <ul className="space-y-1 border-t border-black/5 px-5 pb-6 pt-3">
          {NAV.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="block rounded-xl px-3 py-3 font-medium text-ink hover:bg-beige"
              >
                {item.label}
              </Link>
              {item.children?.map((c) => (
                <Link
                  key={c.label}
                  href={c.href}
                  className="block rounded-xl py-2 pl-7 text-sm text-ink/70 hover:text-brand"
                >
                  {c.label}
                </Link>
              ))}
            </li>
          ))}
          <li className="pt-3">
            <Link href="/contact" className="btn btn-primary flex w-full px-6 py-3">
              Get a Quote <ArrowRight className="size-4" />
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
