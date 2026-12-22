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
const BAND = token('--color-bg'), ON = token('--color-on-band'), MUTED = token('--color-on-band-muted'), ACCENT = token('--color-accent-on-band');
const f = (p) => readFileSync(join('node_modules/@fontsource', p));
const fonts = [
  { name: 'display', data: f('red-hat-display/files/red-hat-display-latin-800-normal.woff'), weight: 800, style: 'normal' },
  { name: 'text', data: f('red-hat-text/files/red-hat-text-latin-400-normal.woff'), weight: 400, style: 'normal' },
  { name: 'text', data: f('red-hat-text/files/red-hat-text-latin-500-normal.woff'), weight: 500, style: 'normal' },
];
const el = (type, style, ...children) => ({ type, props: { style: { display: 'flex', ...style }, children: children.flat() } });
const write = (p, buf) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, buf); };
const png = async (node, w, h) => new Resvg(await satori(node, { width: w, height: h, fonts }), { fitTo: { mode: 'width', value: w } }).render().asPng();

const count = readdirSync('content/templates').filter((x) => x.endsWith('.md')).length;
const card = el('div', { width: 1200, height: 630, backgroundColor: BAND, padding: 72, flexDirection: 'column', justifyContent: 'space-between', fontFamily: 'text' },
  el('div', { alignItems: 'center', gap: 14 },
    el('div', { width: 22, height: 22, borderRadius: 11, backgroundColor: token('--color-accent') }),
    el('div', { fontFamily: 'display', fontWeight: 800, fontSize: 40, color: ON }, 'GrokBot'),
    el('div', { fontFamily: 'display', fontWeight: 800, fontSize: 40, color: token('--color-accent'), marginLeft: -14 }, 'HQ')),
  el('div', { flexDirection: 'column', gap: 24 },
    el('div', { fontFamily: 'display', fontSize: 74, fontWeight: 800, color: ON, lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 1000 }, `${count.toLocaleString('en-US')} Grok bots, each traced to the post it came from.`),
    el('div', { fontSize: 30, color: MUTED }, 'An independent directory, sorted by job, topic and app.')),
  el('div', { justifyContent: 'space-between', fontSize: 24, fontWeight: 500, color: MUTED },
    el('div', { color: ON }, 'grokbothq.xyz'), el('div', {}, 'Not affiliated with xAI or X')));
write('dist/og/default.png', await png(card, 1200, 630));

const svg = readFileSync('public/favicon.svg', 'utf8');
const raster = (size) => new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();
write('dist/og/logo-512.png', raster(512));
write('dist/apple-touch-icon.png', raster(180));
write('dist/favicon-32.png', raster(32));
console.log(`build-og-hq: default.png (${count} bots), logo-512.png, favicons`);
