// GrokBotHQ Worker. Static pages are served straight from dist/ by Workers static assets (free,
// no Worker run). Only the two form routes below run this code, via run_worker_first in
// wrangler.jsonc. Both write to a D1 table; until a D1 database is bound as DB they answer 503
// and the forms on the site say "opens soon".
interface Env { DB?: D1Database; ASSETS: Fetcher }

const SHARE_RE = /^https:\/\/x\.ai\/bot\/[A-Za-z0-9_-]{21}$/;
const POST_RE = /^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]{1,15}\/status\/\d+/;
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const str = (v: FormDataEntryValue | null, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const reply = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const route = url.pathname.replace(/\/$/, '');
    if (route !== '/api/subscribe' && route !== '/api/submit') return env.ASSETS.fetch(req);
    if (req.method !== 'POST') return reply(405, { error: 'POST only' });
    if (!env.DB) return reply(503, { error: 'not open yet' });
    const form = await req.formData().catch(() => null);
    if (!form) return reply(400, { error: 'bad form' });
    if (str(form.get('website'), 200)) return reply(200, { ok: true }); // honeypot: bots fill it
    const now = new Date().toISOString();
    const noJs = !(req.headers.get('accept') ?? '').includes('*/*') && (req.headers.get('accept') ?? '').includes('text/html');

    if (route === '/api/subscribe') {
      const email = str(form.get('email'), 254).toLowerCase();
      if (!EMAIL_RE.test(email)) return reply(400, { error: 'email' });
      await env.DB.prepare('INSERT OR IGNORE INTO subscribers (email, source, created_at) VALUES (?, ?, ?)')
        .bind(email, str(form.get('source'), 60), now).run();
      return noJs ? Response.redirect(`${url.origin}/subscribed/`, 303) : reply(200, { ok: true });
    }

    const kind = str(form.get('kind'), 10) === 'sponsor' ? 'sponsor' : 'bot';
    let fields: Record<string, string>;
    if (kind === 'bot') {
      fields = { share_url: str(form.get('share_url'), 200), post_url: str(form.get('post_url'), 300), note: str(form.get('note'), 500) };
      if (!SHARE_RE.test(fields.share_url) || !POST_RE.test(fields.post_url)) return reply(400, { error: 'links' });
    } else {
      fields = { product: str(form.get('product'), 200), email: str(form.get('email'), 254), weeks: str(form.get('weeks'), 120) };
      if (!fields.product || !EMAIL_RE.test(fields.email)) return reply(400, { error: 'fields' });
    }
    await env.DB.prepare('INSERT INTO submissions (kind, payload, created_at, status) VALUES (?, ?, ?, ?)')
      .bind(kind, JSON.stringify(fields), now, 'pending').run();
    return reply(200, { ok: true });
  },
};
