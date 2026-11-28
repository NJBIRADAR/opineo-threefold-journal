import { createFileRoute } from "@tanstack/react-router";

import { CLAIM_TYPES } from "@/components/site/StandardsStrip";

export const Route = createFileRoute("/editorial-standards")({
  head: () => ({
    meta: [
      { title: "Editorial Standards — OPINEO INDIA" },
      {
        name: "description",
        content: "How OPINEO INDIA researches, sources, forecasts and corrects: fact, analysis, assessment, forecast and recommendation, clearly distinguished.",
      },
      { property: "og:title", content: "Editorial Standards — OPINEO INDIA" },
      { property: "og:description", content: "Evidence-led, non-partisan research standards behind every OPINEO output." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://opineoindia.com/editorial-standards" }],
  }),
  component: StandardsPage,
});

const WORKFLOW = [
  "Define the question and the relevant pillar.",
  "Gather primary and official sources first: laws, government documents, election data, budgets, reports, court records, institutional publications and datasets.",
  "Cross-check material claims against independent credible sources.",
  "Record publication date, data period, geography, definitions and methodology.",
  "Separate evidence from inference; show limitations and missing data.",
  "Draft the analysis, then fact-check names, numbers, dates, quotations and claims.",
  "Add citations and source notes in a consistent format.",
  "Review for partisan framing, unsupported causality, overconfident predictions and misleading visualisation.",
];

const DATA_RULES = [
  "Every chart carries a title, units, time period, source and a note on any exclusions or methodology.",
  "Scales are consistent; axes are never truncated to exaggerate differences.",
  "Demographic, caste or religious categories are never used as a proxy for an individual voter’s preference.",
  "We do not imply polling or proprietary fieldwork that has not been conducted.",
];

const FORECAST_RULES = [
  "State the forecast horizon, baseline, key assumptions, scenario definitions and confidence level.",
  "Explain what evidence would change the forecast.",
  "Never present a single outcome as inevitable.",
  "Clearly label any speculative or illustrative scenario.",
];

function StandardsPage() {
  return (
    <div className="wrap max-w-[900px] py-12 md:py-20">
      <p className="eyebrow">Editorial & research standards</p>
      <h1 className="mt-3 font-serif text-[2.5rem] leading-tight md:text-5xl">How we work</h1>
      <p className="mt-5 font-serif text-xl leading-relaxed text-foreground/75">
        Measured, informed, precise and non-partisan. Every OPINEO output distinguishes the nature of its claims.
      </p>

      <section className="mt-12">
        <h2 className="accent-rule font-serif text-2xl md:text-3xl">Five kinds of claim</h2>
        <dl className="mt-6 divide-y rounded-md border bg-card">
          {CLAIM_TYPES.map((c) => (
            <div key={c.term} className="grid gap-1 px-5 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
              <dt className="font-serif text-lg">{c.term}</dt>
              <dd className="text-sm leading-relaxed text-muted-foreground">{c.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-14">
        <h2 className="accent-rule font-serif text-2xl md:text-3xl">Research workflow</h2>
        <ol className="mt-6 space-y-4">
          {WORKFLOW.map((step, i) => (
            <li key={step} className="flex gap-4">
              <span className="font-serif text-2xl leading-none text-pillar-text tabular-nums">{i + 1}</span>
              <p className="pt-1 text-[0.9375rem] leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <section data-pillar="electoral" className="rounded-md border border-t-2 border-t-pillar bg-card p-6">
          <h2 className="font-serif text-2xl">Data &amp; chart rules</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed">
            {DATA_RULES.map((r) => (
              <li key={r} className="flex gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-pillar" aria-hidden />
                {r}
              </li>
            ))}
          </ul>
        </section>
        <section data-pillar="political" className="rounded-md border border-t-2 border-t-pillar bg-card p-6">
          <h2 className="font-serif text-2xl">Forecasting guardrails</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed">
            {FORECAST_RULES.map((r) => (
              <li key={r} className="flex gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-pillar" aria-hidden />
                {r}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-14 rounded-md bg-muted p-6 md:p-8">
        <h2 className="font-serif text-2xl">Corrections</h2>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-foreground/80">
          When we get something wrong, we correct it openly. Corrections are noted at the foot of the article with the
          date of the change and a description of what was corrected.
        </p>
      </section>
    </div>
  );
}
