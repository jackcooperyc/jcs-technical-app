import { useMemo, type CSSProperties } from "react";
import {
  brandEcosystemContextLabel,
  brandIntroLabel,
  BRAND_ACCORDION_DECK_BRAND,
  type BrandPageKey,
} from "../content/brandPages";
import { SIDEBAR_BRAND_ACCORDIONS, type SidebarBrandAccordion } from "../config/sidebarBrands";
import { SidebarDropdownCollapse } from "./SidebarDropdownCollapse";

type Props = {
  activeId: string;
  activeSlideBrandId?: string | null;
  activeSlideSectionId?: string | null;
  activeBrandNavId?: string | null;
  activeBrandPageKey?: string | null;
  narrowDrawerUi: boolean;
  sidebarMinimized: boolean;
  openBrandId: string | null;
  onToggleBrand: (brandId: string) => void;
  onCloseBrand: () => void;
  onSelectSlideSection: (brandId: string, sectionId: string) => void;
  onSelectBrandPage: (brandNavId: string, pageKey: BrandPageKey) => void;
  onCloseSidebarForNav: () => void;
};

function slideDeckActive(
  activeId: string,
  activeSlideBrandId: string | null | undefined,
  activeSlideSectionId: string | null | undefined,
  deck: SidebarBrandAccordion["slideDeck"],
): boolean {
  if (!deck || activeId !== "slide-decks") return false;
  return activeSlideBrandId === deck.brandId && activeSlideSectionId === deck.sectionId;
}

function brandPageActive(
  activeId: string,
  accordionId: string,
  pageKey: BrandPageKey,
  activeBrandNavId: string | null | undefined,
  activeBrandPageKey: string | null | undefined,
): boolean {
  return activeId === "brand-pages" && activeBrandNavId === accordionId && activeBrandPageKey === pageKey;
}

function accordionHasActiveChild(
  brand: SidebarBrandAccordion,
  activeId: string,
  activeSlideBrandId: string | null | undefined,
  activeSlideSectionId: string | null | undefined,
  activeBrandNavId: string | null | undefined,
): boolean {
  if (activeId === "brand-pages" && activeBrandNavId === brand.id) return true;
  const deckBrandId = BRAND_ACCORDION_DECK_BRAND[brand.id];
  if (
    deckBrandId &&
    activeId === "slide-decks" &&
    activeSlideBrandId === deckBrandId &&
    brand.slideDeck &&
    activeSlideSectionId === brand.slideDeck.sectionId
  ) {
    return true;
  }
  return false;
}

export function BrandNavAccordions({
  activeId,
  activeSlideBrandId,
  activeSlideSectionId,
  activeBrandNavId,
  activeBrandPageKey,
  narrowDrawerUi,
  sidebarMinimized,
  openBrandId,
  onToggleBrand,
  onCloseBrand,
  onSelectSlideSection,
  onSelectBrandPage,
  onCloseSidebarForNav,
}: Props) {
  const activeAccordionId = useMemo(() => {
    const fromPage = SIDEBAR_BRAND_ACCORDIONS.find((b) => b.id === activeBrandNavId);
    if (fromPage) return fromPage.id;
    const fromDeck = SIDEBAR_BRAND_ACCORDIONS.find((b) =>
      accordionHasActiveChild(b, activeId, activeSlideBrandId, activeSlideSectionId, activeBrandNavId),
    );
    return fromDeck?.id ?? null;
  }, [activeId, activeSlideBrandId, activeSlideSectionId, activeBrandNavId]);

  const hasFlyoutOpen = sidebarMinimized && openBrandId !== null;

  return (
    <nav className="sidebar__brand-accordions" aria-label="Brand products and decks">
      {sidebarMinimized && hasFlyoutOpen ? (
        <button
          type="button"
          className="sidebar__brand-flyout-backdrop"
          aria-label="Close brand menu"
          onClick={onCloseBrand}
        />
      ) : null}
      {SIDEBAR_BRAND_ACCORDIONS.map((brand) => {
        const isOpen = openBrandId === brand.id;
        const logoScale = brand.logoScale ?? 1;
        const deckActive = slideDeckActive(
          activeId,
          activeSlideBrandId,
          activeSlideSectionId,
          brand.slideDeck,
        );
        const introActive = brandPageActive(
          activeId,
          brand.id,
          "intro",
          activeBrandNavId,
          activeBrandPageKey,
        );
        const contextActive = brandPageActive(
          activeId,
          brand.id,
          "ecosystem-context",
          activeBrandNavId,
          activeBrandPageKey,
        );

        return (
          <section
            key={brand.id}
            className={[
              "sidebar__brand-accordion",
              sidebarMinimized && isOpen ? "sidebar__brand-accordion--flyout" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            data-brand={brand.id}
          >
            <button
              type="button"
              data-brand={brand.id}
              className={[
                "sidebar__brand-accordion-header",
                isOpen ? "sidebar__brand-accordion-header--expanded" : "",
                activeAccordionId === brand.id ? "sidebar__brand-accordion-header--active" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-expanded={isOpen}
              aria-controls={`${brand.id}-brand-panel`}
              aria-label={`${brand.label}${isOpen ? ", collapse menu" : ", expand menu"}`}
              title={brand.label}
              onClick={() => onToggleBrand(brand.id)}
            >
              <span className="sidebar__brand-accordion-header__caret sidebar__toc-caret" aria-hidden="true">
                {isOpen ? "▾" : "▸"}
              </span>
              <span
                className="sidebar__brand-accordion-header__thumb"
                style={{ "--qs-logo-scale": logoScale } as CSSProperties}
              >
                <img src={brand.imageSrc} alt="" decoding="async" />
              </span>
            </button>
            <SidebarDropdownCollapse
              open={isOpen}
              id={`${brand.id}-brand-panel-wrap`}
              className="sidebar__brand-dropdown-collapse"
            >
              <div id={`${brand.id}-brand-panel`} className="sidebar__brand-accordion-panel">
                <button
                  type="button"
                  className={["sidebar__brand-accordion-item", introActive ? "sidebar__toc-item--active" : ""]
                    .filter(Boolean)
                    .join(" ")}
                  aria-current={introActive ? "page" : undefined}
                  onClick={() => {
                    onSelectBrandPage(brand.id, "intro");
                    if (narrowDrawerUi) onCloseSidebarForNav();
                  }}
                >
                  {brandIntroLabel(brand.label)}
                </button>
                <button
                  type="button"
                  className={[
                    "sidebar__brand-accordion-item",
                    contextActive ? "sidebar__toc-item--active" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-current={contextActive ? "page" : undefined}
                  onClick={() => {
                    onSelectBrandPage(brand.id, "ecosystem-context");
                    if (narrowDrawerUi) onCloseSidebarForNav();
                  }}
                >
                  {brandEcosystemContextLabel()}
                </button>
                <a
                  className="sidebar__brand-accordion-item sidebar__brand-accordion-item--external"
                  href={brand.externalLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (narrowDrawerUi) onCloseSidebarForNav();
                  }}
                >
                  {brand.externalLink.label}
                </a>
                {brand.slideDeck ? (
                  <button
                    type="button"
                    className={[
                      "sidebar__brand-accordion-item",
                      deckActive ? "sidebar__toc-item--active" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-current={deckActive ? "page" : undefined}
                    onClick={() => {
                      onSelectSlideSection(brand.slideDeck!.brandId, brand.slideDeck!.sectionId);
                      if (narrowDrawerUi) onCloseSidebarForNav();
                    }}
                  >
                    {brand.slideDeck.label}
                  </button>
                ) : null}
              </div>
            </SidebarDropdownCollapse>
          </section>
        );
      })}
    </nav>
  );
}
