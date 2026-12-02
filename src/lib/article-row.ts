import type { Article, ArticleSection, ContentKind, ForecastOutlook, Likelihood } from "@/content/types";
import type { Database } from "@/integrations/supabase/types";
import { images } from "@/lib/media";
import { isPillarKey } from "@/lib/pillars";

export type ArticleRow = Database["public"]["Tables"]["articles"]["Row"];

export const CONTENT_KINDS: ContentKind[] = ["Analysis", "Forecast", "Constituency File", "Explainer", "Methods Note"];

export interface DraftSection {
  heading: string;
  text: string;
  quote?: string;
}

export const LIKELIHOODS: Likelihood[] = ["More likely", "Plausible", "Less likely"];
export const CONFIDENCE_LEVELS: ForecastOutlook["confidence"][] = ["Low", "Low to moderate", "Moderate", "Moderate to high"];
export const SCENARIO_NAMES = ["Consolidation", "Contested equilibrium", "Erosion"] as const;
export const GLANCE_LABELS = ["State", "District", "Region", "Series"] as const;

/** Political Forecasting uses the OPINEO Outlook framework. */
export const usesOutlook = (pillar: string) => pillar === "political";
/** Electoral Intelligence constituency profiles open with At a Glance. */
export const usesGlance = (pillar: string, topic: string) => pillar === "electoral" && topic === "Constituency Profiles";

const str = (v: unknown) => (typeof v === "string" ? v : "");

export function parseOutlook(raw: unknown): ForecastOutlook | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const o = raw as Record<string, unknown>;
  const scen = Array.isArray(o["scenarios"]) ? (o["scenarios"] as Record<string, unknown>[]) : [];
  const conf = str(o["confidence"]) as ForecastOutlook["confidence"];
  const out: ForecastOutlook = {
    horizon: str(o["horizon"]),
    confidence: CONFIDENCE_LEVELS.includes(conf) ? conf : "Low to moderate",
    baseline: str(o["baseline"]),
    scenarios: scen.map((x) => {
      const l = str(x?.["likelihood"]) as Likelihood;
      return { name: str(x?.["name"]), description: str(x?.["description"]), likelihood: LIKELIHOODS.includes(l) ? l : "Plausible" };
    }),
    indicators: Array.isArray(o["indicators"]) ? (o["indicators"] as unknown[]).map(str).filter(Boolean) : [],
    wouldChange: str(o["wouldChange"]),
  };
  return out;
}

export function parseGlance(raw: unknown): { label: string; value: string }[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  return raw.map((g) => ({ label: str(g?.label), value: str(g?.value) }));
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function parseSections(raw: unknown): DraftSection[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((s): s is { heading?: unknown; text?: unknown } => typeof s === "object" && s !== null)
    .map((s) => ({ heading: String(s.heading ?? ""), text: String(s.text ?? ""), ...(typeof (s as { quote?: unknown }).quote === "string" && (s as { quote: string }).quote ? { quote: (s as { quote: string }).quote } : {}) }));
}

export function rowToArticle(row: ArticleRow): Article {
  const sections: ArticleSection[] = parseSections(row.sections)
    .filter((s) => s.heading.trim() || s.text.trim())
    .map((s, i) => ({
      id: `${slugify(s.heading) || "section"}-${i + 1}`,
      heading: s.heading.trim() || `Part ${i + 1}`,
      body: s.text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
      ...(s.quote?.trim() ? { quote: s.quote.trim() } : {}),
    }));
  const outlook = usesOutlook(row.pillar) ? parseOutlook(row.outlook) : undefined;
  const glance = usesGlance(row.pillar, row.topic) ? parseGlance(row.glance)?.filter((g) => g.value.trim()) : undefined;
  return {
    slug: row.slug,
    pillar: isPillarKey(row.pillar) ? row.pillar : "institutional",
    topic: row.topic,
    kind: (CONTENT_KINDS as string[]).includes(row.kind) ? (row.kind as ContentKind) : "Analysis",
    title: row.title,
    deck: row.deck,
    date: (row.published_at ?? row.created_at).slice(0, 10),
    publishedAt: row.published_at ?? row.created_at,
    featured: row.featured,
    image: row.image_url || images.heroParliament,
    imageAlt: row.image_alt || row.title,
    sections,
    assessment: row.assessment,
    sources: row.sources,
    ...(outlook && (outlook.horizon || outlook.baseline || outlook.scenarios.some((x) => x.description)) ? { outlook } : {}),
    ...(glance && glance.length ? { glance } : {}),
    ...(row.series ? { series: row.series } : {}),
    ...(row.image_position ? { imagePosition: row.image_position } : {}),
  };
}
