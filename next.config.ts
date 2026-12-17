import type { NextConfig } from "next";

/**
 * Static export.
 *
 * The site used to run as a Next.js server on Cloudflare Workers (OpenNext) with no page cache, so
 * every visit and every crawler hit re-rendered the page from a 6 MB bots.json: about 440 ms of CPU
 * per request in November 2026, which is what pushed the account past the Workers free tier and onto
 * a bill. Nothing on the site needs a server: every page is built from content/*.json at build time.
 * `next build` now writes plain HTML to out/, and Cloudflare serves those files from its asset store
 * without running any Worker code. Static asset requests are free and unmetered.
 */
const nextConfig: NextConfig = {
  output: "export",
  // the workspace sits inside a parent git repo; pin the root so Turbopack
  // stops warning about an external yarn.lock on every build
  turbopack: {
    root: __dirname,
  },
  images: { unoptimized: true },
};

export default nextConfig;
