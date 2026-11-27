import { createFileRoute } from "@tanstack/react-router";
import { FileText, Search } from "lucide-react";

import { ReportCard } from "@/components/site/ReportCover";
import { REPORTS } from "@/content/reports";
import { PILLAR_LIST, PILLARS, isPillarKey, type PillarKey } from "@/lib/pillars";
import { cn } from "@/lib/utils";
import { useState } from "react";

export const Route = createFileRoute("/reports")({
  validateSearch: (search: Record<string, unknown>): { pillar?: PillarKey } =>
    isPillarKey(search["pillar"]) ? { pillar: search["pillar"] } : {},
  head: () => ({
    meta: [
      { title: "Reports — OPINEO INDIA Research Library" },
      {
        name: "description",
        content: "In-depth research reports on politics, policy and governance in India, organised by editorial pillar.",
      },
      { property: "og:title", content: "Reports — OPINEO INDIA Research Library" },
      { property: "og:description", content: "In-depth reports on politics, policy and governance. Explore our research by theme." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://opineoindia.com/reports" }],
  }),
  component: ReportsPage,
});

function ReportsPage() {
  const { pillar } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const list = REPORTS.filter((r) => (!pillar || r.pillar === pillar) &&
    (!needle || `${r.title} ${r.subtitle} ${r.summary} ${PILLARS[r.pillar].name}`.toLowerCase().includes(needle)));

  return (
    <div className="wrap">
      <section className="flex flex-col gap-6 border-b py-12 md:flex-row md:items-end md:justify-between md:py-16">
        <div className="flex items-start gap-5">
          <span className="grid size-14 shrink-0 place-items-center rounded-md border border-institutional/50 bg-card text-institutional">
            <FileText className="size-7" strokeWidth={1.5} aria-hidden />
          </span>
          <div>
            <p className="eyebrow">Research Library</p>
            <h1 className="mt-2 font-serif text-5xl leading-none md:text-6xl">Reports</h1>
            <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-foreground/75">
              In-depth reports on politics, policy and governance. Explore our research by theme.
            </p>
          </div>
        </div>
        <label className="flex h-11 w-full items-center gap-2 rounded-md border bg-card px-3 md:w-72">
          <Search className="size-4 text-muted-foreground" aria-hidden />
          <span className="sr-only">Search reports</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search reports…"
            className="h-full w-full bg-transparent text-sm outline-none"
          />
        </label>
      </section>

      <div role="toolbar" aria-label="Filter reports by pillar" className="no-scrollbar flex gap-2 overflow-x-auto py-6">
        {[undefined, ...PILLAR_LIST.map((p) => p.key)].map((k) => {
          const on = k === pillar;
          return (
            <button
              key={k ?? "all"}
              type="button"
              data-pillar={k}
              aria-pressed={on}
              onClick={() => void navigate({ search: k ? { pillar: k } : {}, replace: true, resetScroll: false })}
              className={cn(
                "min-h-9 shrink-0 rounded-full border px-4 text-xs transition-colors",
                on ? (k ? "border-pillar bg-pillar text-pillar-foreground" : "border-ink bg-ink text-ink-foreground") : "bg-card hover:border-foreground/40",
              )}
            >
              {k ? PILLARS[k].name : "All"}
            </button>
          );
        })}
      </div>

      <p className="mb-8 rounded-md border bg-card px-4 py-3 text-xs leading-relaxed text-muted-foreground">
        Our first reports are in preparation. Each will be published as a verified PDF — choose “Notify me on release” to
        hear when one is available.
      </p>

      {list.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted-foreground">No reports match your search.</p>
      ) : (
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 pb-20 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
          {list.map((r) => (
            <ReportCard key={r.slug} report={r} />
          ))}
        </div>
      )}
    </div>
  );
}
