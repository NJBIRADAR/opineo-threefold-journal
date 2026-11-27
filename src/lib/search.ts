import { ARTICLES } from "@/content/articles";
import { REPORTS } from "@/content/reports";
import type { Article, Report } from "@/content/types";
import { PILLARS } from "@/lib/pillars";

export type SearchResult =
  | { type: "article"; item: Article; score: number }
  | { type: "report"; item: Report; score: number };

function normalise(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’'`.]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function scoreFields(terms: string[], fields: { text: string; weight: number }[]): number {
  let total = 0;
  for (const term of terms) {
    let best = 0;
    for (const f of fields) {
      if (f.text.includes(term)) best = Math.max(best, f.weight);
    }
    // Reward each matched term, but do not discard a useful result merely
    // because one query word is absent from the article text.
    if (best > 0) total += best;
  }
  return total;
}

/** Search articles and reports. Results are ranked by the query terms they match; titles weigh most. */
export function searchContent(query: string, articles: Article[] = ARTICLES): SearchResult[] {
  const terms = normalise(query).split(" ").filter((t) => t.length > 0);
  if (terms.length === 0) return [];

  const results: SearchResult[] = [];

  for (const a of articles) {
    const score = scoreFields(terms, [
      { text: normalise(a.title), weight: 5 },
      { text: normalise(`${a.topic} ${PILLARS[a.pillar].name} ${a.kind} ${a.series ?? ""}`), weight: 3 },
      { text: normalise(a.deck), weight: 2 },
      { text: normalise(a.sections.flatMap((s) => [s.heading, ...s.body]).join(" ") + " " + a.assessment), weight: 1 },
    ]);
    if (score > 0) results.push({ type: "article", item: a, score });
  }

  for (const r of REPORTS) {
    const score = scoreFields(terms, [
      { text: normalise(`${r.title} ${r.subtitle}`), weight: 5 },
      { text: normalise(`${PILLARS[r.pillar].name} report`), weight: 3 },
      { text: normalise(r.summary), weight: 2 },
    ]);
    if (score > 0) results.push({ type: "report", item: r, score });
  }

  return results.sort((x, y) => {
    if (y.score !== x.score) return y.score - x.score;
    const dx = x.type === "article" ? x.item.date : "";
    const dy = y.type === "article" ? y.item.date : "";
    return dy.localeCompare(dx);
  });
}
