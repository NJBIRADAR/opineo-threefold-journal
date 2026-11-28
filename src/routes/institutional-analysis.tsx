import { createFileRoute } from "@tanstack/react-router";

import { CategoryPage } from "@/components/site/CategoryPage";

export const Route = createFileRoute("/institutional-analysis")({
  validateSearch: (search: Record<string, unknown>): { topic?: string } =>
    typeof search["topic"] === "string" && search["topic"] ? { topic: search["topic"] } : {},
  head: () => ({
    meta: [
      { title: "Institutional Analysis — OPINEO INDIA" },
      { name: "description", content: "Governance Review — institutions, public policy, constitutional frameworks, recruitment, public service delivery and Centre–State relations, examined independently." },
      { property: "og:title", content: "Institutional Analysis — OPINEO INDIA" },
      { property: "og:description", content: "Governance Review — institutions, public policy, constitutional frameworks, recruitment, public service delivery and Centre–State relations, examined independently." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://opineoindia.com/institutional-analysis" }],
  }),
  component: Page,
});

function Page() {
  const { topic } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <CategoryPage
      pillarKey="institutional"
      topic={topic}
      onTopicChange={(t) => void navigate({ search: t ? { topic: t } : {}, replace: true, resetScroll: false })}
    />
  );
}
