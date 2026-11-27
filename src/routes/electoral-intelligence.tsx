import { createFileRoute } from "@tanstack/react-router";

import { CategoryPage } from "@/components/site/CategoryPage";

export const Route = createFileRoute("/electoral-intelligence")({
  validateSearch: (search: Record<string, unknown>): { topic?: string } =>
    typeof search["topic"] === "string" && search["topic"] ? { topic: search["topic"] } : {},
  head: () => ({
    meta: [
      { title: "Electoral Intelligence — OPINEO INDIA" },
      { name: "description", content: "Constituency Files — constituency profiles, electoral history, voter trends and transparent, data-led election analysis." },
      { property: "og:title", content: "Electoral Intelligence — OPINEO INDIA" },
      { property: "og:description", content: "Constituency Files — constituency profiles, electoral history, voter trends and transparent, data-led election analysis." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://opineoindia.com/electoral-intelligence" }],
  }),
  component: Page,
});

function Page() {
  const { topic } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <CategoryPage
      pillarKey="electoral"
      topic={topic}
      onTopicChange={(t) => void navigate({ search: t ? { topic: t } : {}, replace: true, resetScroll: false })}
    />
  );
}
