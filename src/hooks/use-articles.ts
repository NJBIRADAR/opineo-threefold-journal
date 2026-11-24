import { queryOptions, useQuery } from "@tanstack/react-query";

import { ARTICLES } from "@/content/articles";
import type { Article } from "@/content/types";
import { listPublishedArticles } from "@/lib/published.functions";

export const publishedArticlesQuery = queryOptions({
  queryKey: ["published-articles"],
  queryFn: () => listPublishedArticles(),
  staleTime: 60_000,
});

/** Built-in articles plus everything published from the writers' dashboard, newest first. */
export function useAllArticles(): Article[] {
  const { data } = useQuery(publishedArticlesQuery);
  const dbSlugs = new Set((data ?? []).map((a) => a.slug));
  return [...(data ?? []), ...ARTICLES.filter((a) => !dbSlugs.has(a.slug))].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}
