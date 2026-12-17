import { readUpload } from "@/lib/site-data";

/*
 * GET /uploads/<name>.webp — photos added in the admin panel. On the live site
 * they are stored in MongoDB, so they're available the moment they're saved.
 * (Locally, files in public/uploads are served directly before this runs.)
 */
export async function GET(_request, { params }) {
  const { name } = await params;
  const bytes = await readUpload(name);
  if (!bytes) return new Response("Not found", { status: 404 });
  return new Response(bytes, {
    headers: {
      "Content-Type": "image/webp",
      // names are random and never reused, so a photo at a URL never changes
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
