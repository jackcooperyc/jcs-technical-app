import { getSlideDeckSection, SLIDE_DECK_BRANDS } from "./slideDecks";

export type SidebarEcosystemLink = {
  id: string;
  label: string;
  brandId: string;
  sectionId: string;
};

export type SidebarBrandSlideDeck = {
  brandId: string;
  sectionId: string;
  label: string;
};

export type SidebarBrandAccordion = {
  id: string;
  /** Accordion header label (brand name). */
  label: string;
  externalLink: {
    label: string;
    href: string;
  };
  imageSrc: string;
  logoScale?: number;
  slideDeck?: SidebarBrandSlideDeck;
};

function deckFromBrand(brandId: string): SidebarBrandSlideDeck | undefined {
  const brand = SLIDE_DECK_BRANDS.find((b) => b.id === brandId);
  const section = brand?.sections[0];
  if (!brand || !section) return undefined;
  return {
    brandId: brand.id,
    sectionId: section.id,
    label: `${brand.label} Slide Deck`,
  };
}

function ecosystemLink(brandId: string): SidebarEcosystemLink {
  const brand = SLIDE_DECK_BRANDS.find((b) => b.id === brandId);
  const section = brand?.sections[0];
  if (!brand || !section) {
    throw new Error(`Missing slide deck brand: ${brandId}`);
  }
  return {
    id: brandId,
    label: brand.label,
    brandId: brand.id,
    sectionId: section.id,
  };
}

/** Compact deck links under the JCS header (ecosystem-wide, not tied to a product accordion). */
export const SIDEBAR_ECOSYSTEM_LINKS: SidebarEcosystemLink[] = [
  ecosystemLink("ecosystem"),
  ecosystemLink("uin"),
];

/**
 * Brand accordions at the bottom of the sidebar: external app/model + optional pitch deck.
 */
export const SIDEBAR_BRAND_ACCORDIONS: SidebarBrandAccordion[] = [
  {
    id: "cupr-os",
    label: "CŪPR.OS",
    externalLink: {
      label: "CUPR.OS App",
      href: "https://c-pros-217895678902.us-west1.run.app/",
    },
    imageSrc: "/cuproslogowhitev2.png",
    logoScale: 1.25,
    slideDeck: deckFromBrand("cupros"),
  },
  {
    id: "cupr",
    label: "CŪPR",
    externalLink: {
      label: "LockBox 3D Model",
      href: "https://cad.onshape.com/documents/b761ae51a9ef80fc0e63aa8a/w/d0bf62c7458d375effcc6ae3/e/354dda445d79e38c45fa7478?renderMode=0&uiState=69ff74a8cbc837332907248f",
    },
    imageSrc: "/CUPRBRANDLOGOWHITE.png",
    logoScale: 1.2,
  },
  {
    id: "budbook",
    label: "BudBook",
    externalLink: {
      label: "BudBook App",
      href: "https://budbook.base44.app",
    },
    imageSrc: "/BudBookLogoGradientBG.png",
    logoScale: 1.3225,
    slideDeck: deckFromBrand("budbook"),
  },
  {
    id: "budbeat",
    label: "BudBeat",
    externalLink: {
      label: "BudBeat App",
      href: "https://arch-investors-hurricane-contributor.trycloudflare.com/budbeat-app",
    },
    imageSrc: "/BudBeatlogo.png",
    logoScale: 1.15,
    slideDeck: deckFromBrand("budbeat"),
  },
];

/** Validates accordion slide deck references at module load in dev/tests. */
export function assertSidebarBrandConfig(): void {
  for (const link of SIDEBAR_ECOSYSTEM_LINKS) {
    if (!getSlideDeckSection(link.brandId, link.sectionId)) {
      throw new Error(`Invalid ecosystem link: ${link.id}`);
    }
  }
  for (const brand of SIDEBAR_BRAND_ACCORDIONS) {
    if (brand.slideDeck && !getSlideDeckSection(brand.slideDeck.brandId, brand.slideDeck.sectionId)) {
      throw new Error(`Invalid slide deck on brand accordion: ${brand.id}`);
    }
  }
}
