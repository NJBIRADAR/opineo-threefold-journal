import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ArticleCard } from "@/components/site/ArticleCard";
import { PageHero } from "@/components/site/PageHero";
import { PillarCards } from "@/components/site/PillarCards";
import { SectionHeader } from "@/components/site/SectionHeader";
import { StandardsStrip } from "@/components/site/StandardsStrip";
import { ThemesBand } from "@/components/site/ThemesBand";
import { Button } from "@/components/ui/button";
import { useAllArticles } from "@/hooks/use-articles";
import { images } from "@/lib/media";
import { latestArticles } from "@/lib/article-feed";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OPINEO INDIA — Decoding Politics & Policy" },
      {
        name: "description",
        content:
          "Politics. Policy. People. In-depth, independent analysis of India: Institutional Analysis, Political Forecasting and Electoral Intelligence.",
      },
      { property: "og:title", content: "OPINEO INDIA — Decoding Politics & Policy" },
      {
        property: "og:description",
        content: "In-depth analysis. Data-driven insights. A deeper understanding of India.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: images.heroParliament },
      { name: "twitter:image", content: images.heroParliament },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const all = useAllArticles();
  const featured = all.filter((a) => a.featured);
  const lead = featured[0];
  const supporting = featured.filter((a) => a !== lead);
  const supportList = supporting.slice(0, 4);
  const latestGrid = latestArticles(all);

  return (
    <>
      {/* Hero */}
      <PageHero image={images.heroParliament} imageWidth="md:w-[66%]" minHeight="md:min-h-[560px]" priority>
        <div className="max-w-md">
          <p className="eyebrow">Decoding</p>
          <h1 className="mt-5 font-serif text-[3.4rem] leading-[0.95] tracking-[-0.025em] sm:text-7xl md:text-[5.25rem]">
            Politics.
            <br />
            Policy.
            <br />
            <span className="text-institutional">People.</span>
          </h1>
          <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-foreground/75 md:text-base">
            In-depth analysis. Data-driven insights.
            <br />
            A deeper understanding of India.
          </p>
          <Button asChild variant="ink" size="lg" className="mt-8">
            <a href="#featured">
              Explore Our Analysis <ArrowRight className="text-institutional" />
            </a>
          </Button>
        </div>
      </PageHero>

      <div className="wrap">
        {/* Pillars */}
        <section aria-label="Editorial pillars" className="-mt-px py-8 md:py-10">
          <PillarCards />
        </section>

        {/* Featured */}
        <section id="featured" className="scroll-mt-24 py-10 md:py-12">
          <SectionHeader
            title="Featured Analysis"
            description="Perspectives on the institutions, politics and elections shaping India."
            action={
              <Link to="/search" className="text-xs font-bold text-pillar-text hover:underline">
                View all →
              </Link>
            }
          />
          <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
            {lead && <ArticleCard article={lead} variant="lead" />}
            <div className="flex flex-col gap-4 rounded-md border bg-card p-4 md:p-5">
              {supportList.map((a) => (
                <ArticleCard key={a.slug} article={a} variant="list" />
              ))}
            </div>
          </div>
        </section>

        {/* Latest */}
        <section className="py-10 md:py-12">
          <SectionHeader title="Latest Analysis" description="Recent work across our three editorial themes." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latestGrid.map((a) => (
              <ArticleCard key={a.slug} article={a} imageClassName="aspect-[16/5]" />
            ))}
          </div>
        </section>

        {/* Themes band */}
        <div className="py-10 md:py-12">
          <ThemesBand />
        </div>

        <StandardsStrip />

        {/* Newsletter */}
        <section className="grid gap-8 py-14 md:grid-cols-2 md:items-center md:py-16">
          <div>
            <p className="eyebrow">Stay informed</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">
              Independent perspectives,
              <br className="hidden sm:block" /> delivered with care.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              Selected analysis and new research from OPINEO INDIA. No noise, no partisanship.
            </p>
          </div>
          <div className="md:justify-self-end">
            <Button asChild variant="ink" size="lg">
              <Link to="/subscribe">Subscribe <ArrowRight /></Link>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
