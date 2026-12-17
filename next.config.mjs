/*
 * Runs as a normal Next.js server app (next start on the VPS, behind nginx),
 * so the admin panel at /admin works on the live site. See DEPLOY.md.
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  // all site images are already optimised WebP files
  images: { unoptimized: true },
  cacheComponents: true,
  partialPrefetching: true,
  // public pages read data/site.json from disk; make sure it ships with the server code
  outputFileTracingIncludes: { "/**": ["./data/site.json"] },
  experimental: {
    agentFeedback: true,
    // admin image uploads (4 MB max + form overhead)
    serverActions: { bodySizeLimit: "5mb" },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
