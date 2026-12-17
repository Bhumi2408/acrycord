import "server-only";

import { promises as fs } from "node:fs";
import { randomBytes } from "node:crypto";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import * as mongo from "./mongo-store";

/*
 * All editable content (colours, products, wicker weaves, contact details) and
 * admin photo uploads.
 *
 * Content:
 *  - MONGODB_URI set: one document in MongoDB. When the database is empty it is
 *    filled once from data/site.json; after that it is never overwritten.
 *  - otherwise: data/site.json on disk.
 *
 * Photos (served at /uploads/<name>.webp by src/app/uploads/[name]/route.js):
 *  - UPLOAD_DIR set: files in that folder (keep it outside the project folder
 *    on the server, so deploys never touch it);
 *  - otherwise, with MONGODB_URI: in MongoDB;
 *  - otherwise: public/uploads.
 *
 * Public pages read through getSiteData() (cached); every admin save calls
 * updateTag(SITE_TAG), so the change shows on the site straight away.
 */
export const SITE_TAG = "site-data";

const DATA_FILE = path.join(process.cwd(), "data", "site.json");
const UPLOADS = "/uploads/";
const UPLOAD_NAME = /^[\w-]+\.webp$/;

function normalise(data) {
  const list = (v) => (Array.isArray(v) ? v : []);
  return {
    colours: list(data?.colours),
    products: list(data?.products),
    weaves: list(data?.weaves),
    contact: {
      phone: String(data?.contact?.phone ?? ""),
      whatsapp: String(data?.contact?.whatsapp ?? ""),
      email: String(data?.contact?.email ?? ""),
      address: String(data?.contact?.address ?? ""),
    },
  };
}

async function readLocal() {
  try {
    return normalise(JSON.parse(await fs.readFile(DATA_FILE, "utf8")));
  } catch (err) {
    if (err.code === "ENOENT") return normalise({});
    throw err;
  }
}

/** Latest data, uncached — for the admin panel and its checks. */
export async function readSiteData() {
  return mongo.enabled() ? normalise((await mongo.readContent(readLocal)).data) : readLocal();
}

/** Cached read — for public pages. */
export async function getSiteData() {
  "use cache";
  cacheTag(SITE_TAG);
  cacheLife("max");
  return readSiteData();
}

/* ------------------------------ photos ------------------------------- */

/** A folder of photo files. */
function folderStore(dir) {
  const file = (name) => path.join(/*turbopackIgnore: true*/ dir, path.basename(name));
  return {
    async read(name) {
      try {
        return await fs.readFile(file(name));
      } catch {
        return null;
      }
    },
    async put(files) {
      if (!files.size) return;
      await fs.mkdir(dir, { recursive: true });
      for (const [name, buffer] of files) {
        // write then rename, so a half-written photo is never served
        const tmp = `${file(name)}.${randomBytes(4).toString("hex")}.tmp`;
        await fs.writeFile(tmp, buffer);
        await fs.rename(tmp, file(name));
      }
    },
    async remove(names) {
      for (const name of names) {
        try {
          await fs.rm(file(name), { force: true });
        } catch (err) {
          // e.g. still open in the dev server on Windows — harmless to leave
          console.warn("Could not delete old upload", name, err.code);
        }
      }
    },
  };
}

const mongoStore = {
  read: (name) => mongo.readUpload(name),
  put: (files) => mongo.putUploads(files),
  remove: (names) => mongo.deleteUploads(names),
};

function photos() {
  const dir = process.env.UPLOAD_DIR?.trim();
  if (dir) return folderStore(path.resolve(/*turbopackIgnore: true*/ dir));
  if (mongo.enabled()) return mongoStore;
  return folderStore(path.join(process.cwd(), "public", "uploads"));
}

/** "/uploads/x.webp" → "x.webp"; null for anything that isn't an admin upload. */
function uploadName(url) {
  if (typeof url !== "string" || !url.startsWith(UPLOADS)) return null;
  const name = url.slice(UPLOADS.length);
  return UPLOAD_NAME.test(name) ? name : null;
}

/** Bytes of an admin upload, or null. */
export async function readUpload(name) {
  return UPLOAD_NAME.test(name) ? photos().read(name) : null;
}

/** Photos to add / delete, collected while a change runs and saved together with it. */
function stagedFiles() {
  const put = new Map();
  const remove = new Set();
  return {
    put,
    /** Old photos to delete once the change is saved (never one that was just added). */
    removed: () => new Set([...remove].filter((n) => !put.has(n))),
    api: {
      /** Save `buffer` as the upload at `url` ("/uploads/….webp"). */
      add(url, buffer) {
        const name = uploadName(url);
        if (name) put.set(name, buffer);
      },
      /** Delete the upload at `url`; built-in images (/images/…) are never touched. */
      drop(url) {
        const name = uploadName(url);
        if (name) remove.add(name);
      },
    },
  };
}

/* ------------------------------ writing ------------------------------ */

async function updateLocal(change) {
  const data = await readLocal();
  const files = stagedFiles();
  const result = await change(data, files.api);
  if (result?.error) return result;

  const store = photos();
  await store.put(files.put); // photos first, so saved data never points at a missing one
  const tmp = `${DATA_FILE}.${randomBytes(6).toString("hex")}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2) + "\n", "utf8");
  await fs.rename(tmp, DATA_FILE);
  await store.remove(files.removed());
  return result;
}

async function updateInMongo(change) {
  const store = photos();
  for (let attempt = 1; ; attempt++) {
    const { data: raw, version } = await mongo.readContent(readLocal);
    const data = normalise(raw);
    const files = stagedFiles();
    const result = await change(data, files.api);
    if (result?.error) return result;

    await store.put(files.put); // photos first, so saved data never points at a missing one
    if (await mongo.writeContent(data, version)) {
      await store.remove(files.removed());
      return result;
    }
    // someone else saved at the same moment: redo the change on top of theirs
    await store.remove(new Set(files.put.keys()));
    if (attempt >= 5) throw new Error("Content kept changing while saving");
  }
}

let queue = Promise.resolve();

/**
 * Read → change → save as one step, one change at a time, so two saves at the
 * same moment can't overwrite each other's edits.
 *
 * `change(data, files)` edits `data` in place and returns a result; returning
 * { error } saves nothing. `files.add(url, buffer)` / `files.drop(url)` add or
 * delete admin uploads in the same save.
 */
export function updateSiteData(change) {
  const run = () => {
    if (mongo.enabled()) return updateInMongo(change);
    if (process.env.VERCEL || process.env.NETLIFY) {
      throw new Error("Saving is not set up on this host: add MONGODB_URI to its environment variables.");
    }
    return updateLocal(change);
  };
  const p = queue.then(run, run);
  queue = p.catch(() => {});
  return p;
}
