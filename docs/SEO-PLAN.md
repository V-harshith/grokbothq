# GrokBot HQ SEO plan (Dec 2026)

## Where it stands (checked Dec 17, 2026)

- Search Console: impressions were 1.4k-2.7k a day on Sep 5-6, then fell to about 0-5 a day from
  Sep 8. About 13 clicks in six months.
- URL inspection: `/`, `/bots` and `/guides` are "Crawled - currently not indexed". Google has seen
  them and chosen not to index them, which is a quality signal, not a technical block.
- Data: 9,365 published listings, aggregated from other public Grok bot directories. 6,183
  descriptions are the same as the tagline, 64 have install counts, 2 have instructions. 990 pass
  the existing quality gate (`isIndexable`, score >= 4).
- The site calls listings "hand-reviewed", which the data does not support.

Google already has these listings on the directories they came from, so 9,000 near-copies give it
no reason to index this site. The plan is fewer, better pages built on things only this site has.

## 1. Indexation

- Index only bots that pass the gate (about 990). Keep the rest live for users but `noindex`, and
  out of the sitemap (already the case in `sitemap.xml`).
- Raise the gate over time: a bot page is indexable only once it has at least one fact that is not
  in the source listing (tested prompt, category fit, comparison, screenshots, install trend).
- Fix the "hand-reviewed" wording until it is true, or review the top bots for real.
- `/md/*` markdown copies are `noindex` via `public/_headers` to avoid duplicates.
- Submit new and changed URLs with IndexNow after each deploy (already in daily-ops).

## 2. Hub pages for real search demand (US volumes, Dec 2026)

| Query | Volume | Difficulty | Page |
|---|---|---|---|
| grok companions | 4,400 | 19 | `/companions` hub: what they are, how to set one up, best bots by type |
| grok agents | 1,600 | 25 | `/agents` hub |
| grok skills | 260 | 8 | `/skills` hub |
| grok bot directory | 210 | 26 | `/bots` (the directory itself) |
| grok tasks | 170 | 0 | `/tasks` hub |
| best grok bots | 140 | - | `/roundups/best` |
| grok bot examples | 90 | - | guide with worked examples |
| how to create a grok bot | 50 | - | existing guide, refreshed |

"grok bot" and "grok bots" (165k) are mostly people looking for Grok itself; do not target them
directly.

Each hub needs: a direct answer in the first paragraph, a short how-to, the best 10-20 bots in that
group with one line on why each is there, an FAQ from real questions, and links down to bot pages
and across to sibling hubs.

## 3. Unique content per bot page (in priority order)

1. Our own test: one prompt we ran, what the bot did well and badly, date tested.
2. "Use it for / skip it if" lines written per bot, not per category.
3. Comparison to the 2-3 closest bots (already partly in "How this one fits").
4. Install count trend from daily metrics (proprietary data the source directories do not show).
5. Screenshots of a real conversation.

Start with the 100 most-installed bots; they are the pages people actually look for.

## 4. Category, integration and roundup pages

Keep only categories and integrations with 10+ indexable bots. Merge or `noindex` the rest so the
site does not publish many near-empty list pages.

## 5. Links in

- List GrokBot HQ in AI tool directories and the awesome-list it already generates.
- Post the monthly "State of Grok Bots" stats page on X; stats pages earn links.

## 6. Measure

- Weekly: Search Console indexed count for bot pages, impressions per hub.
- Success at 8 weeks: hubs indexed, 300+ bot pages indexed, impressions back above Sep levels.
