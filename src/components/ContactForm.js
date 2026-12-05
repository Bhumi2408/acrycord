"use client";

import { useState } from "react";
import { SendIcon, WhatsAppIcon } from "./SiteIcons";
import { BTN_PAIR } from "@/lib/ui";

const INTERESTS = [
  { label: "5MM Acrylic & Polypropylene Rope", color: "#d8c3a0" },
  { label: "7MM Acrylic & Polypropylene Rope", color: "#5b5b5d" },
  { label: "Synthetic Wicker", color: "#8a6a4a" },
  { label: "Colour Samples", strands: true },
];

const input =
  "block w-full rounded-xl border border-ink/15 bg-white px-4 py-3 outline-none transition placeholder:text-ink/35 focus:border-brand focus:ring-2 focus:ring-brand/20";

/*
 * The site is a static export (no server), so the enquiry is handed to the
 * visitor's email app — or WhatsApp, when a WhatsApp number is set in admin.
 */
export default function ContactForm({ email, whatsapp }) {
  const [picked, setPicked] = useState([]);

  const build = (form) => {
    const f = new FormData(form);
    const lines = [
      `Name: ${f.get("name")}`,
      f.get("company") && `Company: ${f.get("company")}`,
      f.get("phone") && `Phone: ${f.get("phone")}`,
      f.get("email") && `Email: ${f.get("email")}`,
      picked.length && `Interested in: ${picked.join(", ")}`,
      "",
      String(f.get("message") || ""),
    ].filter((l) => l !== false && l !== null && l !== undefined && l !== 0);
    return { subject: `Website enquiry from ${f.get("name")}`, body: lines.join("\n") };
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const { subject, body } = build(e.currentTarget);
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const onWhatsApp = (e) => {
    const form = e.currentTarget.form;
    if (!form.reportValidity()) return;
    const { body } = build(form);
    const num = whatsapp.replace(/\D/g, "");
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
  };

  const toggle = (label) =>
    setPicked((p) => (p.includes(label) ? p.filter((x) => x !== label) : [...p, label]));

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="block">
        <span className="text-sm font-semibold text-ink">Name *</span>
        <input name="name" required maxLength={80} autoComplete="name" className={`${input} mt-1.5`} />
      </label>
      <label className="block">
        <span className="text-sm font-semibold text-ink">Company</span>
        <input name="company" maxLength={100} autoComplete="organization" className={`${input} mt-1.5`} />
      </label>
      <label className="block">
        <span className="text-sm font-semibold text-ink">Phone</span>
        <input name="phone" type="tel" maxLength={30} autoComplete="tel" className={`${input} mt-1.5`} />
      </label>
      <label className="block">
        <span className="text-sm font-semibold text-ink">Email</span>
        <input name="email" type="email" maxLength={120} autoComplete="email" className={`${input} mt-1.5`} />
      </label>

      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-semibold text-ink">I&rsquo;m interested in</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {INTERESTS.map((it) => {
            const on = picked.includes(it.label);
            return (
              <button
                key={it.label}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(it.label)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ring-1 transition ${
                  on ? "bg-brand text-white ring-brand" : "bg-white text-ink ring-ink/15 hover:ring-ink/40"
                }`}
              >
                <span
                  aria-hidden
                  className={`size-3.5 rounded-full ${it.strands ? "bg-strands" : ""}`}
                  style={it.strands ? undefined : { background: it.color }}
                />
                {it.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="block sm:col-span-2">
        <span className="text-sm font-semibold text-ink">Message *</span>
        <textarea
          name="message"
          required
          rows={5}
          maxLength={2000}
          placeholder="Size, colour, quantity, application…"
          className={`${input} mt-1.5`}
        />
      </label>

      <div className={`flex flex-wrap gap-3 sm:col-span-2 ${BTN_PAIR}`}>
        <button type="submit" className="btn btn-primary px-7 py-3.5">
          Send Enquiry <SendIcon className="size-4" />
        </button>
        {whatsapp && (
          <button type="button" onClick={onWhatsApp} className="btn btn-outline px-6 py-3.5">
            <WhatsAppIcon className="size-5" /> WhatsApp
          </button>
        )}
      </div>
      <p className="text-xs text-ink/50 sm:col-span-2">Opens your email app with the enquiry ready to send.</p>
    </form>
  );
}
