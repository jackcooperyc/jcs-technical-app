import { ARCHITECTURE_DIAGRAMS } from "../architecture/diagramSource";
import { DOCS } from "../content/docs";
import {
  normalizeSlideDeckSelection,
  slideDeckIndexFromSelection,
  slideDeckSelectionFromIndex,
  slideDeckSelectionFromSlug,
  slideDeckSlugFromSelection,
} from "../config/slideDecks";
import { normalizeBrandPageSelection } from "../content/brandPages";
import { flattenToc, resolveTocRoute } from "../content/masterToc";

const DOC_IDS = new Set(DOCS.map((doc) => doc.id));
const DIAGRAM_IDS = new Set(ARCHITECTURE_DIAGRAMS.map((diagram) => diagram.id));

export type HashRouteFields = {
  docId: string;
  anchor: string | null;
  diagramId: string | null;
  sourceSubsectionId: string | null;
  slidesBrandId: string | null;
  slidesSectionId: string | null;
  brandNavId: string | null;
  brandPageKey: string | null;
};

export function parseHashSearchString(hash: string): Record<string, string> {
  const trimmed = hash.replace(/^#/, "").trim();
  if (!trimmed) return {};
  const params = new URLSearchParams(trimmed);
  const out: Record<string, string> = {};
  for (const [key, value] of params.entries()) {
    if (value) out[key] = value;
  }
  return out;
}

export function serializeAppHash(fields: HashRouteFields): string {
  const params = new URLSearchParams();
  params.set("doc", fields.docId);
  if (fields.anchor) params.set("anchor", fields.anchor);
  if (fields.diagramId) params.set("diagram", fields.diagramId);
  if (fields.sourceSubsectionId) params.set("sub", fields.sourceSubsectionId);
  if (fields.docId === "brand-pages" && fields.brandNavId && fields.brandPageKey) {
    params.set("brand", fields.brandNavId);
    params.set("page", fields.brandPageKey);
  }
  if (fields.docId === "slide-decks" && fields.slidesBrandId && fields.slidesSectionId) {
    const ix = slideDeckIndexFromSelection(fields.slidesBrandId, fields.slidesSectionId);
    if (ix !== null) {
      params.set("sd", String(ix));
      params.set("si", String(ix));
    } else {
      const deckSlug = slideDeckSlugFromSelection(fields.slidesBrandId, fields.slidesSectionId);
      if (deckSlug) {
        params.set("deck", deckSlug);
      } else {
        params.set("slidesBrand", fields.slidesBrandId);
        params.set("slidesSection", fields.slidesSectionId);
      }
    }
  }
  return params.toString();
}

/** Resolve hash query fields into viewer selection (subsection wins over loose doc fields). */
export function resolveHashToRouteFields(params: Record<string, string>): HashRouteFields | null {
  const subId = params.sub;
  if (subId) {
    const subsection = flattenToc().find((entry) => entry.id === subId);
    if (subsection) {
      const routeTarget = resolveTocRoute(subsection);
      return {
        docId: routeTarget.docId,
        anchor: routeTarget.anchor ?? null,
        diagramId:
          routeTarget.diagramId && DIAGRAM_IDS.has(routeTarget.diagramId) ? routeTarget.diagramId : null,
        sourceSubsectionId: subsection.id,
        slidesBrandId: null,
        slidesSectionId: null,
        brandNavId: null,
        brandPageKey: null,
      };
    }
  }

  const docId = params.doc;
  if (!docId || !DOC_IDS.has(docId)) return null;

  const rawDiagram = params.diagram;
  const diagramId = docId === "architecture" && rawDiagram && DIAGRAM_IDS.has(rawDiagram) ? rawDiagram : null;

  if (docId === "slide-decks") {
    const fromIndex = slideDeckSelectionFromIndex(params.sd) ?? slideDeckSelectionFromIndex(params.si);
    if (fromIndex) {
      return {
        docId,
        anchor: null,
        diagramId: null,
        sourceSubsectionId: null,
        slidesBrandId: fromIndex.brandId,
        slidesSectionId: fromIndex.sectionId,
        brandNavId: null,
        brandPageKey: null,
      };
    }
    if (params.deck && /^\d+$/.test(params.deck)) {
      const fromDeckIndex = slideDeckSelectionFromIndex(params.deck);
      if (fromDeckIndex) {
        return {
          docId,
          anchor: null,
          diagramId: null,
          sourceSubsectionId: null,
          slidesBrandId: fromDeckIndex.brandId,
          slidesSectionId: fromDeckIndex.sectionId,
          brandNavId: null,
          brandPageKey: null,
        };
      }
    }
    const fromSlug = slideDeckSelectionFromSlug(params.deck);
    if (fromSlug) {
      return {
        docId,
        anchor: null,
        diagramId: null,
        sourceSubsectionId: null,
        slidesBrandId: fromSlug.brandId,
        slidesSectionId: fromSlug.sectionId,
        brandNavId: null,
        brandPageKey: null,
      };
    }
    const normalized = normalizeSlideDeckSelection(params.slidesBrand, params.slidesSection);
    return {
      docId,
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: normalized.brandId,
      slidesSectionId: normalized.sectionId,
      brandNavId: null,
      brandPageKey: null,
    };
  }

  if (docId === "brand-pages") {
    const normalized = normalizeBrandPageSelection(params.brand, params.page);
    if (!normalized) return null;
    return {
      docId,
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: null,
      slidesSectionId: null,
      brandNavId: normalized.accordionId,
      brandPageKey: normalized.pageKey,
    };
  }

  return {
    docId,
    anchor: params.anchor ?? null,
    diagramId,
    sourceSubsectionId: null,
    slidesBrandId: null,
    slidesSectionId: null,
    brandNavId: null,
    brandPageKey: null,
  };
}

export function readRouteFieldsFromLocationHash(): HashRouteFields | null {
  if (typeof window === "undefined") return null;
  return resolveHashToRouteFields(parseHashSearchString(window.location.hash));
}
