import { ChartNoAxesColumnIncreasing, Landmark, Vote, type LucideIcon } from "lucide-react";

import { images } from "@/lib/media";

/**
 * The three editorial pillars are the central taxonomy of OPINEO INDIA.
 * Names, series names and colour mapping are fixed brand decisions — do not swap or rename.
 * Each pillar drives its label, accent ([data-pillar]), logo variant, route and nav state.
 */
export type PillarKey = "institutional" | "political" | "electoral";

export interface Pillar {
  key: PillarKey;
  name: string;
  label: string; // uppercase section label
  series: string; // agreed series name
  path: "/institutional-analysis" | "/political-forecasting" | "/electoral-intelligence";
  colourName: "Orange" | "Red" | "Blue";
  short: string;
  description: string;
  strapline: string[];
  scope: string;
  topics: string[];
  icon: LucideIcon;
  banner: string;
  framework: { title: string; detail: string }[];
  signature: string;
}

export const PILLARS: Record<PillarKey, Pillar> = {
  institutional: {
    key: "institutional",
    name: "Institutional Analysis",
    label: "INSTITUTIONAL ANALYSIS",
    series: "Governance Review",
    path: "/institutional-analysis",
    colourName: "Orange",
    short: "Governance. Institutions. Policies. Reform.",
    description: "Examining institutions, policies and governance for a stronger democracy.",
    strapline: [
      "Examining institutions.",
      "Evaluating policies.",
      "Assessing governance.",
      "Insights for a stronger democracy.",
    ],
    scope:
      "Institutions, public policy, constitutional and administrative frameworks, recruitment, public service delivery, governance performance, Centre–State relations, economy and social-sector institutions.",
    topics: [
      "Governance",
      "Constitution",
      "Judiciary",
      "Centre–State Relations",
      "Public Policy",
      "Recruitment",
      "Economy & Institutions",
      "Social Sector",
    ],
    icon: Landmark,
    banner: images.bannerInstitutional,
    framework: [
      { title: "The issue", detail: "The question at stake, stated plainly." },
      { title: "Why it matters", detail: "Context and public significance." },
      {
        title: "Institutional framework",
        detail: "Constitutional, legal, administrative or regulatory setting.",
      },
      {
        title: "Analysis",
        detail: "Strengths, weaknesses, implementation gaps and competing considerations.",
      },
      { title: "Data & evidence", detail: "Statistics, comparisons, charts, sources and dates." },
      {
        title: "Recommendations",
        detail: "Practical reforms or options, clearly distinguished from findings.",
      },
      { title: "OPINEO Assessment", detail: "A concise, evidence-based takeaway." },
    ],
    signature: "The OPINEO Assessment",
  },
  political: {
    key: "political",
    name: "Political Forecasting",
    label: "POLITICAL FORECASTING",
    series: "Political Lens",
    path: "/political-forecasting",
    colourName: "Red",
    short: "Political dynamics. Strategy. Future scenarios.",
    description: "Analysing political developments and anticipating future scenarios.",
    strapline: [
      "Decoding political developments.",
      "Anticipating future possibilities.",
      "Strategy. Prediction. Impact.",
      "Insights that shape tomorrow.",
    ],
    scope:
      "Political developments, party strategy, leadership, alliances, state and national political dynamics, possible future scenarios and evidence-based predictions.",
    topics: ["Elections", "Political Parties", "Leadership", "Alliances", "State Politics", "National Politics"],
    icon: ChartNoAxesColumnIncreasing,
    banner: images.bannerPolitical,
    framework: [
      { title: "The forecast question", detail: "What we are trying to anticipate, and by when." },
      { title: "Current political situation", detail: "Where things stand today." },
      { title: "Context & baseline", detail: "The political and historical baseline." },
      { title: "Stakeholders", detail: "Key actors, their incentives and alliances." },
      { title: "Drivers & indicators", detail: "What moves the outcome, and what to watch." },
      { title: "Scenarios", detail: "Plausible alternatives, likelihood and uncertainty." },
      {
        title: "OPINEO Outlook",
        detail: "Reasoning, confidence level and conditions that could change the assessment.",
      },
    ],
    signature: "The OPINEO Outlook",
  },
  electoral: {
    key: "electoral",
    name: "Electoral Intelligence",
    label: "ELECTORAL INTELLIGENCE",
    series: "Constituency Files",
    path: "/electoral-intelligence",
    colourName: "Blue",
    short: "Constituencies. Elections. Voter trends. Data.",
    description: "Constituencies, elections, voter behaviour and data-driven insights.",
    strapline: [
      "Mapping constituencies.",
      "Reading electoral history.",
      "Tracking voter trends.",
      "Intelligence from the ground up.",
    ],
    scope:
      "Constituency profiles, electoral history, candidate landscape, voter trends, political geography, local issues, demographic/electoral data and constituency-level analysis.",
    topics: [
      "Constituency Profiles",
      "Election Analysis",
      "Voter Trends",
      "Data & Methods",
      "State Snapshots",
    ],
    icon: Vote,
    banner: images.bannerElectoral,
    framework: [
      { title: "Constituency cover", detail: "The seat or election in focus." },
      { title: "Profile & geography", detail: "Location, administrative setting and terrain." },
      { title: "Electoral history", detail: "Past results and how the seat has moved." },
      {
        title: "Voter patterns",
        detail: "Available demographic indicators, carefully sourced.",
      },
      { title: "Candidate & party landscape", detail: "Who is competing and on what basis." },
      { title: "Local issues & data", detail: "Key local concerns, data and trends." },
      {
        title: "Electoral Outlook",
        detail: "The OPINEO Assessment, with transparent caveats and methodology.",
      },
    ],
    signature: "The OPINEO Assessment",
  },
};

export const PILLAR_ORDER: PillarKey[] = ["institutional", "political", "electoral"];
export const PILLAR_LIST: Pillar[] = PILLAR_ORDER.map((k) => PILLARS[k]);

export function isPillarKey(value: unknown): value is PillarKey {
  return value === "institutional" || value === "political" || value === "electoral";
}
