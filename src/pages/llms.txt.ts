// /llms.txt: a short, llmstxt.org-shaped map of the site for AI assistants and agents.
import type { APIRoute } from 'astro';
import { summary, ABOUT_LINE, botLine, SITE, hubUrl, n, fmtDate } from '../lib/machine';

export const GET: APIRoute = async () => {
  const { all, s, hubs } = await summary();
  const body = `# GrokBotHQ

> ${ABOUT_LINE(all.length, s.creators)} Updated ${fmtDate(s.latest)}.

## Start here
- [What Grok bots are](${SITE}/guides/grok-bots/): plain explanation, sourced from xAI's docs
- [Grok bot use cases](${SITE}/use-cases/): what people build, counted from every listed bot
- [How to add a Grok bot](${SITE}/guides/add-a-grok-bot/)
- [How to share a Grok bot](${SITE}/guides/share-a-grok-bot/)
- [All bots, newest first](${SITE}/marketplace/)

## Categories
${hubs.sort((a, b) => b.count - a.count).map((h) => `- [${h.h1}](${SITE}${hubUrl(h.tag)}): ${n(h.count)} bots`).join('\n')}

## Newest bots
${all.slice(0, 25).map(botLine).join('\n')}

## Data
- [Every bot as JSON](${SITE}/api/v1/templates.json): name, tagline, description, tags, share_url and the X post each came from
- [Lean feed JSON](${SITE}/api/v1/feed.json)
- [RSS](${SITE}/rss.xml)
- [Full plain-text list](${SITE}/llms-full.txt)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
