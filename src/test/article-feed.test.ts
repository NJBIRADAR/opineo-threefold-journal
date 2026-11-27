import { describe, expect, it, vi } from "vitest";
import type { Article } from "@/content/types";
import { ARTICLE_REFRESH_MS, canManageArticle, latestArticles, mergeArticles } from "@/lib/article-feed";
import { publishedArticlesQuery } from "@/hooks/use-articles";

vi.mock("@/lib/published.functions", () => ({ listPublishedArticles: vi.fn().mockResolvedValue([]) }));

function article(slug: string, pillar: Article["pillar"], publishedAt: string, featured = false): Article {
  return { slug, pillar, publishedAt, featured, date: publishedAt.slice(0, 10), topic: "", kind: "Analysis", title: slug, deck: "", image: "", imageAlt: "", sections: [], assessment: "", sources: [] };
}

describe("Live homepage articles", () => {
  it("checks for publication updates once per minute", () => {
    expect(ARTICLE_REFRESH_MS).toBe(60_000);
    expect(publishedArticlesQuery.refetchInterval).toBe(60_000);
  });
  it.each(["institutional", "political", "electoral"] as const)("puts a newly published %s article first, even when featured", (pillar) => {
    const older = article("earlier", "institutional", "2026-11-26T10:00:00Z");
    const newest = article("new", pillar, "2026-11-26T10:00:03Z", true);
    expect(latestArticles([older, newest]).map((a) => a.slug)).toEqual(["new", "earlier"]);
  });
  it("uses the dashboard copy instead of duplicating a built-in article", () => {
    expect(mergeArticles([article("same", "political", "2026-11-26T10:00:03Z", true)], [article("same", "political", "2026-11-25T10:00:00Z")])).toHaveLength(1);
  });
});

describe("Dashboard featuring permissions", () => {
  it("allows an author to feature their own article", () => {
    expect(canManageArticle("author", "author", false)).toBe(true);
  });
  it("allows an admin to feature another author's article", () => {
    expect(canManageArticle("author", "admin", true)).toBe(true);
  });
  it("does not allow another writer to feature an article", () => {
    expect(canManageArticle("author", "other-writer", false)).toBe(false);
  });
});