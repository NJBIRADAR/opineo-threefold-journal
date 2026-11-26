import type { PillarKey } from "@/lib/pillars";

/** Every OPINEO output distinguishes the nature of its claims. */
export type ContentKind = "Analysis" | "Forecast" | "Constituency File" | "Explainer" | "Methods Note";

export interface ArticleSection {
  id: string;
  heading: string;
  body: string[];
  quote?: string;
}

export type Likelihood = "More likely" | "Plausible" | "Less likely";

export interface ForecastOutlook {
  horizon: string;
  confidence: "Low" | "Low to moderate" | "Moderate" | "Moderate to high";
  baseline: string;
  scenarios: { name: string; description: string; likelihood: Likelihood }[];
  indicators: string[];
  wouldChange: string;
}

export interface Article {
  slug: string;
  pillar: PillarKey;
  topic: string;
  kind: ContentKind;
  title: string;
  deck: string;
  date: string; // ISO yyyy-mm-dd
  publishedAt?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  featured?: boolean;
  series?: string;
  sections: ArticleSection[];
  assessment: string;
  outlook?: ForecastOutlook;
  glance?: { label: string; value: string }[];
  sources: string[];
}

export interface Report {
  slug: string;
  pillar: PillarKey;
  title: string;
  subtitle: string;
  summary: string;
  status: "Forthcoming" | "In preparation";
  expected: string;
  format: string;
}
