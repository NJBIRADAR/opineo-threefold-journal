import type { PillarKey } from "@/lib/pillars";

export type NavPath =
  | "/"
  | "/institutional-analysis"
  | "/political-forecasting"
  | "/electoral-intelligence"
  | "/reports"
  | "/upsc-corner"
  | "/about";

export const NAV_ITEMS: { label: string; to: NavPath; pillar?: PillarKey }[] = [
  { label: "Home", to: "/" },
  { label: "Institutional Analysis", to: "/institutional-analysis", pillar: "institutional" },
  { label: "Political Forecasting", to: "/political-forecasting", pillar: "political" },
  { label: "Electoral Intelligence", to: "/electoral-intelligence", pillar: "electoral" },
  { label: "Reports", to: "/reports" },
  { label: "OPINEO UPSC CORNER", to: "/upsc-corner" },
  { label: "About", to: "/about" },
];

export const INSTAGRAM_URL = "https://www.instagram.com/opineo.india/";
export const INSTAGRAM_HANDLE = "@opineo.india";
