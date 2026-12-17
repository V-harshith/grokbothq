// /llms-full.txt: every listed bot on one line each, grouped by category.
import type { APIRoute } from 'astro';
import { summary, ABOUT_LINE, botLine, SITE, hubUrl, n, fmtDate } from '../lib/machine';
import { botsWithTag, mainTag } from '../lib/hq';

export const GET: APIRoute = async () => {
  const { all, s, hubs } = await summary();
  const topical = hubs.filter((h) => h.group === 'job' || h.group === 'topic').sort((a, b) => b.count - a.count);
  const seen = new Set<string>();
  const sections = topical.map((h) => {
    const list = botsWithTag(all, h.tag).filter((d) => mainTag(d) === h.tag && !seen.has(d.data.slug));
    list.forEach((d) => seen.add(d.data.slug));
    return list.length ? `## ${h.h1} (${n(h.count)} bots, ${SITE}${hubUrl(h.tag)})\n${list.map(botLine).join('\n')}` : '';
  }).filter(Boolean);
  const rest = all.filter((d) => !seen.has(d.data.slug));
  if (rest.length) sections.push(`## Other bots\n${rest.map(botLine).join('\n')}`);
  const body = `# GrokBotHQ: full list\n\n> ${ABOUT_LINE(all.length, s.creators)} Updated ${fmtDate(s.latest)}.\n\n${sections.join('\n\n')}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
