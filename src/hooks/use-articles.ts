import { queryOptions, useQuery } from "@tanstack/react-query";

import { ARTICLES } from "@/content/articles";
import type { Article } from "@/content/types";
import { listPublishedArticles } from "@/lib/published.functions";
import { ARTICLE_REFRESH_MS, mergeArticles } from "@/lib/article-feed";

export const publishedArticlesQuery = queryOptions({
  queryKey: ["published-articles"],
  queryFn: () => listPublishedArticles(),
  staleTime: 0,
  refetchInterval: ARTICLE_REFRESH_MS,
  refetchOnWindowFocus: true,
});

/** Published articles from the dashboard (built-in set was imported there); built-ins only until the first load. */
export function useAllArticles(): Article[] {
  const { data } = useQuery(publishedArticlesQuery);
  return data ? mergeArticles(data, []) : mergeArticles([], ARTICLES);
}
