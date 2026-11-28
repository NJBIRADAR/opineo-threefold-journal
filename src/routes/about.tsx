import { Link, createFileRoute } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

import { BrandLogo } from "@/components/site/Logo";
import { PageHero } from "@/components/site/PageHero";
import { PillarIcon } from "@/components/site/PillarMark";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/components/site/nav";
import { Button } from "@/components/ui/button";
import { images } from "@/lib/media";
import { PILLAR_LIST } from "@/lib/pillars";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About OPINEO INDIA — Independent Perspectives" },
      {
        name: "description",
        content:
          "OPINEO INDIA is an independent, non-partisan platform decoding politics and policy through institutional analysis, political forecasting and electoral intelligence.",
      },
      { property: "og:title", content: "About OPINEO INDIA — Independent Perspectives" },
      { property: "og:description", content: "Decoding Politics & Policy. For a more informed India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://opineoindia.com/about" }],
  }),
  component: AboutPage,
});

const VALUES = [
  { pillar: "institutional" as const, title: "Evidence-based analysis", text: "Rooted in data, law and grounded reality." },
  { pillar: "political" as const, title: "Non-partisan approach", text: "Focused on analysis, not propaganda." },
  { pillar: "electoral" as const, title: "India-centric perspective", text: "Connecting national developments with local realities — India & Beyond." },
];

function AboutPage() {
  return (
    <>
      <PageHero image={images.aboutIndiaGate} imageWidth="md:w-[58%]">
        <div className="max-w-xl">
          <p className="eyebrow">Who we are</p>
          <h1 className="mt-4 font-serif text-[2.75rem] leading-[1.02] md:text-6xl">About OPINEO INDIA</h1>
          <p className="mt-4 font-serif text-xl text-foreground/75">Decoding Politics &amp; Policy. For a more informed India.</p>
          <p className="mt-6 max-w-lg text-[0.9375rem] leading-relaxed text-foreground/80">
            OPINEO INDIA is an independent platform for political and policy analysis, institutional research and
            electoral intelligence. We aim to explain institutions, examine evidence and make clearly reasoned
            assessments — simplifying complex developments without reducing them to slogans.
          </p>
        </div>
      </PageHero>

      <div className="wrap">
        <section className="grid gap-10 py-14 md:grid-cols-[1fr_1.2fr] md:gap-16 md:py-20">
          <div className="flex flex-col items-start">
            <div data-surface="ink" className="w-full max-w-sm rounded-md bg-ink p-8">
              <BrandLogo tone="white" className="mx-auto w-48" />
              <div className="mt-8 space-y-1 border-t border-ink-border pt-6 text-center text-sm text-ink-foreground">
                <p className="font-serif text-lg">Decoding Politics &amp; Policy</p>
                <p className="text-ink-muted">Institutional Analysis | Political Forecasting | Electoral Intelligence</p>
                <p className="text-ink-muted">India &amp; Beyond</p>
                <p className="text-ink-muted">Independent Perspectives</p>
              </div>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <Instagram className="size-4" aria-hidden /> Follow {INSTAGRAM_HANDLE}
            </a>
          </div>
          <div>
            <h2 className="accent-rule font-serif text-3xl md:text-4xl">Analysis beyond the headlines.</h2>
            <div className="prose-editorial mt-6 text-base md:text-[1.0625rem]">
              <p>
                We are not a personality-led page, a partisan campaign or a news aggregator. OPINEO INDIA interprets
                developments, explains institutions, examines evidence and makes clearly reasoned assessments.
              </p>
              <p>
                Our voice is measured, informed and precise. We avoid sensationalism and unsupported certainty: a forecast
                is labelled as a forecast, an assessment shows its reasoning, and data is sourced and dated.
              </p>
            </div>
            <ul className="mt-8 space-y-5">
              {VALUES.map((v) => (
                <li key={v.title} className="flex items-start gap-4">
                  <PillarIcon pillar={v.pillar} className="rounded-full" />
                  <div>
                    <p className="font-serif text-lg">{v.title}</p>
                    <p className="text-sm text-muted-foreground">{v.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t py-14 md:py-16">
          <h2 className="accent-rule font-serif text-3xl">Three editorial pillars</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {PILLAR_LIST.map((p) => (
              <Link
                key={p.key}
                to={p.path}
                data-pillar={p.key}
                className="group flex flex-col rounded-md border border-t-2 border-t-pillar bg-card p-6 transition-shadow hover:shadow-lift"
              >
                <PillarIcon pillar={p.key} size="sm" />
                <p className="label-caps mt-5 text-[0.625rem] text-muted-foreground">{p.series}</p>
                <h3 className="mt-1 font-serif text-2xl text-pillar-text group-hover:underline">{p.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.scope}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="pb-16 md:pb-20">
          <figure className="mx-auto max-w-3xl rounded-md border bg-card px-6 py-10 text-center md:px-12">
            <blockquote className="font-serif text-2xl italic leading-snug md:text-3xl">
              “A more informed public leads to a stronger democracy.”
            </blockquote>
            <figcaption className="mt-5 text-xs tracking-[0.2em] text-muted-foreground uppercase">— OPINEO INDIA</figcaption>
          </figure>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild variant="ink" size="lg">
              <Link to="/editorial-standards">Our editorial standards</Link>
            </Button>
            <Button asChild variant="paper" size="lg">
              <Link to="/subscribe">Subscribe</Link>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
