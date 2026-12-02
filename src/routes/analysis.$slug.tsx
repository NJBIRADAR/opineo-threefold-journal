import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { recordArticleRead } from "@/lib/article-reads.functions";

import { ArticleCard, ArticleMeta } from "@/components/site/ArticleCard";
import { BrandLogo } from "@/components/site/Logo";
import { PillarLabel } from "@/components/site/PillarMark";
import { ShareControls } from "@/components/site/ShareControls";
import { TableOfContents } from "@/components/site/TableOfContents";
import { useAllArticles } from "@/hooks/use-articles";
import { getPublishedArticle } from "@/lib/published.functions";
import type { Article, Likelihood } from "@/content/types";
import { logos } from "@/lib/media";
import { PILLARS } from "@/lib/pillars";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/analysis/$slug")({
  loader: async ({ params }) => {
    const article = await getPublishedArticle({ data: { slug: params.slug } });
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.article;
    if (!a) {
      return { meta: [{ title: "Analysis not found — OPINEO INDIA" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${a.title} — OPINEO INDIA`;
    return {
      meta: [
        { title },
        { name: "description", content: a.deck },
        { property: "og:title", content: title },
        { property: "og:description", content: a.deck },
        { property: "og:type", content: "article" },
        { property: "article:published_time", content: a.date },
        { property: "article:section", content: PILLARS[a.pillar].name },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="wrap py-24 text-center">
      <p className="eyebrow justify-center">Not found</p>
      <h1 className="mt-4 font-serif text-4xl">We couldn’t find that analysis.</h1>
      <Link to="/search" className="mt-6 inline-block text-sm font-bold text-pillar-text hover:underline">
        Search the archive →
      </Link>
    </div>
  ),
  component: ArticlePage,
});

const likelihoodCls: Record<Likelihood, string> = {
  "More likely": "bg-pillar text-pillar-foreground border-pillar",
  Plausible: "border-pillar text-pillar-text bg-pillar-soft",
  "Less likely": "border-border text-muted-foreground bg-card",
};

function ArticlePage() {
  const { article } = Route.useLoaderData();
  const recordRead = useServerFn(recordArticleRead);
  const opening = useRef<{ slug: string; id: string } | null>(null);
  const [readState, setReadState] = useState<{ slug: string; count: number } | null>(null);
  useEffect(() => {
    if (opening.current?.slug !== article.slug) {
      opening.current = { slug: article.slug, id: crypto.randomUUID() };
    }
    const openingId = opening.current.id;
    let cancelled = false;
    // Only mounted article pages record reads, never loaders or link preloads.
    // Retrying uses the same token; the database transaction is idempotent.
    async function record() {
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const { count } = await recordRead({ data: { slug: article.slug, openingId } });
          if (!cancelled) setReadState({ slug: article.slug, count });
          return;
        } catch {
          if (cancelled) return;
          await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
        }
      }
    }
    void record();
    return () => { cancelled = true; };
  }, [article.slug, recordRead]);
  const pillar = PILLARS[article.pillar];
  const all = useAllArticles();
  const others = all.filter((a) => a.slug !== article.slug);
  const related = [...others.filter((a) => a.pillar === article.pillar), ...others.filter((a) => a.pillar !== article.pillar)].slice(0, 3);

  const toc = useMemo(() => {
    const items = article.sections.map((s, i) => ({ id: s.id, label: s.heading, n: i + 1 }));
    if (article.outlook) items.push({ id: "opineo-outlook", label: "OPINEO Outlook", n: items.length + 1 });
    items.push({ id: "opineo-assessment", label: "OPINEO Assessment", n: items.length + 1 });
    items.push({ id: "sources", label: "Sources & Notes", n: items.length + 1 });
    return items;
  }, [article]);

  return (
    <article data-pillar={article.pillar}>
      <div className="wrap grid gap-10 py-8 md:py-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
        <div className="min-w-0 max-w-[760px]">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="size-3" aria-hidden />
            <Link to={pillar.path} className="hover:text-foreground">
              {pillar.name}
            </Link>
            <ChevronRight className="size-3" aria-hidden />
            <Link to={pillar.path} search={{ topic: article.topic }} className="hover:text-foreground">
              {article.topic}
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <PillarLabel pillar={article.pillar} />
            <span className="rounded-full border border-pillar/50 px-2.5 py-0.5 text-[0.6875rem] text-pillar-text">
              {article.kind}
            </span>
            {article.series && <span className="text-xs text-muted-foreground">{article.series}</span>}
          </div>
          <h1 className="mt-4 font-serif text-[2.25rem] leading-[1.06] tracking-[-0.015em] text-balance md:text-[3.25rem]">
            {article.title}
          </h1>
          <p className="mt-5 font-serif text-lg leading-relaxed text-foreground/70 md:text-xl">{article.deck}</p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y py-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center overflow-hidden rounded-full border bg-ink">
                <img src={logos.stacked.white[article.pillar]} alt="" className="w-8" />
              </span>
              <div>
                <p className="text-sm font-bold">By OPINEO India</p>
                <ArticleMeta article={article} reads={readState?.slug === article.slug ? readState.count : undefined} />
              </div>
            </div>
            <ShareControls title={article.title} />
          </div>

          <figure className="mt-8">
            <img
              src={article.image}
              alt={article.imageAlt}
              style={article.imagePosition ? { objectPosition: article.imagePosition } : undefined}
              className="aspect-[16/9] w-full rounded-md object-cover"
            />
            <figcaption className="mt-2 text-xs text-muted-foreground">Illustrative image. {article.imageAlt}.</figcaption>
          </figure>

          {/* Mobile contents */}
          <details className="mt-8 rounded-md border bg-card p-5 lg:hidden">
            <summary className="cursor-pointer font-serif text-lg">In This Article</summary>
            <div className="mt-3">
              <TableOfContents items={toc} />
            </div>
          </details>

          {article.glance && <AtAGlance article={article} />}

          <div className="prose-editorial mt-10">
            {article.sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-24 [&+section]:mt-10">
                <h2 className="accent-rule mb-5 font-serif text-[1.625rem] leading-tight text-foreground md:text-3xl">
                  {i + 1}. {s.heading}
                </h2>
                {s.body.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
                {s.quote && (
                  <blockquote className="my-8 rounded-md border-l-2 border-pillar bg-pillar-soft px-6 py-5 font-serif text-xl italic leading-snug text-foreground">
                    <span className="mr-1 font-serif text-3xl leading-none text-pillar not-italic" aria-hidden>
                      “
                    </span>
                    {s.quote}
                    <span className="ml-0.5 text-pillar" aria-hidden>
                      ”
                    </span>
                  </blockquote>
                )}
              </section>
            ))}
          </div>

          {article.outlook && <Outlook article={article} />}

          <section
            id="opineo-assessment"
            data-surface="ink"
            className="relative mt-12 scroll-mt-24 overflow-hidden rounded-md bg-ink p-6 text-ink-foreground md:p-8"
          >
            <div className="arc-lines pointer-events-none absolute inset-0 opacity-70" aria-hidden />
            <div className="relative">
              <div className="flex items-center justify-between gap-4">
                <p className="label-caps text-pillar">{pillar.signature === "The OPINEO Outlook" ? "The OPINEO Assessment" : pillar.signature}</p>
                <BrandLogo tone="white" variant={article.pillar} className="w-14" />
              </div>
              <p className="mt-4 font-serif text-xl leading-relaxed md:text-[1.375rem]">{article.assessment}</p>
              <p className="mt-6 text-center text-[0.625rem] font-bold tracking-[0.3em] text-pillar">{pillar.label}</p>
            </div>
          </section>

          <section id="sources" className="mt-12 scroll-mt-24 border-t pt-8">
            <h2 className="font-serif text-2xl">Sources &amp; Notes</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
              {article.sources.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className="mt-6 rounded-md bg-muted px-4 py-3 text-xs leading-relaxed text-muted-foreground">
              Editorial note: OPINEO INDIA distinguishes fact, analysis, assessment, forecast and recommendation. We do not
              conduct polling or fieldwork unless stated. Corrections are noted at the foot of the article with the date of
              change.{" "}
              <Link to="/editorial-standards" className="font-bold underline">
                Our editorial standards
              </Link>
            </p>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-5">
            <div className="rounded-md border bg-card p-5">
              <h2 className="mb-3 font-serif text-lg">In This Article</h2>
              <TableOfContents items={toc} />
            </div>
            <div className="rounded-md border bg-card p-5">
              <h2 className="mb-3 font-serif text-lg">Share this article</h2>
              <ShareControls title={article.title} />
            </div>
            <div className="rounded-md border bg-card p-5">
              <h2 className="mb-4 font-serif text-lg">Related Analysis</h2>
              <div className="flex flex-col gap-4">
                {related.map((a) => (
                  <ArticleCard key={a.slug} article={a} variant="mini" />
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Related (mobile & tablet) */}
      <section className="wrap pb-16 lg:hidden">
        <h2 className="accent-rule mb-6 font-serif text-2xl">Related Analysis</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {related.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>
    </article>
  );
}

function AtAGlance({ article }: { article: Article }) {
  if (!article.glance) return null;
  return (
    <section aria-label="At a glance" className="mt-10 rounded-md border bg-card">
      <p className="label-caps border-b px-5 py-3 text-[0.625rem] text-pillar-text">At a glance</p>
      <dl className="grid grid-cols-2 sm:grid-cols-4">
        {article.glance.map((g) => (
          <div key={g.label} className="border-b px-5 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
            <dt className="text-xs text-muted-foreground">{g.label}</dt>
            <dd className="mt-1 font-serif text-base">{g.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Outlook({ article }: { article: Article }) {
  const o = article.outlook;
  if (!o) return null;
  return (
    <section id="opineo-outlook" className="mt-12 scroll-mt-24 rounded-md border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 md:px-6">
        <h2 className="font-serif text-2xl">OPINEO Outlook</h2>
        <span className="label-caps rounded-full bg-pillar px-3 py-1 text-[0.625rem] text-pillar-foreground">Forecast</span>
      </div>
      <dl className="grid gap-px border-b bg-border sm:grid-cols-3">
        <div className="bg-card px-5 py-4 md:px-6">
          <dt className="text-xs text-muted-foreground">Forecast horizon</dt>
          <dd className="mt-1 text-sm">{o.horizon}</dd>
        </div>
        <div className="bg-card px-5 py-4 md:px-6">
          <dt className="text-xs text-muted-foreground">Confidence</dt>
          <dd className="mt-1 text-sm font-bold text-pillar-text">{o.confidence}</dd>
        </div>
        <div className="bg-card px-5 py-4 md:px-6">
          <dt className="text-xs text-muted-foreground">Baseline</dt>
          <dd className="mt-1 text-sm">{o.baseline}</dd>
        </div>
      </dl>
      <div className="px-5 py-5 md:px-6">
        <h3 className="label-caps text-[0.625rem] text-muted-foreground">Scenarios</h3>
        <ul className="mt-3 space-y-3">
          {o.scenarios.map((s) => (
            <li key={s.name} className="flex flex-col gap-2 rounded-md border p-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <div>
                <p className="font-serif text-lg">{s.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              </div>
              <span className={cn("shrink-0 self-start rounded-full border px-3 py-1 text-xs", likelihoodCls[s.likelihood])}>
                {s.likelihood}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="label-caps text-[0.625rem] text-muted-foreground">Indicators to watch</h3>
            <ul className="mt-2 space-y-1.5 text-sm">
              {o.indicators.map((i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-pillar" aria-hidden />
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="label-caps text-[0.625rem] text-muted-foreground">What would change this assessment</h3>
            <p className="mt-2 text-sm leading-relaxed">{o.wouldChange}</p>
          </div>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Likelihood labels are qualitative judgements, not probabilities. This forecast is not a statement of certainty.
        </p>
      </div>
    </section>
  );
}
