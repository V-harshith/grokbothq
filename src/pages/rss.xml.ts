// /rss.xml: the 50 newest bots.
import type { APIRoute } from 'astro';
import { bots, templateUrlOf } from '../lib/hq';
import { SITE, xmlEscape } from '../lib/machine';

export const GET: APIRoute = async () => {
  const items = (await bots()).slice(0, 50).map((d) => {
    const url = `${SITE}${templateUrlOf(d)}`;
    return `    <item>
      <title>${xmlEscape(d.data.name)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(String(d.data.added_at)).toUTCString()}</pubDate>
      <description>${xmlEscape(`${d.data.tagline} Shared on X by @${d.data.sharer.handle}.`)}</description>
    </item>`;
  }).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>GrokBotHQ: new Grok bots</title>
    <link>${SITE}/</link>
    <description>New Grok bots people shared on X, newest first.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
