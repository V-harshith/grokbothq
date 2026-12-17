// API directory: what exists and how many bots it covers.
import type { APIRoute } from 'astro';
import { jsonResponse } from '../../../lib/api';
import { API_VERSION, SCHEMA_REVISION } from '../../../lib/apiMeta';
import { bots, stats } from '../../../lib/hq';
import { SITE } from '../../../lib/seo';

export const GET: APIRoute = async () => {
  const s = stats(await bots());
  return jsonResponse({
    name: 'GrokBotHQ',
    description: 'Independent directory of Grok bots people shared publicly on X. Not affiliated with xAI or X.',
    site: SITE,
    generated_at: new Date().toISOString(),
    api_version: API_VERSION,
    schema_revision: SCHEMA_REVISION,
    counts: { bots: s.bots, creators: s.creators, scheduled: s.scheduled },
    endpoints: {
      status: `${SITE}/api/v1/status.json`,
      feed: `${SITE}/api/v1/feed.json`,
      templates: `${SITE}/api/v1/templates.json`,
      template: `${SITE}/api/v1/templates/<slug>.json`,
      latest: `${SITE}/api/v1/latest.json`,
      integrations: `${SITE}/api/v1/integrations.json`,
      rss: `${SITE}/rss.xml`,
      llms: `${SITE}/llms.txt`,
    },
  });
};
