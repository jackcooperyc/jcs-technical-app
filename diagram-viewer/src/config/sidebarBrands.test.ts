import { describe, expect, it } from "vitest";
import { assertSidebarBrandConfig, SIDEBAR_BRAND_ACCORDIONS, SIDEBAR_ECOSYSTEM_LINKS } from "./sidebarBrands";
import { getSlideDeckSection } from "./slideDecks";

describe("sidebarBrands config", () => {
  it("validates ecosystem and brand accordion slide deck references", () => {
    expect(() => assertSidebarBrandConfig()).not.toThrow();
  });

  it("includes JCS Ecosystem and UIN at the top of the sidebar", () => {
    const ids = SIDEBAR_ECOSYSTEM_LINKS.map((l) => l.brandId);
    expect(ids).toEqual(["ecosystem", "uin"]);
  });

  it("maps each brand accordion slide deck to slideDecks.ts", () => {
    for (const brand of SIDEBAR_BRAND_ACCORDIONS) {
      if (!brand.slideDeck) continue;
      expect(getSlideDeckSection(brand.slideDeck.brandId, brand.slideDeck.sectionId)).toBeDefined();
    }
  });

  it("defines four product brand accordions", () => {
    expect(SIDEBAR_BRAND_ACCORDIONS.map((b) => b.id)).toEqual(["cupr-os", "cupr", "budbook", "budbeat"]);
  });

  it("leaves CŪPR (LockBox) without a pitch deck", () => {
    const cupr = SIDEBAR_BRAND_ACCORDIONS.find((b) => b.id === "cupr");
    expect(cupr?.slideDeck).toBeUndefined();
  });
});
