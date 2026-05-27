import { useMemo, useState, type ReactNode } from "react";
import type { DocNavItem, MasterDoc } from "../content/docs";
import { flattenToc, type TocSubsection } from "../content/masterToc";
import { SIDEBAR_ECOSYSTEM_LINKS } from "../config/sidebarBrands";
import {
  isSidebarCollapsed,
  sidebarToggleIcon,
  sidebarToggleLabel,
  sidebarToggleTitle,
  type SidebarMode,
} from "../navigation/sidebarMode";
import { BrandNavAccordions } from "./BrandNavAccordions";
import { SidebarDropdownCollapse } from "./SidebarDropdownCollapse";

const REFERENCE_DROPDOWN_ID = "reference-library";
const PRIMARY_TOC_DROPDOWN_ID = "primary-toc";

function brandDropdownId(brandId: string): string {
  return `brand:${brandId}`;
}

function openBrandIdFromDropdown(dropdownId: string | null): string | null {
  if (!dropdownId?.startsWith("brand:")) return null;
  return dropdownId.slice("brand:".length);
}

type Props = {
  docs: DocNavItem[];
  activeAnchor?: string | null;
  activeId: string;
  activeTocSubsectionId?: string | null;
  activeSlideBrandId?: string | null;
  activeSlideSectionId?: string | null;
  activeBrandNavId?: string | null;
  activeBrandPageKey?: string | null;
  sidebarMode: SidebarMode;
  narrowDrawerUi: boolean;
  footer: ReactNode;
  onSelectMasterAnchor: (anchor: string) => void;
  onSelectReferenceDoc: (id: string, anchor?: string) => void;
  onSelectTocSubsection: (subsection: TocSubsection) => void;
  onSelectSlideSection: (brandId: string, sectionId: string) => void;
  onSelectBrandPage: (brandNavId: string, pageKey: string) => void;
  onToggleSidebar: () => void;
  onCloseSidebarForNav: () => void;
};

type MasterTocTreeProps = {
  activeAnchor?: string | null;
  activeId: string;
  activeTocSubsectionId?: string | null;
  doc: MasterDoc;
  onSelectMasterAnchor: (anchor: string) => void;
  onSelectReferenceDoc: (id: string, anchor?: string) => void;
  onSelectTocSubsection: (subsection: TocSubsection) => void;
};

function routeBadgeLabel(mode: TocSubsection["routeTarget"]["mode"]): string {
  if (mode === "architecture") return "Diagram";
  if (mode === "draft") return "Draft";
  if (mode === "source") return "Source";
  return "Master";
}

function tocAncestorsForSubsection(
  doc: MasterDoc,
  subsectionId: string | null | undefined,
): { volumeAnchor: string | null; sectionAnchor: string | null } {
  if (!subsectionId) return { volumeAnchor: null, sectionAnchor: null };
  for (const volume of doc.toc) {
    for (const section of volume.sections) {
      for (const subsection of section.subsections) {
        if (subsection.id === subsectionId) {
          return { volumeAnchor: volume.anchor, sectionAnchor: section.anchor };
        }
      }
    }
  }
  return { volumeAnchor: null, sectionAnchor: null };
}

function MasterTocTree({
  activeAnchor,
  activeId,
  activeTocSubsectionId,
  doc,
  onSelectMasterAnchor,
  onSelectReferenceDoc,
  onSelectTocSubsection,
}: MasterTocTreeProps) {
  const tocAncestors = useMemo(
    () => tocAncestorsForSubsection(doc, activeTocSubsectionId),
    [doc, activeTocSubsectionId],
  );
  const activeVolume = doc.toc.find(
    (volume) =>
      (activeId === doc.id && activeAnchor === volume.anchor) || tocAncestors.volumeAnchor === volume.anchor,
  );
  const activeSection = activeVolume?.sections.find(
    (section) =>
      (activeId === doc.id && activeAnchor === section.anchor) ||
      tocAncestors.sectionAnchor === section.anchor,
  );
  const [openVolumeIds, setOpenVolumeIds] = useState<Set<string>>(() => {
    if (activeVolume) return new Set([activeVolume.id]);
    const first = doc.toc[0];
    return first ? new Set([first.id]) : new Set();
  });
  const [openSectionIds, setOpenSectionIds] = useState<Set<string>>(() =>
    activeSection ? new Set([activeSection.id]) : new Set(),
  );

  const toggleVolume = (volumeId: string) => {
    setOpenVolumeIds((current) => {
      const next = new Set(current);
      if (next.has(volumeId)) {
        next.delete(volumeId);
      } else {
        next.add(volumeId);
      }
      return next;
    });
  };

  const toggleSection = (sectionId: string) => {
    setOpenSectionIds((current) => {
      const next = new Set(current);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });
  };

  return (
    <div className="sidebar__toc-tree" aria-label="Master document table of contents">
      <button
        type="button"
        className={`sidebar__toc-overview-btn ${
          activeId === doc.id && !activeAnchor && !activeTocSubsectionId ? "sidebar__toc-item--active" : ""
        }`}
        onClick={() => onSelectReferenceDoc(doc.id)}
      >
        Master Overview
      </button>
      {doc.toc.map((volume) => {
        const volumeOpen = openVolumeIds.has(volume.id) || activeVolume?.id === volume.id;
        return (
          <section key={volume.id} className="sidebar__toc-volume">
            <button
              type="button"
              className={`sidebar__toc-volume-btn ${
                (activeId === doc.id && activeAnchor === volume.anchor) ||
                (activeTocSubsectionId && tocAncestors.volumeAnchor === volume.anchor)
                  ? "sidebar__toc-item--active"
                  : ""
              }`}
              aria-expanded={volumeOpen}
              aria-controls={`${volume.id}-sections`}
              onClick={() => {
                toggleVolume(volume.id);
                onSelectMasterAnchor(volume.anchor);
              }}
            >
              <span>
                <span className="sidebar__toc-kicker">Volume {volume.roman}</span>
                <span className="sidebar__toc-volume-title">{volume.title}</span>
              </span>
              <span className="sidebar__toc-caret" aria-hidden="true">
                {volumeOpen ? "▾" : "▸"}
              </span>
            </button>
            {volumeOpen ? (
              <div id={`${volume.id}-sections`} className="sidebar__toc-sections">
                {volume.sections.map((section) => {
                  const sectionOpen = openSectionIds.has(section.id) || activeSection?.id === section.id;
                  return (
                    <div key={section.id} className="sidebar__toc-section">
                      <button
                        type="button"
                        className={`sidebar__toc-section-btn ${
                          (activeId === doc.id && activeAnchor === section.anchor) ||
                          (activeTocSubsectionId && tocAncestors.sectionAnchor === section.anchor)
                            ? "sidebar__toc-item--active"
                            : ""
                        }`}
                        aria-expanded={sectionOpen}
                        aria-controls={`${section.id}-subsections`}
                        onClick={() => {
                          toggleSection(section.id);
                          onSelectMasterAnchor(section.anchor);
                        }}
                      >
                        <span>
                          {section.number}. {section.title}
                        </span>
                        <span className="sidebar__toc-caret" aria-hidden="true">
                          {sectionOpen ? "▾" : "▸"}
                        </span>
                      </button>
                      {sectionOpen ? (
                        <div id={`${section.id}-subsections`} className="sidebar__toc-subsections">
                          {section.subsections.map((subsection) => (
                            <button
                              key={subsection.id}
                              type="button"
                              className={`sidebar__toc-subsection-btn ${
                                activeTocSubsectionId === subsection.id ? "sidebar__toc-item--active" : ""
                              }`}
                              onClick={() => onSelectTocSubsection(subsection)}
                            >
                              <span className="sidebar__toc-subsection-text">
                                <span className="sidebar__toc-subsection-number">{subsection.number}</span>
                                <span>{subsection.title}</span>
                              </span>
                              <span
                                className={`sidebar__route-badge sidebar__route-badge--${subsection.routeTarget.mode}`}
                                aria-label={`Routes to ${routeBadgeLabel(subsection.routeTarget.mode).toLowerCase()} context`}
                              >
                                {routeBadgeLabel(subsection.routeTarget.mode)}
                              </span>
                            </button>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}

export function Sidebar({
  docs,
  activeAnchor,
  activeId,
  activeTocSubsectionId,
  activeSlideBrandId,
  activeSlideSectionId,
  activeBrandNavId,
  activeBrandPageKey,
  sidebarMode,
  narrowDrawerUi,
  footer,
  onSelectMasterAnchor,
  onSelectReferenceDoc,
  onSelectTocSubsection,
  onSelectSlideSection,
  onSelectBrandPage,
  onToggleSidebar,
  onCloseSidebarForNav,
}: Props) {
  const masterDoc = docs.find((doc): doc is MasterDoc => doc.kind === "master");
  const referenceDocs = docs.filter((doc) => doc.kind === "markdown" || doc.kind === "architecture");
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const activeReferenceDoc = referenceDocs.find((doc) => doc.id === activeId);

  const referenceMenuOpen = openDropdownId === REFERENCE_DROPDOWN_ID;
  const primaryTocOpen = openDropdownId === PRIMARY_TOC_DROPDOWN_ID;
  const openBrandId = openBrandIdFromDropdown(openDropdownId);

  const toggleDropdown = (dropdownId: string) => {
    setOpenDropdownId((current) => (current === dropdownId ? null : dropdownId));
  };

  const primaryTocSummary = useMemo(() => {
    if (!masterDoc) return "Unavailable";
    if (activeTocSubsectionId) {
      const sub = flattenToc(masterDoc.toc).find((s) => s.id === activeTocSubsectionId);
      return sub ? `${sub.number} · ${sub.title}` : "TOC selection";
    }
    if (activeId !== masterDoc.id) return "Master document index";
    if (!activeAnchor) return "Master Overview";
    for (const v of masterDoc.toc) {
      if (v.anchor === activeAnchor) return `Volume ${v.roman}: ${v.title}`;
      for (const sec of v.sections) {
        if (sec.anchor === activeAnchor) return `${sec.number}. ${sec.title}`;
      }
    }
    return "Master";
  }, [masterDoc, activeId, activeAnchor, activeTocSubsectionId]);

  const primaryTocInContext = Boolean(
    masterDoc && (activeId === masterDoc.id || Boolean(activeTocSubsectionId)),
  );

  const sidebarCollapsed = isSidebarCollapsed(sidebarMode);
  const sidebarMinimized = sidebarMode === "minimized";

  return (
    <div className="sidebar-rail">
      <aside
        id="site-sidebar"
        className="sidebar"
        aria-label="Site navigation"
        {...(sidebarCollapsed ? { "aria-hidden": true } : {})}
        {...(sidebarCollapsed ? { inert: true as const } : {})}
      >
        <div className="sidebar__utility-top">
          <div className="sidebar__brand sidebar__brand--compact sidebar__brand--logo-only">
            <h1 className="sidebar__app-logo-heading">
              <img src="/Mainapplogocupr.png" alt="CŪPR" className="sidebar__app-logo" />
            </h1>
          </div>
          <nav className="sidebar__ecosystem-links" aria-label="Ecosystem slide decks">
            {SIDEBAR_ECOSYSTEM_LINKS.map((link) => {
              const selected =
                activeId === "slide-decks" &&
                activeSlideBrandId === link.brandId &&
                activeSlideSectionId === link.sectionId;
              return (
                <button
                  key={link.id}
                  type="button"
                  className={[
                    "sidebar__ecosystem-link",
                    "sidebar__utility-tab",
                    `sidebar__ecosystem-link--${link.brandId}`,
                    selected ? `sidebar__ecosystem-link--${link.brandId}--selected` : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-current={selected ? "page" : undefined}
                  onClick={() => {
                    setOpenDropdownId(null);
                    onSelectSlideSection(link.brandId, link.sectionId);
                    if (narrowDrawerUi) onCloseSidebarForNav();
                  }}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        </div>
        <BrandNavAccordions
          activeId={activeId}
          activeSlideBrandId={activeSlideBrandId}
          activeSlideSectionId={activeSlideSectionId}
          activeBrandNavId={activeBrandNavId}
          activeBrandPageKey={activeBrandPageKey}
          narrowDrawerUi={narrowDrawerUi}
          sidebarMinimized={sidebarMinimized}
          openBrandId={openBrandId}
          onToggleBrand={(brandId) => toggleDropdown(brandDropdownId(brandId))}
          onCloseBrand={() => setOpenDropdownId(null)}
          onSelectSlideSection={onSelectSlideSection}
          onSelectBrandPage={onSelectBrandPage}
          onCloseSidebarForNav={onCloseSidebarForNav}
        />
        <div className="sidebar__grow" aria-hidden="true" />
        <div className="sidebar__library-section sidebar__utility-bottom">
          <div className="sidebar__utility-row">
            <nav className="sidebar__reference-nav" aria-label="Reference library">
              <button
                type="button"
                className={[
                  "sidebar__reference-trigger",
                  "sidebar__utility-tab",
                  activeReferenceDoc ? "sidebar__reference-trigger--active" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-expanded={referenceMenuOpen}
                aria-controls="reference-library-menu"
                onClick={() => toggleDropdown(REFERENCE_DROPDOWN_ID)}
              >
                <span className="sidebar__utility-tab__label">
                  <span className="sidebar__section-label sidebar__section-label--in-trigger">
                    Reference Library
                  </span>
                  <span className="sidebar__reference-current">
                    {activeReferenceDoc ? activeReferenceDoc.title : "Choose reference"}
                  </span>
                </span>
                <span className="sidebar__toc-caret" aria-hidden="true">
                  {referenceMenuOpen ? "▾" : "▸"}
                </span>
              </button>
            </nav>
            <nav className="sidebar__primary-toc-nav" aria-label="Master table of contents">
              <button
                type="button"
                className={[
                  "sidebar__primary-toc-trigger",
                  "sidebar__utility-tab",
                  primaryTocInContext ? "sidebar__primary-toc-trigger--active" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-expanded={primaryTocOpen ? "true" : "false"}
                aria-controls="primary-toc-menu"
                onClick={() => toggleDropdown(PRIMARY_TOC_DROPDOWN_ID)}
              >
                <span className="sidebar__utility-tab__label">
                  <span className="sidebar__section-label sidebar__section-label--in-trigger">
                    Primary TOC
                  </span>
                  <span className="sidebar__primary-toc-current">{primaryTocSummary}</span>
                </span>
                <span className="sidebar__toc-caret" aria-hidden="true">
                  {primaryTocOpen ? "▾" : "▸"}
                </span>
              </button>
            </nav>
          </div>
          <SidebarDropdownCollapse
            open={referenceMenuOpen}
            id="reference-library-menu-wrap"
            className="sidebar__utility-panel"
          >
            <div id="reference-library-menu" className="sidebar__reference-menu" role="menu">
              {referenceDocs.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  role="menuitem"
                  className={`sidebar__link ${doc.id === activeId ? "sidebar__link--active" : ""}`}
                  aria-current={doc.id === activeId ? "page" : undefined}
                  onClick={() => {
                    onSelectReferenceDoc(doc.id);
                    setOpenDropdownId(null);
                  }}
                >
                  <span className="sidebar__link-title">{doc.title}</span>
                  <span className="sidebar__link-desc">{doc.description}</span>
                </button>
              ))}
            </div>
          </SidebarDropdownCollapse>
          <SidebarDropdownCollapse
            open={Boolean(primaryTocOpen && masterDoc)}
            id="primary-toc-menu-wrap"
            className="sidebar__utility-panel"
          >
            {masterDoc ? (
              <div id="primary-toc-menu" className="sidebar__primary-toc-menu">
                <MasterTocTree
                  activeAnchor={activeAnchor}
                  activeId={activeId}
                  activeTocSubsectionId={activeTocSubsectionId}
                  doc={masterDoc}
                  onSelectMasterAnchor={onSelectMasterAnchor}
                  onSelectReferenceDoc={onSelectReferenceDoc}
                  onSelectTocSubsection={onSelectTocSubsection}
                />
              </div>
            ) : null}
          </SidebarDropdownCollapse>
        </div>
        <footer className="sidebar__footer">{footer}</footer>
      </aside>
      <button
        type="button"
        className="sidebar-toggle-tab"
        onClick={onToggleSidebar}
        aria-controls="site-sidebar"
        aria-label={sidebarToggleLabel(sidebarMode, narrowDrawerUi)}
        title={sidebarToggleTitle(sidebarMode, narrowDrawerUi)}
      >
        <span className="sidebar-toggle-tab__icon" aria-hidden="true">
          {sidebarToggleIcon(sidebarMode, narrowDrawerUi)}
        </span>
      </button>
    </div>
  );
}
