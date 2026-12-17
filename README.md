# GrokBotHQ

A static directory of Grok bots people shared publicly on X, served from Cloudflare Workers
static assets (free tier: page requests run no Worker code).

Structure adapted from the open-source GrokBotDev codebase (MIT, see LICENSE).

## Build

```bash
npm ci
npm run build      # validate → Astro → OG card → _redirects → Pagefind → link + limit checks
```

`scripts/check-hq.mjs` fails the build if `dist/` passes 20,000 files or any file passes 25 MiB
(the Workers free-tier asset limits), if a page lacks one `<h1>` or a canonical, or if two
indexable pages share a title.

## Data

- `data/bots-source.json`: the GrokBotHQ v1 bot list.
- `scripts/import-bots.mjs` turns it into `content/templates/*.md`. Only bots with a public X post
  and a working `x.ai/bot/` share link are listed; a creator's repeat shares of the same bot keep
  only the newest. Renamed slugs go to `src/data/slug-map.json`, which feeds `dist/_redirects`.

## Forms

`worker/index.ts` handles only `POST /api/subscribe` and `POST /api/submit` (see
`run_worker_first` in `wrangler.jsonc`). They answer 503 until a D1 database is bound as `DB`;
create the tables with `worker/schema.sql`.

## Analytics

Set `PUBLIC_ANALYTICS_SRC` (and optionally `PUBLIC_ANALYTICS_SITE`) at build time to load a
privacy-friendly analytics script. Nothing loads without it.
