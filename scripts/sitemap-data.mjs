// Sitemap data for GrokBotHQ, read straight from content/templates: a real lastmod per bot page
// and hub, and the set of pages that must stay out of the sitemap (noindex).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';

const slugify = (v) => v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export function sitemapData() {
  const dir = 'content/templates';
  const bots = readdirSync(dir).filter((f) => f.endsWith('.md')).map((name) => {
    const raw = readFileSync(join(dir, name), 'utf8');
    return parseYaml(raw.slice(3, raw.indexOf('\n---', 3))) ?? {};
  });
  const lastmod = new Map();
  const noindex = new Set(['/search/', '/subscribed/']);
  const max = (a, b) => (!a || String(b) > String(a) ? String(b) : a);
  const tags = new Map(), tools = new Map();
  let newest = '';
  for (const b of bots) {
    const u = String(b.updated_at ?? b.added_at);
    lastmod.set(`/marketplace/${b.slug}/`, u);
    newest = max(newest, u);
    for (const t of b.tags ?? []) tags.set(t, max(tags.get(t), u));
    for (const t of b.integrations ?? []) {
      const k = slugify(t);
      const cur = tools.get(k) ?? { n: 0, u: '' };
      tools.set(k, { n: cur.n + 1, u: max(cur.u, u) });
    }
  }
  for (const [t, u] of tags) lastmod.set(`/categories/${t}/`, u);
  for (const [k, v] of tools) {
    lastmod.set(`/integrations/${k}/`, v.u);
    if (v.n < 8) noindex.add(`/integrations/${k}/`);
  }
  for (const p of ['/', '/marketplace/', '/use-cases/', '/categories/', '/integrations/']) lastmod.set(p, newest);
  return { lastmod, noindex, hubUrls: new Set() };
}
