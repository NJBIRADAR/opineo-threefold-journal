import type { Report } from "./types";

/**
 * Research library. No report has a published PDF yet, so none shows a download action —
 * add `file` handling only once a real, verified file exists.
 */
export const REPORTS: Report[] = [
  {
    slug: "institutional-analysis-report",
    pillar: "institutional",
    title: "Institutional Analysis",
    subtitle: "Governance, Policy & Reform",
    summary: "Examining institutions, evaluating policies and assessing governance for a stronger democracy.",
    status: "In preparation",
    expected: "2027",
    format: "PDF",
  },
  {
    slug: "political-forecasting-report",
    pillar: "political",
    title: "Political Forecasting",
    subtitle: "Strategy, Scenarios & Impact",
    summary: "Decoding political developments and anticipating future possibilities through evidence-led scenarios.",
    status: "In preparation",
    expected: "2027",
    format: "PDF",
  },
  {
    slug: "electoral-intelligence-report",
    pillar: "electoral",
    title: "Electoral Intelligence",
    subtitle: "Constituencies, Trends & Data",
    summary: "Constituency profiles, political dynamics and electoral trends — data that decodes democracy.",
    status: "In preparation",
    expected: "2027",
    format: "PDF",
  },
];
