// Lean feed: every listed bot, newest first, decision fields only.
import type { APIRoute } from 'astro';
import { envelope, jsonResponse } from '../../../lib/api';
import { allTemplates, includedTemplates, sortTemplates, toTemplateFeedItem } from '../../../lib/templates';

export const GET: APIRoute = async () => {
  const items = sortTemplates(includedTemplates(await allTemplates())).map(toTemplateFeedItem);
  return jsonResponse(envelope(items, { newest_added_at: items.length ? items[0].added_at : null }));
};
