import { describe, expect, it } from "vitest";

import { rowToArticle, type ArticleRow } from "@/lib/article-row";

const base = {
  id: "1", slug: "s", pillar: "political", topic: "T", kind: "Forecast", title: "Hello", deck: "d",
  image_url: null, image_alt: "", assessment: "a", sources: ["ECI"], status: "published",
  published_at: "2026-11-20T10:00:00Z", author_id: "u", created_at: "2026-11-01T00:00:00Z", updated_at: "2026-11-20T00:00:00Z",
  sections: [{ heading: "Context", text: "Para one.\n\nPara two." }, { heading: "", text: "" }],
  featured: false,
} as unknown as ArticleRow;

describe("Dashboard articles on the public site", () => {
  it("splits section text into paragraphs on blank lines and drops empty sections", () => {
    const a = rowToArticle(base);
    expect(a.sections).toHaveLength(1);
    expect(a.sections[0]?.body).toEqual(["Para one.", "Para two."]);
  });
  it("dates the article by its publish date", () => {
    expect(rowToArticle(base).date).toBe("2026-11-20");
  });
  it("keeps the saved featured choice and exact publication time", () => {
    const article = rowToArticle({ ...base, featured: true });
    expect(article.featured).toBe(true);
    expect(article.publishedAt).toBe("2026-11-20T10:00:00Z");
    expect(rowToArticle(base).featured).toBe(false);
  });
});
