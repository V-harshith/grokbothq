// The 50 newest bots, full records.
import type { APIRoute } from 'astro';
import { envelope, jsonResponse } from '../../../lib/api';
import { allTemplates, includedTemplates, sortTemplates, toTemplateApiItem } from '../../../lib/templates';

const WINDOW = 50;
export const GET: APIRoute = async () => {
  const all = sortTemplates(includedTemplates(await allTemplates()));
  const window = all.slice(0, WINDOW);
  return jsonResponse(envelope(window.map(toTemplateApiItem), {
    truncated: all.length > WINDOW,
    oldest_added_at: window.length ? window[window.length - 1].data.added_at : null,
  }));
};
