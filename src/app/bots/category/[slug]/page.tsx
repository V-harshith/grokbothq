import type { Metadata } from "next";
import Link from "@/components/link";
import { notFound } from "next/navigation";
import { BotCard } from "@/components/bot-card";
import { AdSlotCard } from "@/components/ad-slot";
import { Breadcrumbs, SectionHeader } from "@/components/ui";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { botsByCategory, isIndexable } from "@/data/bots";
import { categories, categoryMap } from "@/data/categories";
import { SITE } from "@/data/site";
import { combos } from "@/data/combos";
import { comboBots } from "@/data/combos";
import { pageMetadata, botListJsonLd, breadcrumbsJsonLd, collectionPageJsonLd, faqJsonLd } from "@/lib/seo";


type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = categoryMap.get(slug);
  if (!category) return {};
  return pageMetadata({
    title: `Best ${category.name} Grok Bots - Hand-Reviewed Directory`,
    description: `The best ${category.name.toLowerCase()} Grok bots, reviewed by hand. ${category.short}. Open any bot in Grok with one click.`,
    path: `/bots/category/${category.slug}`,
    keywords: [
      `grok bots for ${category.name.toLowerCase()}`,
      `${category.name.toLowerCase()} grok bots`,
      `best ${category.name.toLowerCase()} grok bots`,
      `${category.name.toLowerCase()} grok bot list`,
      "grok bots",
      "grok bot directory",
    ],
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = categoryMap.get(slug);
  if (!category) notFound();

  const list = botsByCategory(category.slug);
  // Cap the page: rendering thousands of cards made 3-7 MB HTML files. Reviewed (indexable) bots first.
  const SHOWN = 60;
  const shown = [...list.filter(isIndexable), ...list.filter((b) => !isIndexable(b))].slice(0, SHOWN);
  const relatedCombos = combos.filter((c) => c.botSlugs.some((s) => list.some((b) => b.slug === s)));

  return (
    <div className="container-x max-w-5xl py-12">
      <JsonLd
        data={[
          botListJsonLd(shown, `/bots/category/${category.slug}`),
          faqJsonLd(category.faqs, { dateModified: SITE.lastUpdated }),
          collectionPageJsonLd(`${category.name} Grok bots`, category.intro, `/bots/category/${category.slug}`),
          breadcrumbsJsonLd([{ name: "Home", path: "/" }, { name: "Bots", path: "/bots" }, { name: category.name, path: `/bots/category/${category.slug}` }]),
        ]}
      />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Bots", path: "/bots" }, { name: category.name }]} />

      <header className="max-w-3xl">
        <p className="kicker">Category</p>
        <h1 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tighter md:text-5xl">
          {category.name} Grok Bots <span className="font-mono text-xl text-accent">{list.length}</span>
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">{category.intro}</p>
      </header>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.slice(0, 3).map((bot) => (
          <BotCard key={bot.slug} bot={bot} />
        ))}
        {shown.length >= 3 && <AdSlotCard />}
        {shown.slice(3).map((bot) => (
          <BotCard key={bot.slug} bot={bot} />
        ))}
      </div>
      {list.length > shown.length && (
        <p className="mt-6 text-sm text-muted">
          Showing {shown.length} of {list.length}.{" "}
          <Link href="/bots" className="underline">
            Browse the full directory
          </Link>
          .
        </p>
      )}

      {relatedCombos.length > 0 && (
        <section className="mt-14">
          <SectionHeader kicker="Combos" title={`${category.name} bots that team up well`} />
          <div className="grid gap-3 sm:grid-cols-2">
            {relatedCombos.map((combo) => (
              <Link key={combo.slug} href={`/groups/${combo.slug}`} className="card card-hover flex items-center gap-3 p-4">
                <span className="text-xl" aria-hidden>{combo.emoji}</span>
                <div>
                  <p className="text-sm font-semibold">{combo.name}</p>
                  <p className="text-xs text-muted">{comboBots(combo).map((b) => b.name).join(" + ")}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-14 max-w-3xl">
        <SectionHeader kicker="FAQ" title={`${category.name} bot questions`} />
        <FaqList faqs={category.faqs} />
      </section>

      <section className="mt-14">
        <SectionHeader kicker="Keep browsing" title="Other categories" />
        <div className="flex flex-wrap gap-2">
          {categories
            .filter((c) => c.slug !== category.slug)
            .map((c) => (
              <Link key={c.slug} href={`/bots/category/${c.slug}`} className="badge hover:border-accent hover:text-accent">
                {c.name}
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
