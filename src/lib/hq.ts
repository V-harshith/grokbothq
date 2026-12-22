// GrokBotHQ presentation helpers: hub copy, stats and paging. Everything a page shows as a number
// is counted from content/ at build time; nothing here is a hand-typed figure.
import { allTemplates, templateUrlOf, type TemplateDoc } from './templates';
import integrations from '../data/integrations.json';

export const SITE_NAME = 'GrokBotHQ';
export const PAGE_SIZE = 48;

export type Hub = {
  tag: string;
  /** Plain topic used in titles: "Grok bots for <topic>" */
  topic: string;
  h1: string;
  blurb: string;
  group: 'job' | 'topic' | 'who' | 'how';
};

// One line per hub, written for that topic. Counts and examples are added from the data.
export const HUBS: Hub[] = [
  { tag: 'productivity', group: 'job', topic: 'productivity', h1: 'Grok bots for getting work done', blurb: 'Bots that take a recurring chore off your list: triaging, summarising, drafting and keeping track of what you owe people.' },
  { tag: 'automation', group: 'job', topic: 'automation', h1: 'Grok bots that automate the busywork', blurb: 'Set-and-forget bots that run a routine for you, from sorting incoming messages to watching a page and telling you when it changes.' },
  { tag: 'research', group: 'job', topic: 'research', h1: 'Grok bots for research', blurb: 'Bots that dig through X, the web and documents on a question and come back with a sourced answer instead of a pile of tabs.' },
  { tag: 'life-hacks', group: 'job', topic: 'everyday life', h1: 'Grok bots for everyday life', blurb: 'Small helpers for the rest of your day: meals, errands, hobbies, coaching and the decisions you would rather not think about twice.' },
  { tag: 'saving-money', group: 'job', topic: 'saving money', h1: 'Grok bots that help you save money', blurb: 'Bots that track prices, budgets, bills, coupons and subscriptions, so you see the cheaper option before you pay.' },
  { tag: 'email', group: 'topic', topic: 'email', h1: 'Grok bots for email', blurb: 'Bots that read, sort, flag and draft email: inbox triage, scam checks, follow-up reminders and daily digests.' },
  { tag: 'calendar', group: 'topic', topic: 'your calendar', h1: 'Grok bots for your calendar', blurb: 'Bots that plan your day, protect focus time, prepare you for meetings and remind you of what is coming.' },
  { tag: 'meetings', group: 'topic', topic: 'meetings', h1: 'Grok bots for meetings', blurb: 'Bots that brief you before a call and pull the decisions and follow-ups out of it afterwards.' },
  { tag: 'social-media', group: 'topic', topic: 'social media', h1: 'Grok bots for X and social media', blurb: 'Bots for posting, replying, tracking accounts and finding what is trending on X, Reddit, LinkedIn and other networks.' },
  { tag: 'news', group: 'topic', topic: 'news', h1: 'Grok news bots', blurb: 'Bots that watch the sources you care about and send a short brief, from a morning digest to an alert when something breaks.' },
  { tag: 'finance', group: 'topic', topic: 'finance', h1: 'Grok bots for money and finance', blurb: 'Bots for budgets, bills, markets and money questions. They inform; check anything that moves money yourself.' },
  { tag: 'crypto', group: 'topic', topic: 'crypto', h1: 'Grok bots for crypto', blurb: 'Bots that track tokens, wallets, on-chain moves and crypto chatter on X. None of them should hold your keys.' },
  { tag: 'content', group: 'topic', topic: 'content creation', h1: 'Grok bots for content creation', blurb: 'Bots that help you write, script, plan and repurpose posts, threads, videos and newsletters.' },
  { tag: 'video', group: 'topic', topic: 'video', h1: 'Grok bots for video', blurb: 'Bots that plan, script, direct and describe videos, including prompts for Grok Imagine.' },
  { tag: 'youtube', group: 'topic', topic: 'YouTube', h1: 'Grok bots for YouTube', blurb: 'Bots that summarise videos, plan uploads, write titles and track how a channel is doing.' },
  { tag: 'design', group: 'topic', topic: 'design', h1: 'Grok bots for design', blurb: 'Bots that help with logos, layouts, visual ideas, design reviews and image prompts.' },
  { tag: 'seo', group: 'topic', topic: 'SEO', h1: 'Grok bots for SEO and AI search', blurb: 'Bots that audit pages, research keywords and write content meant to show up in Google and in AI answers.' },
  { tag: 'data', group: 'topic', topic: 'data and analytics', h1: 'Grok bots for data and analytics', blurb: 'Bots that read spreadsheets and dashboards and tell you what changed and why it matters.' },
  { tag: 'shopping', group: 'topic', topic: 'shopping', h1: 'Grok bots for shopping and deals', blurb: 'Bots that compare prices, watch for drops and help you decide what to buy.' },
  { tag: 'travel', group: 'topic', topic: 'travel', h1: 'Grok bots for travel', blurb: 'Bots that plan trips, watch fares and keep an itinerary in one place.' },
  { tag: 'health', group: 'topic', topic: 'health and fitness', h1: 'Grok bots for health and fitness', blurb: 'Coaching, tracking and planning bots for workouts, food and habits. They are not medical advice.' },
  { tag: 'food', group: 'topic', topic: 'food and cooking', h1: 'Grok bots for food and cooking', blurb: 'Bots that plan meals, use up what is in the fridge, build shopping lists and find deals on groceries.' },
  { tag: 'family', group: 'topic', topic: 'family life', h1: 'Grok bots for family life', blurb: 'Bots for parents and households: schedules, school, kids’ activities, chores and family memories.' },
  { tag: 'home', group: 'topic', topic: 'the home', h1: 'Grok bots for the home', blurb: 'Bots for repairs, renovations, chores and keeping a household running.' },
  { tag: 'real-estate', group: 'topic', topic: 'real estate', h1: 'Grok bots for real estate', blurb: 'Bots for listings, market reports, rentals and property research.' },
  { tag: 'recruiting', group: 'topic', topic: 'jobs and hiring', h1: 'Grok bots for job search and hiring', blurb: 'Bots that find roles, tailor applications, screen candidates and prepare interviews.' },
  { tag: 'knowledge-base', group: 'topic', topic: 'notes and knowledge', h1: 'Grok bots for notes and knowledge', blurb: 'Bots that keep a second brain: wikis, logs, journals and searchable notes.' },
  { tag: 'events', group: 'topic', topic: 'events', h1: 'Grok bots for events', blurb: 'Bots that find concerts, meetups and things to do, and help you run events of your own.' },
  { tag: 'engineering', group: 'topic', topic: 'coding', h1: 'Grok bots for coding and engineering', blurb: 'Bots for developers: code review, debugging, release notes, security research and keeping repos tidy.' },
  { tag: 'personal', group: 'who', topic: 'personal use', h1: 'Grok bots for personal use', blurb: 'Bots built for one person’s life rather than a company: planning, reminders, hobbies and admin.' },
  { tag: 'business', group: 'who', topic: 'business', h1: 'Grok bots for business', blurb: 'Bots for founders, operators and small teams: reporting, research, ops and customer work.' },
  { tag: 'investor', group: 'who', topic: 'investors', h1: 'Grok bots for investors and traders', blurb: 'Bots that watch markets, tickers and filings and summarise the chatter. They are not financial advice.' },
  { tag: 'sales', group: 'who', topic: 'sales', h1: 'Grok bots for sales', blurb: 'Bots that research prospects, prepare calls, find leads on X and draft outreach.' },
  { tag: 'scheduled', group: 'how', topic: 'scheduled tasks', h1: 'Scheduled Grok bots that run on their own', blurb: 'Bots built around a schedule: a morning brief, a weekly report, an hourly check. Set them up once and they report back.' },
  { tag: 'agent-team', group: 'how', topic: 'agent teams', h1: 'Grok agent teams', blurb: 'Setups where several bots or sub-agents split a job between them, such as a researcher, a writer and an editor.' },
];

export const GROUP_LABEL: Record<Hub['group'], string> = {
  job: 'By job', topic: 'By topic', who: 'By who it’s for', how: 'By how it runs',
};

export const hubUrl = (tag: string, page = 1) => (page > 1 ? `/categories/${tag}/page/${page}/` : `/categories/${tag}/`);

export function integrationSlugOf(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
export const integrationUrl = (name: string) => `/integrations/${integrationSlugOf(name)}/`;
export const INTEGRATIONS = integrations as Array<{ canonical_name: string; homepage?: string; aliases?: string[] }>;

let cache: TemplateDoc[] | null = null;
/** Every listable bot, newest first. Cached for the whole build. */
export async function bots(): Promise<TemplateDoc[]> {
  if (cache) return cache;
  const all = await allTemplates();
  cache = [...all].sort((a, b) =>
    String(b.data.added_at).localeCompare(String(a.data.added_at)) || a.data.name.localeCompare(b.data.name)
  );
  return cache;
}

export function botsWithTag(all: TemplateDoc[], tag: string) {
  return all.filter((d) => d.data.tags.includes(tag));
}
export function botsWithIntegration(all: TemplateDoc[], name: string) {
  return all.filter((d) => (d.data.integrations ?? []).includes(name));
}

export function pages<T>(items: T[], size = PAGE_SIZE): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out.length ? out : [[]];
}

export function stats(all: TemplateDoc[]) {
  const creators = new Set(all.map((d) => d.data.sharer.handle.toLowerCase())).size;
  const latest = all.reduce((m, d) => (String(d.data.added_at) > m ? String(d.data.added_at) : m), '');
  const scheduled = all.filter((d) => d.data.tags.includes('scheduled')).length;
  return { bots: all.length, creators, latest: latest.slice(0, 10), scheduled };
}

export function fmtDate(iso: string) {
  const d = new Date(iso.length === 10 ? `${iso}T00:00:00Z` : iso);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
export const n = (x: number) => x.toLocaleString('en-US');

/** Facts about a set of bots, used to write each hub's answer paragraph. */
export function setFacts(set: TemplateDoc[]) {
  const tools = new Map<string, number>();
  for (const d of set) for (const t of d.data.integrations ?? []) tools.set(t, (tools.get(t) ?? 0) + 1);
  const topTools = [...tools.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([t]) => t);
  const scheduled = set.filter((d) => d.data.tags.includes('scheduled')).length;
  const creators = new Set(set.map((d) => d.data.sharer.handle.toLowerCase())).size;
  return { count: set.length, topTools, scheduled, creators };
}

export { templateUrlOf };

// Related bots: same main category, nearest neighbours in the newest-first list. Built once.
let relIndex: Map<string, TemplateDoc[]> | null = null;
export function mainTag(doc: TemplateDoc): string {
  const t = doc.data.tags.find((x) => HUBS.some((h) => h.tag === x && (h.group === 'topic' || h.group === 'job')));
  return t ?? doc.data.tags[0];
}
export function related(doc: TemplateDoc, all: TemplateDoc[], k = 6): TemplateDoc[] {
  if (!relIndex) {
    relIndex = new Map();
    for (const d of all) {
      const t = mainTag(d);
      if (!relIndex.has(t)) relIndex.set(t, []);
      relIndex.get(t)!.push(d);
    }
  }
  const list = relIndex.get(mainTag(doc)) ?? [];
  const i = list.indexOf(doc);
  const out: TemplateDoc[] = [];
  for (let step = 1; out.length < k && step < list.length; step++) {
    for (const j of [i + step, i - step]) if (j >= 0 && j < list.length && out.length < k) out.push(list[j]);
  }
  return out;
}
export const hubOf = (tag: string) => HUBS.find((h) => h.tag === tag);

// Tools with at least 3 bots get their own page; others are shown as plain text.
let toolCounts: Map<string, number> | null = null;
export function toolHasPage(all: TemplateDoc[], name: string) {
  if (!toolCounts) {
    toolCounts = new Map();
    for (const d of all) for (const t of d.data.integrations ?? []) toolCounts.set(t, (toolCounts.get(t) ?? 0) + 1);
  }
  return (toolCounts.get(name) ?? 0) >= 3;
}

/** When the bot's X post went up, read from the post id (X ids carry their own timestamp). */
export function postedAt(doc: TemplateDoc): Date | null {
  const m = /\/status\/(\d+)/.exec(String(doc.data.source?.url ?? ''));
  if (!m) return null;
  return new Date(Number((BigInt(m[1]) >> 22n) + 1288834974657n));
}
