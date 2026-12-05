"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import {
  addColour,
  addProduct,
  removeColour,
  removeProduct,
  saveContact,
} from "./actions";

const TABS = [
  { id: "colours", label: "Colours" },
  { id: "products", label: "Products" },
  { id: "contact", label: "Contact details" },
];

export default function AdminPanel({ data }) {
  const [tab, setTab] = useState("colours");
  return (
    <>
      <div role="tablist" aria-label="Sections" className="flex gap-1 rounded-full bg-white p-1 shadow-sm ring-1 ring-black/5 sm:inline-flex">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 rounded-full px-5 py-2 text-sm font-semibold transition sm:flex-none ${
              tab === t.id ? "bg-brand text-white" : "text-ink/70 hover:bg-cream hover:text-ink"
            }`}
          >
            {t.label}
            {t.id === "colours" && <Count n={data.colours.length} active={tab === t.id} />}
            {t.id === "products" && <Count n={data.products.length} active={tab === t.id} />}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === "colours" && <Colours colours={data.colours} />}
        {tab === "products" && <Products products={data.products} />}
        {tab === "contact" && <Contact contact={data.contact} />}
      </div>
    </>
  );
}

function Count({ n, active }) {
  return (
    <span className={`ml-2 rounded-full px-1.5 text-xs ${active ? "bg-white/20" : "bg-ink/10"}`}>{n}</span>
  );
}

/* ------------------------------ shared UI ----------------------------- */

function Card({ title, hint, children }) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-[0_20px_40px_-32px_rgba(0,0,0,0.5)] ring-1 ring-black/5">
      <h2 className="font-serif text-2xl text-ink">{title}</h2>
      {hint && <p className="mt-1 text-sm text-ink/60">{hint}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const inputCls =
  "block w-full rounded-xl border border-ink/15 bg-cream/50 px-4 py-2.5 outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20";

function Message({ state }) {
  if (state?.error)
    return <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>;
  if (state?.ok)
    return <p role="status" className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800">{state.ok}</p>;
  return null;
}

function SubmitButton({ children, pendingText }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn btn-primary px-6 py-2.5 text-sm disabled:opacity-60">
      {pending ? pendingText : children}
    </button>
  );
}

function RemoveButton({ label }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={label}
      className="rounded-full px-3 py-1.5 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50"
    >
      {pending ? "Removing…" : "Remove"}
    </button>
  );
}

function RemoveForm({ action, id, name }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(`Remove ${name}? This can't be undone.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <RemoveButton label={`Remove ${name}`} />
    </form>
  );
}

function Swatch({ hex, className = "" }) {
  return (
    <span
      className={`block shrink-0 rounded-full shadow-[inset_0_-3px_8px_rgba(0,0,0,0.25)] ${className}`}
      style={{
        backgroundColor: hex,
        backgroundImage: "url(/images/rope-swatch.jpg)",
        backgroundSize: "cover",
        backgroundBlendMode: "overlay",
      }}
    />
  );
}

/* ------------------------------- colours ------------------------------ */

function Colours({ colours }) {
  const [state, action] = useActionState(addColour, null);
  const [hex, setHex] = useState("#c4a27a");

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <Card
        title="Colour collection"
        hint="Shown in the Colour Experience section (swatches + 3D chair) in this order."
      >
        {colours.length === 0 ? (
          <p className="text-sm text-ink/60">No colours yet. Add one on the right.</p>
        ) : (
          <ul className="divide-y divide-ink/10">
            {colours.map((c) => (
              <li key={c.id} className="flex items-center gap-4 py-3">
                <Swatch hex={c.hex} className="size-11" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-ink">{c.name}</p>
                  <p className="text-sm text-ink/60">
                    {c.code} · <span className="font-mono uppercase">{c.hex}</span>
                  </p>
                </div>
                <RemoveForm action={removeColour} id={c.id} name={c.name} />
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card title="Add colour">
        <form key={state?.reset} action={action} className="space-y-4">
          <Field label="Name">
            <input name="name" required maxLength={40} placeholder="e.g. Olive" className={inputCls} />
          </Field>
          <Field label="Colour code">
            <input name="code" required maxLength={20} placeholder="e.g. ACOL1016" className={`${inputCls} uppercase placeholder:normal-case`} />
          </Field>
          <Field label="Colour">
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={hex}
                onChange={(e) => setHex(e.target.value)}
                aria-label="Pick colour"
                className="h-11 w-14 cursor-pointer rounded-lg border border-ink/15 bg-white p-1"
              />
              <input
                name="hex"
                value={hex}
                onChange={(e) => setHex(e.target.value)}
                pattern="#[0-9a-fA-F]{6}"
                required
                className={`${inputCls} font-mono uppercase`}
              />
              <Swatch hex={/^#[0-9a-f]{6}$/i.test(hex) ? hex : "#cccccc"} className="size-11" />
            </div>
          </Field>
          <Message state={state} />
          <SubmitButton pendingText="Adding…">Add colour</SubmitButton>
        </form>
      </Card>
    </div>
  );
}

/* ------------------------------- products ----------------------------- */

function Products({ products }) {
  const [state, action] = useActionState(addProduct, null);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <Card title="Product range" hint="Shown as cards in the Our Product Range section.">
        {products.length === 0 ? (
          <p className="text-sm text-ink/60">No products yet. Add one on the right.</p>
        ) : (
          <ul className="divide-y divide-ink/10">
            {products.map((p) => (
              <li key={p.id} className="flex items-center gap-4 py-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" className="h-14 w-20 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-lg leading-tight text-ink">{p.size}</p>
                  <p className="text-sm text-ink/60">{p.name}</p>
                </div>
                <RemoveForm action={removeProduct} id={p.id} name={`${p.size} ${p.name}`} />
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card title="Add product">
        <AddProductForm key={state?.reset} action={action} state={state} />
      </Card>
    </div>
  );
}

// Keyed by the last successful add, so it (and its preview) resets after one.
function AddProductForm({ action, state }) {
  const [preview, setPreview] = useState(null);
  return (
        <form action={action} className="space-y-4">
          <Field label="Size / title">
            <input name="size" required maxLength={20} placeholder="e.g. 5MM" className={inputCls} />
          </Field>
          <Field label="Name">
            <input name="name" required maxLength={60} placeholder="e.g. Acrylic & Polypropylene Rope" className={inputCls} />
          </Field>
          <Field label="Image (JPG, PNG or WebP, up to 4 MB)">
            <input
              type="file"
              name="image"
              required
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => {
                const f = e.target.files?.[0];
                setPreview(f ? URL.createObjectURL(f) : null);
              }}
              className="block w-full text-sm text-ink/70 file:mr-3 file:rounded-full file:border-0 file:bg-brand/10 file:px-4 file:py-2 file:font-semibold file:text-brand hover:file:bg-brand/15"
            />
          </Field>
          {preview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="Preview" className="aspect-[152/88] w-full rounded-xl object-cover" />
          )}
          <Message state={state} />
          <SubmitButton pendingText="Uploading…">Add product</SubmitButton>
        </form>
  );
}

/* ------------------------------- contact ------------------------------ */

function Contact({ contact }) {
  const [state, action] = useActionState(saveContact, null);
  return (
    <Card title="Contact details" hint="Used on the website wherever contact information appears.">
      <form action={action} className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone">
          <input name="phone" type="tel" defaultValue={contact.phone} maxLength={40} className={inputCls} />
        </Field>
        <Field label="WhatsApp">
          <input name="whatsapp" type="tel" defaultValue={contact.whatsapp} maxLength={40} className={inputCls} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Email">
            <input name="email" type="email" defaultValue={contact.email} maxLength={120} className={inputCls} />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Address">
            <textarea name="address" rows={3} defaultValue={contact.address} maxLength={400} className={inputCls} />
          </Field>
        </div>
        <div className="space-y-3 sm:col-span-2">
          <Message state={state} />
          <SubmitButton pendingText="Saving…">Save contact details</SubmitButton>
        </div>
      </form>
    </Card>
  );
}
