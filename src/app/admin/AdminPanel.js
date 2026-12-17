"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import {
  moveItem,
  removeColour,
  removeProduct,
  removeWeave,
  saveColour,
  saveContact,
  saveProduct,
  saveWeave,
} from "./actions";

const TABS = [
  { id: "colours", label: "Colours" },
  { id: "products", label: "Products" },
  { id: "weaves", label: "Synthetic Wicker" },
  { id: "contact", label: "Contact details" },
];

export default function AdminPanel({ data }) {
  const [tab, setTab] = useState("colours");
  return (
    <>
      <div
        role="tablist"
        aria-label="Sections"
        className="flex flex-wrap gap-1 rounded-3xl bg-white p-1 shadow-sm ring-1 ring-black/5 sm:inline-flex sm:rounded-full"
      >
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
            {t.id !== "contact" && <Count n={data[t.id].length} active={tab === t.id} />}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === "colours" && <Colours colours={data.colours} />}
        {tab === "products" && <Products products={data.products} />}
        {tab === "weaves" && <Weaves weaves={data.weaves} />}
        {tab === "contact" && <Contact contact={data.contact} />}
      </div>
    </>
  );
}

function Count({ n, active }) {
  return <span className={`ml-2 rounded-full px-1.5 text-xs ${active ? "bg-white/20" : "bg-ink/10"}`}>{n}</span>;
}

/* ------------------------------ shared UI ----------------------------- */

function Card({ title, hint, action, children }) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-[0_20px_40px_-32px_rgba(0,0,0,0.5)] ring-1 ring-black/5">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-serif text-2xl text-ink">{title}</h2>
        {action}
      </div>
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

const fileCls =
  "block w-full text-sm text-ink/70 file:mr-3 file:rounded-full file:border-0 file:bg-brand/10 file:px-4 file:py-2 file:font-semibold file:text-brand hover:file:bg-brand/15";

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

function ColourInput({ hex, setHex, swatch = true }) {
  return (
    <div className="flex items-center gap-3">
      <input
        type="color"
        value={/^#[0-9a-f]{6}$/i.test(hex) ? hex : "#cccccc"}
        onChange={(e) => setHex(e.target.value)}
        aria-label="Pick colour"
        className="h-11 w-14 shrink-0 cursor-pointer rounded-lg border border-ink/15 bg-white p-1"
      />
      <input
        name="hex"
        value={hex}
        onChange={(e) => setHex(e.target.value)}
        pattern="#[0-9a-fA-F]{6}"
        required
        className={`${inputCls} font-mono uppercase`}
      />
      {swatch && <Swatch hex={/^#[0-9a-f]{6}$/i.test(hex) ? hex : "#cccccc"} className="size-11" />}
    </div>
  );
}

function PendingIcon({ children, label }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={label}
      title={label}
      className="grid size-8 place-items-center rounded-full text-ink/60 transition hover:bg-cream hover:text-ink disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function MoveButtons({ list, id, index, count }) {
  return (
    <div className="flex flex-col">
      {[
        ["up", "M6 15l6-6 6 6", index === 0],
        ["down", "M6 9l6 6 6-6", index === count - 1],
      ].map(([dir, d, off]) => (
        <form key={dir} action={moveItem}>
          <input type="hidden" name="list" value={list} />
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="dir" value={dir} />
          {off ? (
            <span aria-hidden className="block size-8" />
          ) : (
            <PendingIcon label={`Move ${dir}`}>
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d={d} />
              </svg>
            </PendingIcon>
          )}
        </form>
      ))}
    </div>
  );
}

function RemoveButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full px-3 py-1.5 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50"
    >
      {pending ? "Removing…" : "Remove"}
    </button>
  );
}

/** One row of a managed list: reorder, edit and remove controls around its content. */
function Row({ list, item, index, count, editing, onEdit, removeAction, name, children }) {
  return (
    <li
      className={`flex items-center gap-3 rounded-2xl px-2 py-3 transition ${
        editing ? "bg-brand/[0.07] ring-1 ring-brand/30" : ""
      }`}
    >
      <MoveButtons list={list} id={item.id} index={index} count={count} />
      <div className="flex min-w-0 flex-1 items-center gap-4">{children}</div>
      <div className="flex shrink-0 flex-wrap items-center justify-end gap-1">
        <button
          type="button"
          onClick={onEdit}
          className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
            editing ? "bg-brand text-white" : "text-brand hover:bg-brand/10"
          }`}
        >
          {editing ? "Editing" : "Edit"}
        </button>
        <form
          action={removeAction}
          onSubmit={(e) => {
            if (!window.confirm(`Remove ${name}? This can't be undone.`)) e.preventDefault();
          }}
        >
          <input type="hidden" name="id" value={item.id} />
          <RemoveButton />
        </form>
      </div>
    </li>
  );
}

/**
 * Shared add/edit wiring for a list: which item is being edited, the save
 * action's state, and leaving edit mode after a successful update.
 */
function useEditor(items, saveAction, formId) {
  const [editingId, setEditingId] = useState(null);
  const [state, action] = useActionState(saveAction, null);
  const [handled, setHandled] = useState(null);

  // An update just succeeded: go back to "add" mode (adjusting state during render).
  if (state?.done && state.reset !== handled) {
    setHandled(state.reset);
    setEditingId(null);
  }

  const editing = items.find((x) => x.id === editingId) ?? null;
  const startEdit = (id) => {
    setEditingId(id);
    requestAnimationFrame(() =>
      document.getElementById(formId)?.scrollIntoView({ behavior: "smooth", block: "nearest" })
    );
  };
  const formKey = `${editing?.id ?? "new"}:${state?.reset ?? ""}`;
  return { editing, startEdit, cancel: () => setEditingId(null), state, action, formKey };
}

function CancelEdit({ onClick }) {
  return (
    <button type="button" onClick={onClick} className="rounded-full px-3 py-1.5 text-sm font-semibold text-ink/60 hover:bg-cream hover:text-ink">
      Cancel
    </button>
  );
}

/* ------------------------------- colours ------------------------------ */

function Colours({ colours }) {
  const ed = useEditor(colours, saveColour, "colour-form");

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
      <Card title="Colour collection" hint="Shown in the Colour Experience section and on the Colour Collection page, in this order.">
        {colours.length === 0 ? (
          <p className="text-sm text-ink/60">No colours yet. Add one on the right.</p>
        ) : (
          <ul className="space-y-1">
            {colours.map((c, i) => (
              <Row
                key={c.id}
                list="colours"
                item={c}
                index={i}
                count={colours.length}
                editing={ed.editing?.id === c.id}
                onEdit={() => ed.startEdit(c.id)}
                removeAction={removeColour}
                name={c.name}
              >
                <Swatch hex={c.hex} className="size-11" />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink">{c.name}</p>
                  <p className="text-sm text-ink/60">
                    {c.code} · <span className="font-mono uppercase">{c.hex}</span>
                  </p>
                </div>
              </Row>
            ))}
          </ul>
        )}
      </Card>

      <div id="colour-form" className="scroll-mt-24">
        <Card
          title={ed.editing ? `Edit ${ed.editing.name}` : "Add colour"}
          action={ed.editing && <CancelEdit onClick={ed.cancel} />}
        >
          <ColourForm key={ed.formKey} item={ed.editing} action={ed.action} state={ed.state} />
        </Card>
      </div>
    </div>
  );
}

function ColourForm({ item, action, state }) {
  const [hex, setHex] = useState(item?.hex ?? "#c4a27a");
  return (
    <form action={action} className="space-y-4">
      {item && <input type="hidden" name="id" value={item.id} />}
      <Field label="Name">
        <input name="name" required maxLength={40} defaultValue={item?.name} placeholder="e.g. Olive" className={inputCls} />
      </Field>
      <Field label="Colour code">
        <input
          name="code"
          required
          maxLength={20}
          defaultValue={item?.code}
          placeholder="e.g. ACOL1016"
          className={`${inputCls} uppercase placeholder:normal-case`}
        />
      </Field>
      <Field label="Colour">
        <ColourInput hex={hex} setHex={setHex} />
      </Field>
      <Message state={state} />
      <SubmitButton pendingText="Saving…">{item ? "Save changes" : "Add colour"}</SubmitButton>
    </form>
  );
}

/* ------------------------------- products ----------------------------- */

function Products({ products }) {
  const ed = useEditor(products, saveProduct, "product-form");

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
      <Card title="Product range" hint="Acrylic & polypropylene rope cards in Our Product Range and on the Products page.">
        {products.length === 0 ? (
          <p className="text-sm text-ink/60">No products yet. Add one on the right.</p>
        ) : (
          <ul className="space-y-1">
            {products.map((p, i) => (
              <Row
                key={p.id}
                list="products"
                item={p}
                index={i}
                count={products.length}
                editing={ed.editing?.id === p.id}
                onEdit={() => ed.startEdit(p.id)}
                removeAction={removeProduct}
                name={`${p.size} ${p.name}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" className="h-14 w-20 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0">
                  <p className="font-serif text-lg leading-tight text-ink">{p.size}</p>
                  <p className="truncate text-sm text-ink/60">{p.name}</p>
                </div>
              </Row>
            ))}
          </ul>
        )}
      </Card>

      <div id="product-form" className="scroll-mt-24">
        <Card
          title={ed.editing ? `Edit ${ed.editing.size}` : "Add product"}
          action={ed.editing && <CancelEdit onClick={ed.cancel} />}
        >
          <ProductForm key={ed.formKey} item={ed.editing} action={ed.action} state={ed.state} />
        </Card>
      </div>
    </div>
  );
}

function ImagePicker({ current, required, aspect = "aspect-[152/88]", label }) {
  const [preview, setPreview] = useState(null);
  const shown = preview ?? current;
  return (
    <>
      <Field label={label}>
        <input
          type="file"
          name="image"
          required={required}
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => {
            const f = e.target.files?.[0];
            setPreview(f ? URL.createObjectURL(f) : null);
          }}
          className={fileCls}
        />
      </Field>
      {shown && (
        <div className="space-y-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shown} alt="Preview" className={`${aspect} w-full rounded-xl object-cover`} />
          {current && !preview && <p className="text-xs text-ink/50">Current image — choose a file to replace it.</p>}
        </div>
      )}
    </>
  );
}

function ProductForm({ item, action, state }) {
  return (
    <form action={action} className="space-y-4">
      {item && <input type="hidden" name="id" value={item.id} />}
      <Field label="Size / title">
        <input name="size" required maxLength={20} defaultValue={item?.size} placeholder="e.g. 5MM" className={inputCls} />
      </Field>
      <Field label="Name">
        <input
          name="name"
          required
          maxLength={60}
          defaultValue={item?.name}
          placeholder="e.g. Acrylic & Polypropylene Rope"
          className={inputCls}
        />
      </Field>
      <Field label="Material">
        <input
          name="material"
          maxLength={80}
          defaultValue={item ? item.material : "100% Solution Dyed Acrylic & Polypropylene"}
          className={inputCls}
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Yarn">
          <input name="yarn" maxLength={60} defaultValue={item ? item.yarn : "European"} className={inputCls} />
        </Field>
        <Field label="Colours">
          <input name="colours" maxLength={60} defaultValue={item?.colours} placeholder="Auto" className={inputCls} />
        </Field>
      </div>
      <p className="-mt-2 text-xs text-ink/50">
        Shown on the Products page. Leave Colours empty to show the number of colours automatically.
      </p>
      <ImagePicker
        current={item?.image}
        required={!item}
        label={item ? "Replace image (optional)" : "Image (JPG, PNG or WebP, up to 4 MB)"}
      />
      <Message state={state} />
      <SubmitButton pendingText="Saving…">{item ? "Save changes" : "Add product"}</SubmitButton>
    </form>
  );
}

/* ---------------------------- wicker weaves -------------------------- */

function Weaves({ weaves }) {
  const ed = useEditor(weaves, saveWeave, "weave-form");

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_24rem]">
      <Card
        title="Synthetic Wicker Collection"
        hint="Weaves shown in the wicker explorer (Home & About), the Products catalogue and the Colour Collection page, in this order."
      >
        {weaves.length === 0 ? (
          <p className="text-sm text-ink/60">No weaves yet. Add one on the right.</p>
        ) : (
          <ul className="space-y-1">
            {weaves.map((w, i) => (
              <Row
                key={w.id}
                list="weaves"
                item={w}
                index={i}
                count={weaves.length}
                editing={ed.editing?.id === w.id}
                onEdit={() => ed.startEdit(w.id)}
                removeAction={removeWeave}
                name={`${w.code} ${w.name}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.image} alt="" className="h-12 w-24 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0">
                  <p className="flex items-center gap-2">
                    <span className="rounded-full bg-ink px-2 py-0.5 text-[11px] font-bold tracking-wider text-white">{w.code}</span>
                    <span aria-hidden className="size-3 rounded-full ring-1 ring-black/10" style={{ background: w.hex }} />
                  </p>
                  <p className="mt-1 truncate font-semibold text-ink">{w.name}</p>
                </div>
              </Row>
            ))}
          </ul>
        )}
      </Card>

      <div id="weave-form" className="scroll-mt-24">
        <Card
          title={ed.editing ? `Edit ${ed.editing.code}` : "Add weave"}
          action={ed.editing && <CancelEdit onClick={ed.cancel} />}
        >
          <WeaveForm key={ed.formKey} item={ed.editing} action={ed.action} state={ed.state} />
        </Card>
      </div>
    </div>
  );
}

function WeaveForm({ item, action, state }) {
  const [hex, setHex] = useState(item?.hex ?? "#8a6a4a");
  return (
    <form action={action} className="space-y-4">
      {item && <input type="hidden" name="id" value={item.id} />}
      <div className="grid grid-cols-[7rem_1fr] gap-3">
        <Field label="Code">
          <input
            name="code"
            required
            maxLength={20}
            defaultValue={item?.code}
            placeholder="RW-06"
            className={`${inputCls} uppercase placeholder:normal-case`}
          />
        </Field>
        <Field label="Name">
          <input name="name" required maxLength={60} defaultValue={item?.name} placeholder="e.g. Charcoal Grey" className={inputCls} />
        </Field>
      </div>
      <Field label="Dot colour">
        <ColourInput hex={hex} setHex={setHex} swatch={false} />
      </Field>
      <Field label="Short description">
        <input
          name="summary"
          maxLength={160}
          defaultValue={item?.summary}
          placeholder="e.g. Golden honey, smooth ribbed flat weave"
          className={inputCls}
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Finish">
          <input name="finish" maxLength={60} defaultValue={item?.finish} placeholder="Two-tone glossy" className={inputCls} />
        </Field>
        <Field label="Texture">
          <input name="texture" maxLength={60} defaultValue={item?.texture} placeholder="Half-round smooth" className={inputCls} />
        </Field>
      </div>
      <div className="grid grid-cols-[1fr_8rem] gap-3">
        <Field label="Pattern">
          <input name="pattern" maxLength={60} defaultValue={item?.pattern} placeholder="Flat weave / uniform" className={inputCls} />
        </Field>
        <Field label="Width">
          <input name="width" maxLength={40} defaultValue={item ? item.width : "8mm flat"} className={inputCls} />
        </Field>
      </div>
      <Field label="Tag line">
        <input
          name="tags"
          maxLength={80}
          defaultValue={item ? item.tags : "UV · Waterproof · HDPE"}
          placeholder="UV · Waterproof · HDPE"
          className={inputCls}
        />
      </Field>
      <ImagePicker
        current={item?.image}
        required={!item}
        aspect="aspect-[3/1]"
        label={item ? "Replace sample photo (optional)" : "Sample photo (JPG, PNG or WebP, up to 4 MB)"}
      />
      <Message state={state} />
      <SubmitButton pendingText="Saving…">{item ? "Save changes" : "Add weave"}</SubmitButton>
    </form>
  );
}

/* ------------------------------- contact ------------------------------ */

function Contact({ contact }) {
  const [state, action] = useActionState(saveContact, null);
  return (
    <Card title="Contact details" hint="Used in the footer, the Contact page and the Products page.">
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
