import type { Article } from "@/content/types";

// Editorial updates do not require a three-second poll; refresh once per minute.
export const ARTICLE_REFRESH_MS = 60_000;

export function mergeArticles(published: Article[], builtIn: Article[]): Article[] {
  const slugs = new Set(published.map((article) => article.slug));
  return [...published, ...builtIn.filter((article) => !slugs.has(article.slug))].sort(
    (a, b) => (b.publishedAt ?? b.date).localeCompare(a.publishedAt ?? a.date),
  );
}

export function latestArticles(articles: Article[]): Article[] {
  return mergeArticles(articles, []).slice(0, 6);
}

export function canManageArticle(authorId: string, userId: string, isAdmin: boolean): boolean {
  return isAdmin || authorId === userId;
}