import "server-only";

import { MongoClient } from "mongodb";

/*
 * MongoDB storage for the live site: the editable content is one document in
 * the "content" collection, admin photos are documents in "uploads".
 *
 * Turned on by MONGODB_URI (optional MONGODB_DB, default "acrycord").
 */

export const enabled = () => Boolean(process.env.MONGODB_URI?.trim());

const CONTENT_ID = "site";

// one client per server process (kept on globalThis so dev reloads don't open new ones)
const g = globalThis;
function database() {
  g.__acryMongo ??= new MongoClient(process.env.MONGODB_URI.trim(), { maxPoolSize: 5 }).connect();
  return g.__acryMongo.then((client) => client.db(process.env.MONGODB_DB?.trim() || "acrycord"));
}

const content = async () => (await database()).collection("content");
const uploads = async () => (await database()).collection("uploads");

/**
 * The content document, created from `seed()` (the data/site.json in the
 * repository) the first time. Returns { data, version }.
 */
export async function readContent(seed) {
  const col = await content();
  let doc = await col.findOne({ _id: CONTENT_ID });
  if (!doc) {
    try {
      await col.insertOne({ _id: CONTENT_ID, data: await seed(), version: 1, updatedAt: new Date() });
    } catch (err) {
      if (err.code !== 11000) throw err; // another request created it first — fine
    }
    doc = await col.findOne({ _id: CONTENT_ID });
  }
  return { data: doc.data, version: doc.version };
}

/** Saves `data` if nobody saved since `version` was read; false otherwise. */
export async function writeContent(data, version) {
  const col = await content();
  const res = await col.updateOne(
    { _id: CONTENT_ID, version },
    { $set: { data, version: version + 1, updatedAt: new Date() } },
  );
  return res.matchedCount === 1;
}

export async function putUploads(files) {
  if (!files.size) return;
  const col = await uploads();
  await Promise.all(
    [...files].map(([name, buffer]) =>
      col.replaceOne(
        { _id: name },
        { data: buffer, type: "image/webp", size: buffer.length, createdAt: new Date() },
        { upsert: true },
      ),
    ),
  );
}

export async function deleteUploads(names) {
  if (!names.size) return;
  await (await uploads()).deleteMany({ _id: { $in: [...names] } });
}

export async function readUpload(name) {
  const doc = await (await uploads()).findOne({ _id: name });
  return doc ? Buffer.from(doc.data.buffer) : null;
}
