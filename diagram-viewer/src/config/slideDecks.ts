/** Resolves `public/` assets for dev and subpath (`base`) deploys. */
function publicAsset(filename: string): string {
  const base = import.meta.env.BASE_URL || "/";
  const name = filename.startsWith("/") ? filename.slice(1) : filename;
  return base.endsWith("/") ? `${base}${name}` : `${base}/${name}`;
}

/**
 * Slide hub: HTML pitch decks from `public/`. Each brand has a single section so
 * hash routing: prefer `sd=<n>` (0-based index in `SLIDE_DECK_BRANDS`) in the URL fragment;
 * also `deck=<slug>` and legacy `slidesBrand` + `slidesSection` when parsing (see `appHash.ts`).
 */
export type SlideDeckSection = {
  id: string;
  title: string;
  /** Embed `src`: same-origin path under `public/`. */
  embedUrl: string;
  openUrl: string;
  /** Full-height HTML decks use `viewport`. */
  embedLayout?: "169" | "viewport";
  notes?: string;
};

export type SlideDeckBrand = {
  id: string;
  /** Sidebar tab label (brand name). */
  label: string;
  sections: SlideDeckSection[];
};

export const SLIDE_DECK_BRANDS: SlideDeckBrand[] = [
  {
    id: "ecosystem",
    label: "JCS Ecosystem",
    sections: [
      {
        id: "jcs-ecosystem-pitch-deck",
        title: "JCS Ecosystem",
        embedUrl: publicAsset("jcs_ecosystem_pitchdeck.html"),
        openUrl: publicAsset("jcs_ecosystem_pitchdeck.html"),
        embedLayout: "viewport",
        notes:
          "Seed-stage investor deck (12 slides). Canonical copy: JCS-Ecosystem-Slide-Deck-Contents.md. HTML: public/jcs_ecosystem_pitchdeck.html.",
      },
    ],
  },
  {
    id: "budbook",
    label: "BudBook",
    sections: [
      {
        id: "budbook-pitch-deck",
        title: "BudBook",
        embedUrl: publicAsset("budbook_pitchdeck.html"),
        openUrl: publicAsset("budbook_pitchdeck.html"),
        embedLayout: "viewport",
        notes: "Interactive HTML deck from the repository public folder.",
      },
    ],
  },
  {
    id: "budbeat",
    label: "BudBeat",
    sections: [
      {
        id: "budbeat-pitch-deck",
        title: "BudBeat",
        embedUrl: publicAsset("budbeat_pitchdeck.html"),
        openUrl: publicAsset("budbeat_pitchdeck.html"),
        embedLayout: "viewport",
        notes: "Interactive HTML deck from the repository public folder.",
      },
    ],
  },
  {
    id: "cupros",
    label: "CŪPR.OS",
    sections: [
      {
        id: "cupros-pitch-deck",
        title: "CŪPR.OS",
        embedUrl: publicAsset("cupros_pitchdeck.html"),
        openUrl: publicAsset("cupros_pitchdeck.html"),
        embedLayout: "viewport",
        notes: "Interactive HTML deck from the repository public folder.",
      },
    ],
  },
  {
    id: "uin",
    label: "Unified Inventory Network",
    sections: [
      {
        id: "uin-pitch",
        title: "Unified Inventory Network",
        embedUrl: publicAsset("uin_pitch.html"),
        openUrl: publicAsset("uin_pitch.html"),
        embedLayout: "viewport",
        notes: "Interactive HTML deck from the repository public folder.",
      },
    ],
  },
];

/** Sidebar tab order and routing (one section per brand). */
export const SLIDE_DECK_TABS: readonly { brandId: string; sectionId: string; label: string }[] =
  SLIDE_DECK_BRANDS.map((b) => ({
    brandId: b.id,
    sectionId: b.sections[0]!.id,
    label: b.label,
  }));

const BRAND_BY_ID = new Map(SLIDE_DECK_BRANDS.map((b) => [b.id, b]));

/**
 * Short `deck` hash values (see `appHash.ts`). Keeps URLs free of the substring
 * `Brand`, which some privacy/ad blockers strip from query-style parameters.
 */
export const SLIDE_DECK_ROUTE_SLUGS = {
  "jcs-ecosystem": { brandId: "ecosystem", sectionId: "jcs-ecosystem-pitch-deck" },
  budbook: { brandId: "budbook", sectionId: "budbook-pitch-deck" },
  budbeat: { brandId: "budbeat", sectionId: "budbeat-pitch-deck" },
  cupros: { brandId: "cupros", sectionId: "cupros-pitch-deck" },
  uin: { brandId: "uin", sectionId: "uin-pitch" },
} as const;

export type SlideDeckRouteSlug = keyof typeof SLIDE_DECK_ROUTE_SLUGS;

export function slideDeckSlugFromSelection(brandId: string, sectionId: string): SlideDeckRouteSlug | null {
  for (const [slug, sel] of Object.entries(SLIDE_DECK_ROUTE_SLUGS) as [
    SlideDeckRouteSlug,
    (typeof SLIDE_DECK_ROUTE_SLUGS)[SlideDeckRouteSlug],
  ][]) {
    if (sel.brandId === brandId && sel.sectionId === sectionId) return slug;
  }
  return null;
}

export function slideDeckSelectionFromSlug(
  slug: string | undefined,
): { brandId: string; sectionId: string } | null {
  if (!slug) return null;
  const row = SLIDE_DECK_ROUTE_SLUGS[slug as SlideDeckRouteSlug];
  return row ? { brandId: row.brandId, sectionId: row.sectionId } : null;
}

/** 0-based index in `SLIDE_DECK_BRANDS`; emitted as hash param `sd` (short, numeric, filter-safe). */
export function slideDeckIndexFromSelection(brandId: string, sectionId: string): number | null {
  const ix = SLIDE_DECK_BRANDS.findIndex((b) => b.id === brandId && b.sections[0]?.id === sectionId);
  return ix >= 0 ? ix : null;
}

export function slideDeckSelectionFromIndex(
  sd: string | undefined,
): { brandId: string; sectionId: string } | null {
  if (sd === undefined || sd === "") return null;
  const i = Number.parseInt(sd, 10);
  if (!Number.isFinite(i) || i < 0 || i >= SLIDE_DECK_BRANDS.length) return null;
  const b = SLIDE_DECK_BRANDS[i];
  const section = b.sections[0];
  if (!section) return null;
  return { brandId: b.id, sectionId: section.id };
}

export function getSlideDeckBrandById(id: string): SlideDeckBrand | undefined {
  return BRAND_BY_ID.get(id);
}

export function getSlideDeckSection(brandId: string, sectionId: string): SlideDeckSection | undefined {
  const brand = BRAND_BY_ID.get(brandId);
  return brand?.sections.find((s) => s.id === sectionId);
}

/** First tab (JCS Ecosystem Pitch). */
export function defaultSlideDeckSelection(): { brandId: string; sectionId: string } {
  const first = SLIDE_DECK_BRANDS[0];
  const section = first.sections[0];
  return { brandId: first.id, sectionId: section!.id };
}

/**
 * Returns a valid brand + section for routing. Unknown ids fall back to the first tab.
 */
export function normalizeSlideDeckSelection(
  brandId: string | null | undefined,
  sectionId: string | null | undefined,
): { brandId: string; sectionId: string } {
  const fallback = defaultSlideDeckSelection();
  if (!brandId) return fallback;
  /** Legacy hash used `slidesBrand=cupr-os` before brand id was ASCII-only. */
  const canonicalBrandId = brandId === "cupr-os" ? "cupros" : brandId;
  const brand = BRAND_BY_ID.get(canonicalBrandId);
  if (!brand) return fallback;
  if (!sectionId) return { brandId: brand.id, sectionId: brand.sections[0]?.id ?? fallback.sectionId };
  const section = brand.sections.find((s) => s.id === sectionId);
  if (!section) return { brandId: brand.id, sectionId: brand.sections[0]?.id ?? fallback.sectionId };
  return { brandId: brand.id, sectionId: section.id };
}
