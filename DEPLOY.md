# Deploying GrokBot HQ

The site is a static export. `npm run build` runs `next build` (which writes every page to `out/`)
and then `scripts/postbuild-static.mjs`, which deletes the React Server Component `.txt` payloads
(links are plain `<a>` tags, so nothing fetches them) and fails the build if `out/` holds more than
20,000 files or any file over 25 MiB (Cloudflare's static-asset limits).

Cloudflare serves `out/` as static assets through an assets-only Worker (`wrangler.jsonc` has no
`main`), so no code runs per request. Static asset requests are free and do not count against the
Workers request or CPU quota.

## Why it changed (Dec 2026)

In Nov 2026 the site ran on OpenNext (`@opennextjs/cloudflare`) with no incremental cache, so every
page was server-rendered on every request: about 440 ms of CPU per request, 112,840 CPU-seconds for
257k requests in November, mostly crawlers. That pushed the account past the 30M CPU-ms included in
Workers Paid.

## Commands

```bash
npm ci
npm run build        # next build + postbuild check -> out/
npm run preview      # npx wrangler dev, serves out/ at http://localhost:8787
node scripts/route-sweep.mjs http://localhost:8787
npm run deploy       # build + npx wrangler deploy (needs CLOUDFLARE_API_TOKEN)
```

## Routes

- `grokbothq.xyz` is attached as a custom domain in `wrangler.jsonc`.
- `www.grokbothq.xyz/*` is still handled by the separate `www-redirect` Worker. A free Cloudflare
  Redirect Rule (www -> apex, 301) would do the same with no Worker at all.

## Rules that keep it free

- No `revalidate`, `searchParams`, `cookies()`, `headers()`, `force-dynamic`, API routes or
  middleware. Route handlers must be `dynamic = "force-static"`.
- Pagination is path based: `/bots/p/2`, `/new/p/2`.
- Use `@/components/link` (plain anchor), not `next/link`.
- Content changes go live only on a rebuild and redeploy.

## Cleanup once dependencies can be reinstalled

`@opennextjs/cloudflare`, `@vercel/analytics` and `@vercel/speed-insights` are no longer imported.
Remove them with `npm uninstall` so the lockfile updates with them.
