// Tools the listed bots say they work with, with counts.
import type { APIRoute } from 'astro';
import { envelope, jsonResponse } from '../../../lib/api';
import { bots, integrationUrl } from '../../../lib/hq';
import { SITE } from '../../../lib/seo';

export const GET: APIRoute = async () => {
  const counts = new Map<string, number>();
  for (const d of await bots()) for (const t of d.data.integrations ?? []) counts.set(t, (counts.get(t) ?? 0) + 1);
  const items = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count, url: `${SITE}${integrationUrl(name)}` }));
  return jsonResponse(envelope(items));
};
