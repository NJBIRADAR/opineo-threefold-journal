import { describe, expect, it } from "vitest";

import { ARTICLES, readMinutes } from "@/content/articles";
import { REPORTS } from "@/content/reports";
import { PILLARS, PILLAR_ORDER } from "@/lib/pillars";
import { searchContent } from "@/lib/search";

describe("Editorial pillars (fixed brand decisions)", () => {
  it("keeps the three pillar names in their agreed order", () => {
    expect(PILLAR_ORDER.map((k) => PILLARS[k].name)).toEqual([
      "Institutional Analysis",
      "Political Forecasting",
      "Electoral Intelligence",
    ]);
  });

  it("maps Institutional Analysis to orange", () => {
    expect(PILLARS.institutional.colourName).toBe("Orange");
  });

  it("maps Political Forecasting to red", () => {
    expect(PILLARS.political.colourName).toBe("Red");
  });

  it("maps Electoral Intelligence to blue", () => {
    expect(PILLARS.electoral.colourName).toBe("Blue");
  });

  it("keeps the agreed series names", () => {
    expect(PILLARS.institutional.series).toBe("Governance Review");
    expect(PILLARS.political.series).toBe("Political Lens");
    expect(PILLARS.electoral.series).toBe("Constituency Files");
  });

  it("gives each pillar a seven-part framework", () => {
    for (const k of PILLAR_ORDER) expect(PILLARS[k].framework).toHaveLength(7);
  });
});

describe("Editorial rules", () => {
  it("labels every forecast article with horizon, confidence and scenarios", () => {
    const forecasts = ARTICLES.filter((a) => a.kind === "Forecast");
    expect(forecasts.length).toBeGreaterThan(0);
    for (const a of forecasts) {
      expect(a.outlook?.horizon).toBeTruthy();
      expect(a.outlook?.confidence).toBeTruthy();
      expect(a.outlook?.scenarios.length ?? 0).toBeGreaterThanOrEqual(2);
    }
  });

  it("lists at least one source on every article", () => {
    for (const a of ARTICLES) expect(a.sources.length).toBeGreaterThan(0);
  });

  it.each([
    ["institutional", "Institutional Analysis"],
    ["political", "Political Forecasting"],
    ["electoral", "Electoral Intelligence"],
  ] as const)("names the %s report after its uploaded cover", (pillar, title) => {
    expect(REPORTS.find((r) => r.pillar === pillar)?.title).toBe(title);
  });

  it("never offers a report download without a real file", () => {
    for (const r of REPORTS) expect(r).not.toHaveProperty("file");
  });

  it("uses unique article slugs", () => {
    expect(new Set(ARTICLES.map((a) => a.slug)).size).toBe(ARTICLES.length);
  });

  it("never shows a read time under 3 minutes", () => {
    const short = { ...ARTICLES[0]!, sections: [], deck: "x", assessment: "y" };
    expect(readMinutes(short)).toBe(3);
  });
});

describe("Search", () => {
  it("finds the Aland constituency file", () => {
    const r = searchContent("aland");
    expect(r[0]?.type).toBe("article");
    expect(r[0]?.type === "article" && r[0].item.slug).toBe("constituency-files-aland");
  });

  it("requires every query word to match", () => {
    expect(searchContent("karnataka zzzqqq")).toHaveLength(0);
  });

  it("ignores case and apostrophes", () => {
    const a = searchContent("INDIAS RECRUITMENT");
    expect(a.some((x) => x.type === "article" && x.item.slug === "how-fair-is-indias-recruitment-system-for-youth")).toBe(true);
  });

  it("returns reports as well as articles", () => {
    expect(searchContent("Electoral Intelligence").some((x) => x.type === "report")).toBe(true);
  });

  it("returns nothing for an empty query", () => {
    expect(searchContent("   ")).toHaveLength(0);
  });
});
