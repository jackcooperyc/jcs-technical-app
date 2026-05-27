import { describe, expect, it } from "vitest";
import { ARCHITECTURE_DIAGRAMS } from "../architecture/diagramSource";
import { defaultSlideDeckSelection } from "../config/slideDecks";
import { flattenToc, resolveTocRoute } from "../content/masterToc";
import { parseHashSearchString, resolveHashToRouteFields, serializeAppHash } from "./appHash";

const emptyRouteTail = {
  slidesBrandId: null as string | null,
  slidesSectionId: null as string | null,
  brandNavId: null as string | null,
  brandPageKey: null as string | null,
};

describe("appHash", () => {
  it("round-trips a markdown doc with anchor", () => {
    const fields = {
      docId: "ecosystem",
      anchor: "executive-summary",
      diagramId: null,
      sourceSubsectionId: null,
      ...emptyRouteTail,
    };
    const encoded = serializeAppHash(fields);
    expect(resolveHashToRouteFields(parseHashSearchString(`#${encoded}`))).toEqual(fields);
  });

  it("round-trips architecture with diagram id", () => {
    const diagramId = ARCHITECTURE_DIAGRAMS[0].id;
    const fields = {
      docId: "architecture",
      anchor: null,
      diagramId,
      sourceSubsectionId: null,
      ...emptyRouteTail,
    };
    const encoded = serializeAppHash(fields);
    expect(resolveHashToRouteFields(parseHashSearchString(`#${encoded}`))).toEqual(fields);
  });

  it("round-trips slide-decks using sd index (no deck= or slidesBrand in URL)", () => {
    const fields = {
      docId: "slide-decks",
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: "budbook",
      slidesSectionId: "budbook-pitch-deck",
      brandNavId: null,
      brandPageKey: null,
    };
    const encoded = serializeAppHash(fields);
    expect(encoded).toMatch(/(^|&)sd=1(&|$)/);
    expect(encoded).toMatch(/(^|&)si=1(&|$)/);
    expect(encoded).not.toContain("slidesBrand");
    expect(encoded).not.toContain("deck=");
    expect(resolveHashToRouteFields(parseHashSearchString(`#${encoded}`))).toEqual(fields);
  });

  it("round-trips slide-decks for BudBeat via sd index", () => {
    const fields = {
      docId: "slide-decks",
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: "budbeat",
      slidesSectionId: "budbeat-pitch-deck",
      brandNavId: null,
      brandPageKey: null,
    };
    const encoded = serializeAppHash(fields);
    expect(encoded).toMatch(/(^|&)sd=2(&|$)/);
    expect(encoded).toMatch(/(^|&)si=2(&|$)/);
    expect(resolveHashToRouteFields(parseHashSearchString(`#${encoded}`))).toEqual(fields);
  });

  it("round-trips slide-decks for CŪPR.OS via sd index", () => {
    const fields = {
      docId: "slide-decks",
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: "cupros",
      slidesSectionId: "cupros-pitch-deck",
      brandNavId: null,
      brandPageKey: null,
    };
    const encoded = serializeAppHash(fields);
    expect(encoded).toMatch(/(^|&)sd=3(&|$)/);
    expect(encoded).toMatch(/(^|&)si=3(&|$)/);
    expect(resolveHashToRouteFields(parseHashSearchString(`#${encoded}`))).toEqual(fields);
  });

  it("round-trips slide-decks for Unified Inventory Network via sd index", () => {
    const fields = {
      docId: "slide-decks",
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: "uin",
      slidesSectionId: "uin-pitch",
      brandNavId: null,
      brandPageKey: null,
    };
    const encoded = serializeAppHash(fields);
    expect(encoded).toMatch(/(^|&)sd=4(&|$)/);
    expect(encoded).toMatch(/(^|&)si=4(&|$)/);
    expect(resolveHashToRouteFields(parseHashSearchString(`#${encoded}`))).toEqual(fields);
  });

  it("parses slide-decks from si alone when sd is missing", () => {
    const legacy = new URLSearchParams({ doc: "slide-decks", si: "3" }).toString();
    expect(resolveHashToRouteFields(parseHashSearchString(`#${legacy}`))).toEqual({
      docId: "slide-decks",
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: "cupros",
      slidesSectionId: "cupros-pitch-deck",
      brandNavId: null,
      brandPageKey: null,
    });
  });

  it("parses numeric deck= index for slide-decks", () => {
    const legacy = new URLSearchParams({ doc: "slide-decks", deck: "3" }).toString();
    expect(resolveHashToRouteFields(parseHashSearchString(`#${legacy}`))).toEqual({
      docId: "slide-decks",
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: "cupros",
      slidesSectionId: "cupros-pitch-deck",
      brandNavId: null,
      brandPageKey: null,
    });
  });

  it("normalizes legacy slidesBrand cupr-os to CŪPR.OS deck", () => {
    expect(
      resolveHashToRouteFields(
        parseHashSearchString(
          `#${new URLSearchParams({
            doc: "slide-decks",
            slidesBrand: "cupr-os",
            slidesSection: "cupros-pitch-deck",
          }).toString()}`,
        ),
      ),
    ).toEqual({
      docId: "slide-decks",
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: "cupros",
      slidesSectionId: "cupros-pitch-deck",
      brandNavId: null,
      brandPageKey: null,
    });
  });

  it("still parses legacy slide-decks hash with deck=budbook", () => {
    const legacy = new URLSearchParams({
      doc: "slide-decks",
      deck: "budbook",
    }).toString();
    expect(resolveHashToRouteFields(parseHashSearchString(`#${legacy}`))).toEqual({
      docId: "slide-decks",
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: "budbook",
      slidesSectionId: "budbook-pitch-deck",
      brandNavId: null,
      brandPageKey: null,
    });
  });

  it("still parses legacy slide-decks hash with slidesBrand and slidesSection", () => {
    const legacy = new URLSearchParams({
      doc: "slide-decks",
      slidesBrand: "budbeat",
      slidesSection: "budbeat-pitch-deck",
    }).toString();
    expect(resolveHashToRouteFields(parseHashSearchString(`#${legacy}`))).toEqual({
      docId: "slide-decks",
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: "budbeat",
      slidesSectionId: "budbeat-pitch-deck",
      brandNavId: null,
      brandPageKey: null,
    });
  });

  it("normalizes invalid slide-deck ids to ecosystem default", () => {
    const def = defaultSlideDeckSelection();
    expect(
      resolveHashToRouteFields(
        parseHashSearchString(
          `#${new URLSearchParams({
            doc: "slide-decks",
            slidesBrand: "unknown-brand",
            slidesSection: "nope",
          }).toString()}`,
        ),
      ),
    ).toEqual({
      docId: "slide-decks",
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: def.brandId,
      slidesSectionId: def.sectionId,
      brandNavId: null,
      brandPageKey: null,
    });
  });

  it("round-trips brand-pages with brand and page params", () => {
    const fields = {
      docId: "brand-pages",
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: null,
      slidesSectionId: null,
      brandNavId: "budbook",
      brandPageKey: "intro",
    };
    const encoded = serializeAppHash(fields);
    expect(encoded).toContain("brand=budbook");
    expect(encoded).toContain("page=intro");
    expect(resolveHashToRouteFields(parseHashSearchString(`#${encoded}`))).toEqual(fields);
  });

  it("prefers subsection id over loose doc parameters", () => {
    const subsection = flattenToc().find((s) => s.number === "1.1")!;
    const expected = resolveTocRoute(subsection);
    const bogus = serializeAppHash({
      docId: "readme",
      anchor: "wrong",
      diagramId: null,
      sourceSubsectionId: subsection.id,
      slidesBrandId: "budbeat",
      slidesSectionId: "live-media",
      brandNavId: "cupr-os",
      brandPageKey: "intro",
    });
    const parsed = resolveHashToRouteFields(parseHashSearchString(`#${bogus}`));
    expect(parsed).not.toBeNull();
    expect(parsed!.docId).toBe(expected.docId);
    expect(parsed!.sourceSubsectionId).toBe(subsection.id);
    expect(parsed!.slidesBrandId).toBeNull();
    expect(parsed!.slidesSectionId).toBeNull();
    expect(parsed!.brandNavId).toBeNull();
    expect(parsed!.brandPageKey).toBeNull();
  });

  it("returns null for unknown doc ids", () => {
    expect(resolveHashToRouteFields({ doc: "nope" })).toBeNull();
  });

  it("strips invalid architecture diagram ids", () => {
    expect(
      resolveHashToRouteFields(
        parseHashSearchString(
          `#${new URLSearchParams({ doc: "architecture", diagram: "fake-id" }).toString()}`,
        ),
      ),
    ).toEqual({
      docId: "architecture",
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      ...emptyRouteTail,
    });
  });
});
