import { Link } from "@tanstack/react-router";

import { useAllArticles } from "@/hooks/use-articles";
import { REPORTS } from "@/content/reports";
import { PILLARS, type PillarKey } from "@/lib/pillars";
import { cn } from "@/lib/utils";

import { ArticleCard } from "./ArticleCard";
import { BrandLogo } from "./Logo";
import { PageHero } from "./PageHero";
import { PillarIcon } from "./PillarMark";
import { ReportCard } from "./ReportCover";
import { SectionHeader } from "./SectionHeader";

export function CategoryPage({
  pillarKey,
  topic,
  onTopicChange,
}: {
  pillarKey: PillarKey;
  topic: string | undefined;
  onTopicChange: (topic: string | undefined) => void;
}) {
  const pillar = PILLARS[pillarKey];
  const all = useAllArticles().filter((a) => a.pillar === pillarKey);
  const activeTopic = topic && pillar.topics.includes(topic) ? topic : undefined;
  const filtered = activeTopic ? all.filter((a) => a.topic === activeTopic) : all;
  const lead = filtered[0];
  const side = filtered.slice(1, 4);
  const reports = REPORTS.filter((r) => r.pillar === pillarKey).slice(0, 3);

  return (
    <div data-pillar={pillarKey}>
      {/* Intro */}
      <PageHero image={pillar.banner}>
        <div className="max-w-lg">
          <PillarIcon pillar={pillarKey} size="lg" className="grid" />
          <p className="eyebrow mt-6">{pillar.series}</p>
          <h1 className="mt-3 font-serif text-[2.75rem] leading-[1.02] tracking-[-0.02em] md:text-6xl">{pillar.name}</h1>
          <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-foreground/75">{pillar.description}</p>
        </div>
      </PageHero>

      <div className="wrap">
        {/* Topic filters */}
        <div
          role="toolbar"
          aria-label={`Filter ${pillar.name} by topic`}
          className="no-scrollbar -mx-[1.125rem] flex gap-2 overflow-x-auto px-[1.125rem] py-6 md:mx-0 md:flex-wrap md:px-0"
        >
          {[undefined, ...pillar.topics].map((t) => {
            const on = t === activeTopic;
            return (
              <button
                key={t ?? "all"}
                type="button"
                aria-pressed={on}
                onClick={() => onTopicChange(t)}
                className={cn(
                  "min-h-9 shrink-0 rounded-full border px-4 text-xs transition-colors",
                  on
                    ? "border-pillar bg-pillar text-pillar-foreground"
                    : "bg-card text-foreground hover:border-pillar",
                )}
              >
                {t ?? "All"}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-md border border-dashed bg-card px-6 py-14 text-center">
            <p className="font-serif text-xl">No analysis under “{activeTopic}” yet.</p>
            <p className="mt-2 text-sm text-muted-foreground">New work in this area is in preparation.</p>
            <button
              type="button"
              onClick={() => onTopicChange(undefined)}
              className="mt-5 text-sm font-bold text-pillar-text hover:underline"
            >
              Show all {pillar.name}
            </button>
          </div>
        ) : (
          <>
            <section className="pb-10 md:pb-12">
              <SectionHeader title="Featured" />
              <div className={cn("grid gap-6 lg:gap-8", side.length > 0 && "lg:grid-cols-[1.35fr_1fr]")}>
                {lead && <ArticleCard article={lead} variant="lead" />}
                {side.length > 0 && (
                  <div className="flex flex-col gap-4 rounded-md border bg-card p-4 md:p-5">
                    {side.map((a) => (
                      <ArticleCard key={a.slug} article={a} variant="list" />
                    ))}
                  </div>
                )}
              </div>
            </section>

            <section className="pb-12 md:pb-16">
              <SectionHeader title="All Articles" description={pillar.scope} />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </section>
          </>
        )}

        {/* Framework */}
        <section className="mb-12 grid gap-8 rounded-md border bg-card p-6 md:mb-16 md:grid-cols-[0.9fr_1.6fr] md:gap-12 md:p-10">
          <div>
            <BrandLogo variant={pillarKey} className="w-28" />
            <h2 className="mt-6 font-serif text-2xl leading-tight md:text-3xl">How we structure {pillar.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Every {pillar.series} piece follows the same seven-part framework, so readers receive a structured argument
              rather than disconnected observations. It closes with {pillar.signature}.
            </p>
          </div>
          <ol className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {pillar.framework.map((step, i) => (
              <li key={step.title} className="flex gap-3 border-t pt-3">
                <span className="font-serif text-xl leading-none text-pillar-text tabular-nums">{i + 1}</span>
                <div>
                  <p className="text-sm font-bold">{step.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Reports */}
        {reports.length > 0 && (
          <section className="pb-16 md:pb-20">
            <SectionHeader
              title={`${pillar.name} Reports`}
              description="In-depth research in preparation for this pillar."
              action={
                <Link to="/reports" search={{ pillar: pillarKey }} className="text-xs font-bold text-pillar-text hover:underline">
                  All reports →
                </Link>
              }
            />
            <div className="grid grid-cols-2 gap-5 md:grid-cols-3 md:gap-8">
              {reports.map((r) => (
                <ReportCard key={r.slug} report={r} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
