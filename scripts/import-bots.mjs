// Turns data/bots-source.json (the old GrokBotHQ dataset) into content/templates/*.md.
// Only bots with a real X post as their source AND a valid x.ai share link are imported.
// Nothing here claims verification: verified_at is never set by this script.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';

const OUT = 'content/templates';
const bots = JSON.parse(readFileSync('data/bots-source.json', 'utf8'));
const INTEGRATIONS = JSON.parse(readFileSync('src/data/integrations.json', 'utf8'));
const X_STATUS_RE = /^https:\/\/(x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)/;
const SHARE_RE = /^https:\/\/x\.ai\/bot\/[A-Za-z0-9_-]{21}$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVED = new Set(['featured', 'new', 'top', 'page']);

const CATEGORY = {
  engineering: { tags: ['developer', 'engineering'], label: 'developers' },
  productivity: { tags: ['business', 'productivity'], label: 'getting work done' },
  assistants: { tags: ['personal', 'automation'], label: 'personal assistants' },
  life: { tags: ['personal', 'life-hacks'], label: 'everyday life' },
  money: { tags: ['personal', 'finance'], label: 'money' },
  creative: { tags: ['creator', 'content'], label: 'creators' },
  research: { tags: ['business', 'research'], label: 'research' },
  sales: { tags: ['sales', 'growth'], label: 'sales and growth' },
};
const DOMAIN_RULES = [
  ['email', /\b(e-?mail|inbox|gmail|outlook)\b/i],
  ['calendar', /\bcalendar|schedul(e|ing) (a )?meeting/i],
  ['meetings', /\bmeeting(s)?\b/i],
  ['youtube', /\byoutube\b/i],
  ['social-media', /\b(twitter|x posts?|tweets?|linkedin|instagram|tiktok|threads|reddit)\b/i],
  ['crypto', /\b(crypto|bitcoin|btc|ethereum|solana|defi|token)\b/i],
  ['seo', /\bseo\b/i],
  ['news', /\bnews\b/i],
  ['travel', /\b(travel|flight|trip|hotel)\b/i],
  ['health', /\b(health|fitness|workout|sleep|diet|nutrition)\b/i],
  ['real-estate', /\b(real estate|realtor|mortgage|rental propert\w*|property listings?)\b/i],
  ['recruiting', /\b(recruit\w*|hiring|candidates?|job (search|hunt|applications?|listings?|board|offers?))\b/i],
  ['support', /\bcustomer support|support tickets?\b/i],
  ['design', /\b(graphic design|figma|ui\/ux|ux|logos?|designs?)\b/i],
  ['data', /\b(spreadsheets?|sql|datasets?|analytics|dashboards?)\b/i],
  ['shopping', /\b(shopping|price drop|deal|amazon|ebay)\b/i],
  ['video', /\bvideo\b/i],
  ['food', /\b(recipe|meal|food|grocer)/i],
  ['family', /\b(family|kids?|parent)/i],
  ['home', /\b(home (repair|maintenance|improvement|projects?)|house(hold)?|chores|renovation|remodel)\b/i],
  ['knowledge-base', /\b(notes|knowledge base|second brain|wiki)\b/i],
  ['events', /\b(local events|concerts?|meetups?|event tickets?|things to do)\b/i],
];
const SCHEDULED = /\b(daily|every (day|morning|evening|week|hour|monday)|each (morning|day|week)|weekly|hourly|nightly|on a schedule|morning brief)\b/i;
const TEAM = /\b(team of (agents|bots)|sub-?agents?|multi-?agent|orchestrat)/i;

const clip = (s, max) => {
  s = s.replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:\-–(]+$/, '').trim();
};
const sentence = (s) => (/[.!?]$/.test(s) ? s : s + '.');
const y = (s) => JSON.stringify(s);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const seenShare = new Set();
const slugMap = {};
const seenSlug = new Set();
const stats = { in: bots.length, noPost: 0, noShare: 0, notPublished: 0, thin: 0, dupe: 0, out: 0 };

// The same creator re-sharing a bot under the same name: keep only the newest share.
const newestKey = new Map();
const keyOf = (b) => `${(b.name || '').trim().toLowerCase()}|${(b.source || '').toLowerCase().match(/(?:x|twitter)\.com\/([a-z0-9_]{1,15})\//)?.[1] ?? ''}`;
for (const b of bots) { if (b.status !== 'published' || !X_STATUS_RE.test(b.source || '') || !SHARE_RE.test(b.url || '')) continue; const k = keyOf(b); if (!newestKey.has(k) || String(b.addedAt) > String(newestKey.get(k).addedAt)) newestKey.set(k, b); }
for (const b of bots) {
  if (b.status !== 'published') { stats.notPublished++; continue; }
  if (newestKey.has(keyOf(b)) && newestKey.get(keyOf(b)) !== b && keyOf(b).split('|')[1]) { stats.dupe++; continue; }
  const m = (b.source || '').match(X_STATUS_RE);
  if (!m) { stats.noPost++; continue; }
  if (!SHARE_RE.test(b.url || '')) { stats.noShare++; continue; }
  if (seenShare.has(b.url)) { stats.dupe++; continue; }

  const handle = m[2];
  const postUrl = `https://x.com/${handle}/status/${m[3]}`;
  const text = `${b.name} ${b.tagline} ${b.description}`;
  let description = clip(b.description || '', 320);
  if (description.length < 80) description = clip(`${sentence(b.tagline)} ${b.description || ''}`, 320);
  if (description.length < 80) { stats.thin++; continue; }

  let slug = (b.slug || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '');
  if (!SLUG_RE.test(slug) || RESERVED.has(slug)) slug = `${slug || 'bot'}-bot`;
  let n = 2;
  const base = slug;
  while (seenSlug.has(slug)) slug = `${base}-${n++}`;
  seenSlug.add(slug);
  if (b.slug && b.slug !== slug) slugMap[b.slug] = slug;
  seenShare.add(b.url);

  const cat = CATEGORY[b.category] ?? CATEGORY.assistants;
  const scheduled = SCHEDULED.test(text);
  const tags = [...cat.tags];
  if (b.category === 'money' && /\b(stocks?|invest\w*|portfolio|trading|options|market|crypto|etf)\b/i.test(text)) tags.splice(1, 0, 'investor');
  if (/\b(sav(e|es|ing|ings)|budget\w*|coupons?|deals?|discounts?|cheap\w*|bills?|expenses?|spending|subscriptions?|price drops?|refunds?)\b/i.test(text) && tags.length < 6) tags.push('saving-money');
  for (const [tag, re] of DOMAIN_RULES) if (re.test(text) && !tags.includes(tag) && tags.length < 6) tags.push(tag);
  tags.push(TEAM.test(text) ? 'agent-team' : scheduled ? 'scheduled' : 'on-demand');

  const integrations = INTEGRATIONS.filter((i) =>
    [i.canonical_name, ...(i.aliases || [])].some((a) =>
      new RegExp(`\\b${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, i.canonical_name === 'X' ? '' : 'i').test(text)
    )
  ).map((i) => i.canonical_name).filter((nm) => nm !== 'X');

  let name = clip(b.name, 60);
  if ([...name].length < 3 || name.length < 3) name = `${name} Bot`;
  let tagline = clip(b.tagline || description, 90);
  if (tagline.length < 10) tagline = clip(description, 90);
  const added = /^\d{4}-\d{2}-\d{2}$/.test(b.addedAt) ? `${b.addedAt}T00:00:00.000Z` : new Date().toISOString();

  let what = sentence(description);
  if (what.length < 200) {
    what += ` It ${scheduled ? 'runs on a schedule once you set it up' : 'runs when you ask it to'}, and it sits in the ${cat.label} part of the directory.`;
  }
  if (what.length < 200 && integrations.length) what += ` It works with ${integrations.join(', ')}.`;
  if (what.length < 200) what += ' Read its instructions on the share page first, so you know exactly what it will do in your account.';

  const body = [
    '## What it does',
    '',
    what,
    '',
    '## Before you install',
    '',
    `@${handle} shared this bot publicly on X. Adding it copies the bot's setup into your own Grok account; it does not give you access to theirs, and it does not give them access to yours. Open the share link and read the instructions before you add it.`,
    '',
  ].join('\n');

  const fm = [
    '---',
    'type: "template"',
    `name: ${y(name)}`,
    `slug: ${y(slug)}`,
    `tagline: ${y(tagline)}`,
    `description: ${y(description)}`,
    'sharer:',
    `  handle: ${y(handle)}`,
    `  url: ${y(`https://x.com/${handle}`)}`,
    '  platform: "x"',
    'source:',
    `  url: ${y(postUrl)}`,
    `  excerpt: ${y(`Shared on X by @${handle}.`.padEnd(20, ' '))}`,
    `share_url: ${y(b.url)}`,
    `tags: ${y(tags)}`,
    `primary_category: ${y(tags[0])}`,
    `includes: ${y(scheduled ? ['instructions', 'schedule'] : ['instructions'])}`,
    `integrations: ${y(integrations)}`,
    'featured: false',
    `added_at: ${y(added)}`,
    `updated_at: ${y(added)}`,
    'status: "live"',
    '---',
    '',
  ].join('\n');

  writeFileSync(`${OUT}/${slug}.md`, fm + body);
  stats.out++;
}
writeFileSync('src/data/slug-map.json', JSON.stringify(slugMap, null, 1));
console.log('import-bots:', JSON.stringify(stats), 'renamed', Object.keys(slugMap).length);
