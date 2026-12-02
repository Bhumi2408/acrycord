"use server";

import { promises as fs } from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import sharp from "sharp";
import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import {
  checkPassword,
  createSession,
  destroySession,
  isConfigured,
  requireAdmin,
} from "@/lib/auth";
import { readSiteData, writeSiteData, SITE_TAG } from "@/lib/site-data";

const text = (v, max) => String(v ?? "").trim().slice(0, max);
const newId = () => randomBytes(6).toString("hex");

async function save(data) {
  await writeSiteData(data);
  updateTag(SITE_TAG); // public pages
  refresh(); // the admin view itself
}

/* ------------------------------ session ------------------------------ */

export async function login(_prev, formData) {
  if (!isConfigured()) {
    return { error: "Admin login is not set up. Add ADMIN_PASSWORD and ADMIN_SECRET to the server environment." };
  }
  if (!checkPassword(String(formData.get("password") ?? ""))) {
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return { error: "Incorrect password." };
  }
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

/* ------------------------------ colours ------------------------------ */

export async function addColour(_prev, formData) {
  await requireAdmin();
  const name = text(formData.get("name"), 40);
  const code = text(formData.get("code"), 20).toUpperCase();
  const hex = text(formData.get("hex"), 7).toLowerCase();

  if (!name) return { error: "Enter a colour name." };
  if (!code) return { error: "Enter the colour code." };
  if (!/^#[0-9a-f]{6}$/.test(hex)) return { error: "Pick a valid colour." };

  const data = await readSiteData();
  if (data.colours.some((c) => c.code.toUpperCase() === code)) {
    return { error: `A colour with code ${code} already exists.` };
  }
  data.colours.push({ id: newId(), name, code, hex });
  await save(data);
  return { ok: `${name} added.`, reset: newId() };
}

export async function removeColour(formData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const data = await readSiteData();
  data.colours = data.colours.filter((c) => c.id !== id);
  await save(data);
}

/* ------------------------------ products ----------------------------- */

const IMAGE_TYPES = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };
const MAX_IMAGE = 4 * 1024 * 1024;

function looksLikeImage(buf, type) {
  if (type === "image/jpeg") return buf[0] === 0xff && buf[1] === 0xd8;
  if (type === "image/png") return buf.subarray(0, 4).toString("hex") === "89504e47";
  if (type === "image/webp") return buf.subarray(0, 4).toString() === "RIFF" && buf.subarray(8, 12).toString() === "WEBP";
  return false;
}

export async function addProduct(_prev, formData) {
  await requireAdmin();
  const size = text(formData.get("size"), 20);
  const name = text(formData.get("name"), 60);
  const file = formData.get("image");

  if (!size) return { error: "Enter the product size or title (e.g. 5MM)." };
  if (!name) return { error: "Enter the product name." };
  if (!file || typeof file === "string" || file.size === 0) return { error: "Choose a product image." };
  if (!IMAGE_TYPES[file.type]) return { error: "Image must be JPG, PNG or WebP." };
  if (file.size > MAX_IMAGE) return { error: "Image must be 4 MB or smaller." };

  const buf = Buffer.from(await file.arrayBuffer());
  if (!looksLikeImage(buf, file.type)) return { error: "That file is not a valid image." };

  // Save as an optimised WebP sized for the product card.
  // public/uploads is copied into /out by the static build.
  let webp;
  try {
    webp = await sharp(buf).rotate().resize({ width: 900, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
  } catch {
    return { error: "That file is not a valid image." };
  }
  const fileName = `${newId()}.webp`;
  await fs.mkdir(path.join(process.cwd(), "public", "uploads"), { recursive: true });
  await fs.writeFile(path.join(process.cwd(), "public", "uploads", fileName), webp);

  const data = await readSiteData();
  data.products.push({ id: newId(), size, name, image: `/uploads/${fileName}` });
  await save(data);
  return { ok: `${size} ${name} added.`, reset: newId() };
}

export async function removeProduct(formData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const data = await readSiteData();
  const product = data.products.find((p) => p.id === id);
  data.products = data.products.filter((p) => p.id !== id);
  await save(data);
  // Delete the uploaded image too (built-in images under /images are kept).
  if (product?.image?.startsWith("/uploads/")) {
    await fs.rm(path.join(process.cwd(), "public", "uploads", path.basename(product.image)), { force: true });
  }
}

/* ------------------------------ contact ------------------------------ */

export async function saveContact(_prev, formData) {
  await requireAdmin();
  const email = text(formData.get("email"), 120);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email address." };
  }
  const data = await readSiteData();
  data.contact = {
    phone: text(formData.get("phone"), 40),
    whatsapp: text(formData.get("whatsapp"), 40),
    email,
    address: text(formData.get("address"), 400),
  };
  await save(data);
  return { ok: "Contact details saved." };
}
