// Shared bits for the machine-readable layer (llms.txt, RSS, JSON). Everything is counted from
// content/ at build time.
import { SITE } from './seo';
import { bots, stats, HUBS, botsWithTag, hubUrl, templateUrlOf, n, fmtDate } from './hq';

export const xmlEscape = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function summary() {
  const all = await bots();
  const s = stats(all);
  const hubs = HUBS.map((h) => ({ ...h, count: botsWithTag(all, h.tag).length })).filter((h) => h.count >= 12);
  return { all, s, hubs };
}

export const ABOUT_LINE = (count: number, creators: number) =>
  `GrokBotHQ is an independent directory of ${n(count)} Grok bots that ${n(creators)} people shared publicly on X. Every listing links to the X post it came from and to the bot's share link. Not affiliated with xAI or X.`;

export const botLine = (d: Awaited<ReturnType<typeof bots>>[number]) =>
  `- [${d.data.name}](${SITE}${templateUrlOf(d)}): ${d.data.tagline} (shared by @${d.data.sharer.handle})`;

export { SITE, hubUrl, n, fmtDate };
