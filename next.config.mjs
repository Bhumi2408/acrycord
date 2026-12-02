import { PHASE_PRODUCTION_BUILD } from "next/constants.js";

/*
 * `npm run build` produces a static site in /out for normal (cPanel) hosting.
 * The admin panel needs a server, so it only exists under `npm run dev`:
 * its route files end in .dev.js and are left out of the export build.
 */
export default function config(phase) {
  const exporting = phase === PHASE_PRODUCTION_BUILD;

  /** @type {import('next').NextConfig} */
  return {
    ...(exporting && { output: "export" }),
    trailingSlash: true,
    images: { unoptimized: true },
    pageExtensions: exporting ? ["js", "jsx"] : ["dev.js", "js", "jsx"],
    experimental: {
      agentFeedback: true,
      // static export can't use Cache Components (PPR); keep "use cache" working
      ...(exporting && { useCache: true }),
      // admin product image uploads (4 MB max + form overhead)
      serverActions: { bodySizeLimit: "5mb" },
    },
    ...(!exporting && { cacheComponents: true, partialPrefetching: true }),
    turbopack: {
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
      },
    },
  };
}
