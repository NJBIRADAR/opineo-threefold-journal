import { createFileRoute } from "@tanstack/react-router";

import { CategoryPage } from "@/components/site/CategoryPage";

export const Route = createFileRoute("/political-forecasting")({
  validateSearch: (search: Record<string, unknown>): { topic?: string } =>
    typeof search["topic"] === "string" && search["topic"] ? { topic: search["topic"] } : {},
  head: () => ({
    meta: [
      { title: "Political Forecasting — OPINEO INDIA" },
      { name: "description", content: "Political Lens — party strategy, leadership, alliances and evidence-based scenarios, with confidence and uncertainty stated clearly." },
      { property: "og:title", content: "Political Forecasting — OPINEO INDIA" },
      { property: "og:description", content: "Political Lens — party strategy, leadership, alliances and evidence-based scenarios, with confidence and uncertainty stated clearly." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://opineoindia.com/political-forecasting" }],
  }),
  component: Page,
});

function Page() {
  const { topic } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <CategoryPage
      pillarKey="political"
      topic={topic}
      onTopicChange={(t) => void navigate({ search: t ? { topic: t } : {}, replace: true, resetScroll: false })}
    />
  );
}
