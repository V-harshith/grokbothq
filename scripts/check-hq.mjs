#!/usr/bin/env node
// Post-build checks for GrokBotHQ: Cloudflare free-tier limits, one <h1> and a canonical per
// page, unique titles, and no leftovers from the site this was built from.
import { readdirSync, statSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const files = [];
(function walk(dir) { for (const e of readdirSync(dir, { withFileTypes: true })) { const p = join(dir, e.name); e.isDirectory() ? walk(p) : files.push(p); } })('dist');
const errors = [];
if (files.length > 20000) errors.push(`dist has ${files.length} files; the free tier allows 20,000`);
for (const f of files) if (statSync(f).size > 25 * 1024 * 1024) errors.push(`${f} is over 25 MiB`);
const titles = new Map();
let pages = 0;
for (const f of files.filter((x) => x.endsWith('.html'))) {
  const html = readFileSync(f, 'utf8');
  pages++;
  if (/grokbot\.dev/i.test(html)) errors.push(`${f} still mentions grokbot.dev`);
  if (f.includes('pagefind')) continue;
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${f} has ${h1} <h1> tags`);
  if (!/<link rel="canonical"/.test(html)) errors.push(`${f} has no canonical`);
  const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1] ?? '';
  const t = html.match(/<title>([^<]*)<\/title>/)?.[1];
  if (t && !robots.includes('noindex')) { if (titles.has(t)) errors.push(`duplicate title "${t}" on ${f} and ${titles.get(t)}`); else titles.set(t, f); }
}
for (const f of files.filter((x) => /\.(txt|xml|json)$/.test(x))) if (/grokbot\.dev/.test(readFileSync(f, 'utf8'))) errors.push(`${f} still mentions grokbot.dev`);
console.log(`check-hq: ${files.length} files, ${pages} html pages`);
if (errors.length) { console.error(errors.slice(0, 40).join('\n')); console.error(`check-hq: ${errors.length} problem(s)`); process.exit(1); }
console.log('check-hq: OK');
