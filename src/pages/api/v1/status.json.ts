// Small self-description a bot can poll to see whether the API changed.
import type { APIRoute } from 'astro';
import { jsonResponse } from '../../../lib/api';
import { API_VERSION, SCHEMA_REVISION } from '../../../lib/apiMeta';

export const GET: APIRoute = async () =>
  jsonResponse({
    generated_at: new Date().toISOString(),
    api_version: API_VERSION,
    schema_revision: SCHEMA_REVISION,
    stability: 'v1 only adds fields; nothing is removed or renamed.',
    endpoints: ['/api/v1/index.json', '/api/v1/feed.json', '/api/v1/templates.json', '/api/v1/templates/<slug>.json', '/api/v1/latest.json', '/api/v1/integrations.json'],
    notices: [],
  });
