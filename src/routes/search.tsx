import { createFileRoute } from "@tanstack/react-router";
import { ChevronRight, Search } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { ArticleCard } from "@/components/site/ArticleCard";
import { ReportCover } from "@/components/site/ReportCover";
import { useAllArticles } from "@/hooks/use-articles";
import { PILLARS } from "@/lib/pillars";
import { searchContent } from "@/lib/search";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";

type Tab = "articles" | "reports";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): { q?: string; type?: Tab } => {
    const out: { q?: string; type?: Tab } = {};
    if (typeof search["q"] === "string" && search["q"].trim()) out.q = search["q"];
    if (search["type"] === "articles" || search["type"] === "reports") out.type = search["type"];
    return out;
  },
  head: () => ({
    meta: [
      { title: "Search — OPINEO INDIA" },
      { name: "description", content: "Search OPINEO INDIA articles, constituency files and research reports across all three pillars." },
      { property: "og:title", content: "Search — OPINEO INDIA" },
      { property: "og:description", content: "Find articles, reports and analysis across our three themes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SearchPage,
});

const SUGGESTIONS = ["Karnataka", "Judiciary", "Recruitment", "Turnout", "Alliances", "Aland"];

function SearchPage() {
  const { q, type } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [value, setValue] = useState(q ?? "");
  useEffect(() => setValue(q ?? ""), [q]);

  const allArticles = useAllArticles();
  const results = q ? searchContent(q, allArticles) : [];
  const articles = results.filter((r) => r.type === "article");
  const reports = results.filter((r) => r.type === "report");
  const shown = type === "articles" ? articles : type === "reports" ? reports : results;

  function submit(e: FormEvent) {
    e.preventDefault();
    const query = value.trim();
    void navigate({ search: query ? { q: query } : {}, replace: true });
  }

  const tabs: { key: Tab | undefined; label: string; count: number }[] = [
    { key: undefined, label: "All", count: results.length },
    { key: "articles", label: "Articles", count: articles.length },
    { key: "reports", label: "Reports", count: reports.length },
  ];

  return (
    <div className="wrap max-w-[1000px] py-12 md:py-16">
      <p className="eyebrow">Explore the archive</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Search OPINEO</h1>
      <form onSubmit={submit} role="search" className="mt-6 flex gap-2">
        <label className="flex h-12 flex-1 items-center gap-3 rounded-md border bg-card px-4 focus-within:border-foreground/50">
          <Search className="size-5 text-muted-foreground" aria-hidden />
          <span className="sr-only">Search articles, topics or reports</span>
          <input
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Search articles, topics or reports…"
            className="h-full w-full bg-transparent text-[0.9375rem] outline-none"
          />
        </label>
        <button type="submit" className="h-12 rounded-md bg-ink px-5 text-sm text-ink-foreground hover:bg-ink/85">
          Search
        </button>
      </form>

      {!q ? (
        <div className="mt-10">
          <p className="text-sm text-muted-foreground">Try a topic:</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <Link
                key={s}
                to="/search"
                search={{ q: s }}
                className="rounded-full border bg-card px-4 py-2 text-xs hover:border-foreground/40"
              >
                {s}
              </Link>
            ))}
          </div>
          <h2 className="accent-rule mt-12 font-serif text-2xl">Latest analysis</h2>
          <div className="mt-2">
            {allArticles.slice(0, 5).map((a) => (
              <ArticleCard key={a.slug} article={a} variant="row" />
            ))}
          </div>
        </div>
      ) : (
        <>
          <div role="tablist" aria-label="Result type" className="mt-8 flex gap-2 border-b pb-4">
            {tabs.map((t) => {
              const on = t.key === type;
              return (
                <button
                  key={t.label}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => void navigate({ search: { q, ...(t.key ? { type: t.key } : {}) }, replace: true, resetScroll: false })}
                  className={cn(
                    "min-h-9 rounded-full border px-4 text-xs transition-colors",
                    on ? "border-ink bg-ink text-ink-foreground" : "bg-card hover:border-foreground/40",
                  )}
                >
                  {t.label} ({t.count})
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-muted-foreground" aria-live="polite">
            {shown.length} result{shown.length === 1 ? "" : "s"} for “{q}”
          </p>
          {shown.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted-foreground">
              No matches. Try a broader term such as “election”, “Karnataka” or “judiciary”.
            </p>
          ) : (
            <div>
              {shown.map((r) =>
                r.type === "article" ? (
                  <ArticleCard key={r.item.slug} article={r.item} variant="row" />
                ) : (
                  <Link
                    key={r.item.slug}
                    to="/reports"
                    search={{ pillar: r.item.pillar }}
                    data-pillar={r.item.pillar}
                    className="group grid grid-cols-[72px_1fr_auto] items-center gap-4 border-b py-5 sm:grid-cols-[96px_1fr_auto] sm:gap-6"
                  >
                    <ReportCover report={r.item} />
                    <div>
                      <p className="font-serif text-lg leading-snug group-hover:underline sm:text-xl">
                        {r.item.title}: {r.item.subtitle}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        <span className="label-caps text-[0.625rem] text-pillar-text">{PILLARS[r.item.pillar].name}</span>
                        <span aria-hidden className="mx-2 text-border">
                          |
                        </span>
                        Report · {r.item.status}
                      </p>
                      <p className="mt-1 hidden text-sm text-muted-foreground sm:block">{r.item.summary}</p>
                    </div>
                    <ChevronRight className="size-5 text-pillar" aria-hidden />
                  </Link>
                ),
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
