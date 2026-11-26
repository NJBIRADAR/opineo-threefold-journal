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

/** Built-in articles plus everything published from the writers' dashboard, newest first. */
export function useAllArticles(): Article[] {
  const { data } = useQuery(publishedArticlesQuery);
  return mergeArticles(data ?? [], ARTICLES);
}
