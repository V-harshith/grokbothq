#!/usr/bin/env node
// GrokBotHQ social card (dist/og/default.png), the Organization logo (dist/og/logo-512.png) and
// the PNG favicons, drawn with satori + resvg from tokens.css colours. One shared card keeps
// the file count low; per-bot images are not generated.
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const tokens = readFileSync('src/styles/tokens.css', 'utf8');
const token = (name) => tokens.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{3,8})`))?.[1] ?? '#000000';
const BG = token('--color-bg'), INK = token('--color-text'), MUTED = token('--color-text-muted'), ACCENT = token('--color-accent');
const f = (p) => readFileSync(join('node_modules/@fontsource', p));
const fonts = [
  { name: 'sans', data: f('ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff'), weight: 400, style: 'normal' },
  { name: 'sans', data: f('ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff'), weight: 600, style: 'normal' },
  { name: 'mono', data: f('ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff'), weight: 500, style: 'normal' },
];
const el = (type, style, ...children) => ({ type, props: { style: { display: 'flex', ...style }, children: children.flat() } });
const write = (p, buf) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, buf); };
const png = async (node, w, h) => new Resvg(await satori(node, { width: w, height: h, fonts }), { fitTo: { mode: 'width', value: w } }).render().asPng();

const count = readdirSync('content/templates').filter((x) => x.endsWith('.md')).length;
const card = el('div', { width: 1200, height: 630, backgroundColor: BG, padding: 72, flexDirection: 'column', justifyContent: 'space-between', fontFamily: 'sans' },
  el('div', { alignItems: 'baseline', gap: 8 },
    el('div', { fontSize: 40, fontWeight: 600, color: INK }, 'GrokBot'),
    el('div', { fontFamily: 'mono', fontSize: 24, color: MUTED }, 'HQ'),
    el('div', { width: 14, height: 14, backgroundColor: ACCENT, marginLeft: 6 })),
  el('div', { flexDirection: 'column', gap: 24 },
    el('div', { fontSize: 76, fontWeight: 600, color: INK, lineHeight: 1.05, letterSpacing: -2, maxWidth: 980 }, `${count.toLocaleString('en-US')} Grok bots, each traced to the post it came from.`),
    el('div', { fontSize: 30, color: MUTED }, 'Browse by job, topic and the tools they use.')),
  el('div', { borderTop: `2px solid ${INK}`, paddingTop: 20, justifyContent: 'space-between', fontFamily: 'mono', fontSize: 22, color: INK },
    el('div', {}, 'grokbothq.xyz'), el('div', { color: MUTED }, 'Not affiliated with xAI or X')));
write('dist/og/default.png', await png(card, 1200, 630));

const svg = readFileSync('public/favicon.svg', 'utf8');
const raster = (size) => new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();
write('dist/og/logo-512.png', raster(512));
write('dist/apple-touch-icon.png', raster(180));
write('dist/favicon-32.png', raster(32));
console.log(`build-og-hq: default.png (${count} bots), logo-512.png, favicons`);
