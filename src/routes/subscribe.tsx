import { createFileRoute } from "@tanstack/react-router";

import { BrandLogo } from "@/components/site/Logo";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { PILLAR_LIST, isPillarKey, type PillarKey } from "@/lib/pillars";

export const Route = createFileRoute("/subscribe")({
  validateSearch: (search: Record<string, unknown>): { interest?: PillarKey } =>
    isPillarKey(search["interest"]) ? { interest: search["interest"] } : {},
  head: () => ({
    meta: [
      { title: "Subscribe — OPINEO INDIA Newsletter" },
      {
        name: "description",
        content: "Receive selected analysis and new research from OPINEO INDIA across Institutional Analysis, Political Forecasting and Electoral Intelligence.",
      },
      { property: "og:title", content: "Subscribe — OPINEO INDIA Newsletter" },
      { property: "og:description", content: "Selected analysis and new research updates. Independent perspectives." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SubscribePage,
});

function SubscribePage() {
  const { interest } = Route.useSearch();
  return (
    <div className="wrap grid gap-12 py-12 md:grid-cols-[1.2fr_1fr] md:gap-16 md:py-20">
      <div>
        <p className="eyebrow">Stay informed</p>
        <h1 className="mt-3 font-serif text-[2.5rem] leading-tight md:text-5xl">Subscribe to OPINEO INDIA</h1>
        <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-foreground/75">
          Receive selected analysis and new research — written with care, sourced and dated, and never partisan.
        </p>
        <div className="mt-8 max-w-lg">
          <NewsletterForm initialInterest={interest} key={interest ?? "none"} />
        </div>
      </div>
      <aside data-surface="ink" className="relative overflow-hidden rounded-md bg-ink p-8 text-ink-foreground">
        <div className="arc-lines pointer-events-none absolute inset-0 opacity-70" aria-hidden />
        <div className="relative">
          <BrandLogo tone="white" className="w-36" />
          <ul className="mt-8 space-y-5">
            {PILLAR_LIST.map((p) => (
              <li key={p.key} data-pillar={p.key} className="border-l-2 border-pillar pl-4">
                <p className="font-serif text-lg text-pillar">{p.name}</p>
                <p className="mt-1 text-sm text-ink-muted">{p.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
