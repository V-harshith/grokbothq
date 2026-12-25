#!/usr/bin/env node
// dist/_redirects for Cloudflare: the old GrokBotHQ (v1) URLs point at their new homes.
// Workers static assets allow 2,000 static and 100 dynamic rules.
import { readFileSync, writeFileSync } from 'node:fs';

const slugMap = JSON.parse(readFileSync('src/data/slug-map.json', 'utf8'));
const CAT = { engineering: 'engineering', productivity: 'productivity', assistants: 'automation', life: 'life-hacks', money: 'finance', creative: 'content', research: 'research', sales: 'sales' };
const s = [];
for (const [from, to] of Object.entries(slugMap)) s.push(`/bots/${from} /marketplace/${to}/ 301`);
for (const [from, to] of Object.entries(CAT)) s.push(`/bots/category/${from} /categories/${to}/ 301`);
s.push(
  '/bots /marketplace/ 301', '/new /marketplace/ 301', '/featured /marketplace/ 301', '/stats / 301', '/news / 301',
  '/faq /guides/grok-bots/ 301', '/guides /guides/grok-bots/ 301', '/terms /privacy/ 301',
  '/compare / 301', '/groups /categories/ 301', '/roundups /use-cases/ 301',
  '/sitemap.xml /sitemap-index.xml 301',
);
const d = [
  '/bots/p/* /marketplace/ 301', '/new/p/* /marketplace/ 301', '/compare/* / 301', '/groups/* /categories/ 301',
  '/roundups/* /use-cases/ 301', '/guides/:slug /guides/grok-bots/ 301',
  '/bots/:slug /marketplace/:slug/ 301',
];
if (s.length > 2000 || d.length > 100) throw new Error('too many redirect rules');
writeFileSync('dist/_redirects', [...s, ...d].join('\n') + '\n');
console.log(`build-redirects-hq: ${s.length} static + ${d.length} dynamic rules`);
