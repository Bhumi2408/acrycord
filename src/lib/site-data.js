import "server-only";

import { promises as fs } from "node:fs";
import { randomBytes } from "node:crypto";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";

/*
 * All editable content (colours, products, contact details) lives in
 * data/site.json. The admin panel writes it; the site reads it through
 * getSiteData(), which is cached and invalidated with updateTag(SITE_TAG).
 */
export const SITE_TAG = "site-data";

const DATA_FILE = path.join(process.cwd(), "data", "site.json");
export const UPLOAD_DIR = path.join(process.cwd(), "uploads");

const EMPTY = {
  colours: [],
  products: [],
  contact: { phone: "", whatsapp: "", email: "", address: "" },
};

/** Uncached read — for the admin panel and for writes. */
export async function readSiteData() {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const data = JSON.parse(raw);
    const list = (v) => (Array.isArray(v) ? v : []);
    return {
      colours: list(data.colours),
      products: list(data.products),
      contact: {
        phone: String(data.contact?.phone ?? ""),
        whatsapp: String(data.contact?.whatsapp ?? ""),
        email: String(data.contact?.email ?? ""),
        address: String(data.contact?.address ?? ""),
      },
    };
  } catch (err) {
    if (err.code === "ENOENT") return structuredClone(EMPTY);
    throw err;
  }
}

/** Cached read — for public pages. */
export async function getSiteData() {
  "use cache";
  cacheTag(SITE_TAG);
  cacheLife("max");
  return readSiteData();
}

let writing = Promise.resolve();

/** Atomic, serialised write so concurrent saves can't corrupt the file. */
export function writeSiteData(data) {
  const run = async () => {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    const tmp = `${DATA_FILE}.${randomBytes(6).toString("hex")}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(data, null, 2) + "\n", "utf8");
    await fs.rename(tmp, DATA_FILE);
  };
  writing = writing.then(run, run);
  return writing;
}
