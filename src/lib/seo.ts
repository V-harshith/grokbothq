// §6.3 title/description templates and §6.4 structured data.
// Copy pack rows applied here: CP-072/073 (home), CP-074 (plugin), CP-075 (use case,
// KEEP), CP-076 (collection), CP-077/078 (hubs, KEEP + harmonised), CP-079 (integration
// hub), CP-080/081 (plugin builder), CP-082 (agent, KEEP), CP-083…CP-091 (the nine index
// and utility descriptions the PRD left to the executor).

export const SITE = 'https://grokbothq.xyz';

// The project's X account. Left empty until GrokBotHQ has one; nothing renders a follow link then.
export const SITE_X = '';
export const SITE_X_URL = '';

// OG image cache-buster. Bump whenever an OG image is regenerated.
export const OG_VERSION = '20261217';

/** Descriptions are ≤155 by construction; truncate at a word boundary if not. */
export function clampDescription(value: string, max = 155): string {
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 3);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

export const META = {
  home: {
    title: 'GrokBotHQ: the Grok bot marketplace, with every bot traced to its X post',
    description:
      'Browse thousands of Grok bots people shared on X. Each one links to the original post and its Add to Grok link. Search by job, topic or the tool it uses.',
  },
  marketplace: {
    title: 'All Grok bots: the full Grok bot directory | GrokBotHQ',
    description:
      'Every Grok bot in the GrokBotHQ directory, newest first. Each links to the X post it was shared in and to its Add to Grok link.',
  },
  useCases: {
    title: 'Grok bot use cases: what people actually use Grok bots for | GrokBotHQ',
    description:
      'The most common Grok bot use cases, counted from thousands of bots shared on X, with real examples you can add in one click.',
  },
  categories: {
    title: 'Grok bot categories: browse by job, topic and audience | GrokBotHQ',
    description: 'Browse Grok bots by what they do: email, news, research, crypto, coding, content and more.',
  },
  integrations: {
    title: 'Grok bots by the tools they work with | GrokBotHQ',
    description: 'Grok bots that work with Gmail, Google Calendar, GitHub, Notion, Slack and other tools.',
  },
  submit: {
    title: 'Submit a Grok bot | GrokBotHQ',
    description: 'Share your Grok bot with the directory: paste its share link and the X post you shared it in. A person checks every submission.',
  },
  search: {
    title: 'Search Grok bots | GrokBotHQ',
    description: 'Search every Grok bot on GrokBotHQ by name, job, topic or creator.',
  },
  about: {
    title: 'About GrokBotHQ',
    description: 'Who runs GrokBotHQ, where the bots come from and how the directory is kept honest.',
  },
  privacy: {
    title: 'Privacy | GrokBotHQ',
    description: 'What GrokBotHQ collects and why. No ads tracking, no data sold.',
  },
  agent: {
    title: 'GrokBotHQ for agents: API, llms.txt and feeds',
    description:
      'Read the GrokBotHQ directory from a script or an AI agent: a static JSON API, llms.txt, RSS and a prompt to point your Grok bot at it.',
  },
  subscribed: {
    title: 'Subscribed | GrokBotHQ',
    description: "You're on the list. The weekly letter brings the best new Grok bots.",
  },
  sponsors: {
    title: 'Sponsor GrokBotHQ',
    description: 'Put your product in front of people who build and use Grok bots. One sponsor at a time, booked by the week.',
  },
} as const;

export const templateTitle = (name: string, handle: string) => `${name} by @${handle}: Grok bot | GrokBotHQ`;
export const templateDescription = (description: string) => clampDescription(description);

/** §6.3 pagination rule: page-N titles/descriptions, self-canonicalising. */
export const paginate = (base: { title: string; description: string }, page: number, total: number) =>
  page <= 1
    ? base
    : {
        title: `${base.title} — page ${page}`,
        description: clampDescription(`${base.description} (page ${page} of ${total})`),
      };

// ---------------------------------------------------------------- structured data

type Json = Record<string, unknown>;

/** Sitewide graph members — present on every page (§6.4). */
export function baseGraph(): Json[] {
  return [
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      name: 'GrokBotHQ',
      url: `${SITE}/`,
    },
    {
      '@type': 'Organization',
      '@id': `${SITE}/#org`,
      name: 'GrokBotHQ',
      url: `${SITE}/`,
      logo: `${SITE}/og/logo-512.png`,
    },
  ];
}

export function breadcrumbList(items: Array<{ label: string; href?: string }>): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE}${item.href}` } : {}),
    })),
  };
}

export function itemList(entries: Array<{ url: string; name?: string }>): Json {
  return {
    '@type': 'ItemList',
    itemListElement: entries.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${SITE}${entry.url}`,
      name: entry.name ?? '',
    })),
  };
}

export function collectionPage(url: string, name: string, description: string): Json {
  return {
    '@type': 'CollectionPage',
    '@id': `${SITE}${url}#page`,
    url: `${SITE}${url}`,
    name,
    description,
    isPartOf: { '@id': `${SITE}/#website` },
  };
}

export function webPage(url: string, name: string, description: string): Json {
  return {
    '@type': 'WebPage',
    '@id': `${SITE}${url}#page`,
    url: `${SITE}${url}`,
    name,
    description,
    isPartOf: { '@id': `${SITE}/#website` },
  };
}
