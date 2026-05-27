import { describe, expect, it } from "vitest";
import { getBrandPage, normalizeBrandPageSelection } from "./brandPages";

describe("brandPages", () => {
  it("provides intro and ecosystem context for all four sidebar brands", () => {
    for (const id of ["cupr-os", "cupr", "budbook", "budbeat"] as const) {
      expect(getBrandPage(id, "intro")?.title).toMatch(/Intro$/);
      expect(getBrandPage(id, "ecosystem-context")?.title).toBe("Ecosystem Context");
    }
  });

  it("uses brand-specific intro titles", () => {
    expect(getBrandPage("cupr-os", "intro")?.title).toBe("CŪPR.OS Intro");
    expect(getBrandPage("budbook", "intro")?.title).toBe("BudBook Intro");
  });

  it("normalizes valid page keys only", () => {
    expect(normalizeBrandPageSelection("budbeat", "ecosystem-context")).toEqual({
      accordionId: "budbeat",
      pageKey: "ecosystem-context",
    });
    expect(normalizeBrandPageSelection("budbeat", "invalid")).toBeNull();
  });
});
