import type { Article, ArticleSection, ContentKind } from "@/content/types";
import type { Database } from "@/integrations/supabase/types";
import { images } from "@/lib/media";
import { isPillarKey } from "@/lib/pillars";

export type ArticleRow = Database["public"]["Tables"]["articles"]["Row"];

export const CONTENT_KINDS: ContentKind[] = ["Analysis", "Forecast", "Constituency File", "Explainer", "Methods Note"];

export interface DraftSection {
  heading: string;
  text: string;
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
    .map((s) => ({ heading: String(s.heading ?? ""), text: String(s.text ?? "") }));
}

export function rowToArticle(row: ArticleRow): Article {
  const sections: ArticleSection[] = parseSections(row.sections)
    .filter((s) => s.heading.trim() || s.text.trim())
    .map((s, i) => ({
      id: `${slugify(s.heading) || "section"}-${i + 1}`,
      heading: s.heading.trim() || `Part ${i + 1}`,
      body: s.text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
    }));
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
  };
}
