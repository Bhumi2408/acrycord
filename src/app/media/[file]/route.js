import { promises as fs } from "node:fs";
import path from "node:path";

// Serves images uploaded from the admin panel (they live outside /public,
// which Next only serves for files present at build time).
const TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

export async function GET(_req, { params }) {
  const { file } = await params;
  const name = path.basename(file);
  const type = TYPES[path.extname(name).toLowerCase()];
  if (!type || name !== file) return new Response("Not found", { status: 404 });
  try {
    const body = await fs.readFile(path.join(process.cwd(), "uploads", name));
    return new Response(body, {
      headers: {
        "Content-Type": type,
        // file names are random and never reused
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
