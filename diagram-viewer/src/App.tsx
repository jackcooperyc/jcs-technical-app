import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { DOCS } from "./content/docs";
import { resolveTocRoute, type TocSubsection } from "./content/masterToc";
import { readRouteFieldsFromLocationHash, serializeAppHash } from "./navigation/appHash";
import {
  coerceSidebarModeForViewport,
  cycleSidebarMode,
  isSidebarCollapsed,
  isSidebarExpanded,
  readSidebarMode,
  sidebarModeShellClass,
  type SidebarMode,
  writeSidebarMode,
} from "./navigation/sidebarMode";

const ArchitectureDiagramsPage = lazy(() =>
  import("./ArchitectureDiagramsPage").then((module) => ({ default: module.ArchitectureDiagramsPage })),
);
const DocumentView = lazy(() =>
  import("./components/DocumentView").then((module) => ({ default: module.DocumentView })),
);
const SlideDecksPage = lazy(() =>
  import("./SlideDecksPage").then((module) => ({ default: module.SlideDecksPage })),
);
const BrandPagesView = lazy(() =>
  import("./BrandPagesView").then((module) => ({ default: module.BrandPagesView })),
);

const MOBILE_DRAWER_MQ = "(max-width: 900px)";

type AppSelection = {
  anchor: string | null;
  diagramId: string | null;
  docId: string;
  revision: number;
  sourceSubsectionId: string | null;
  slidesBrandId: string | null;
  slidesSectionId: string | null;
  brandNavId: string | null;
  brandPageKey: string | null;
};

const DEFAULT_SELECTION: AppSelection = {
  anchor: null,
  diagramId: null,
  docId: DOCS[0].id,
  revision: 0,
  sourceSubsectionId: null,
  slidesBrandId: null,
  slidesSectionId: null,
  brandNavId: null,
  brandPageKey: null,
};

function initialSelectionFromHash(): AppSelection {
  if (typeof window === "undefined") return DEFAULT_SELECTION;
  const fields = readRouteFieldsFromLocationHash();
  if (!fields) return DEFAULT_SELECTION;
  return {
    ...fields,
    revision: 0,
  };
}

function readNarrowDrawerUi(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(MOBILE_DRAWER_MQ).matches;
}

function readInitialSidebarMode(): SidebarMode {
  return coerceSidebarModeForViewport(readSidebarMode(), readNarrowDrawerUi());
}

export default function App() {
  const [selection, setSelection] = useState<AppSelection>(initialSelectionFromHash);
  const [sidebarMode, setSidebarMode] = useState<SidebarMode>(readInitialSidebarMode);
  const [narrowDrawerUi, setNarrowDrawerUi] = useState(readNarrowDrawerUi);
  const mainRef = useRef<HTMLElement>(null);
  const activeId = selection.docId;
  const doc = DOCS.find((d) => d.id === activeId) ?? DOCS[0];

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_DRAWER_MQ);
    const sync = () => {
      const narrow = mq.matches;
      setNarrowDrawerUi(narrow);
      setSidebarMode((mode) => coerceSidebarModeForViewport(mode, narrow));
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    writeSidebarMode(sidebarMode);
  }, [sidebarMode]);

  useEffect(() => {
    const next = serializeAppHash({
      docId: selection.docId,
      anchor: selection.anchor,
      diagramId: selection.diagramId,
      sourceSubsectionId: selection.sourceSubsectionId,
      slidesBrandId: selection.slidesBrandId,
      slidesSectionId: selection.slidesSectionId,
      brandNavId: selection.brandNavId,
      brandPageKey: selection.brandPageKey,
    });
    const current = window.location.hash.replace(/^#/, "");
    if (current === next) return;
    if (!next) {
      const url = new URL(window.location.href);
      history.replaceState(null, "", `${url.pathname}${url.search}`);
      return;
    }
    // Real hash updates (not replaceState) so Back/Forward fire hashchange and match shared links.
    window.location.hash = next;
  }, [
    selection.docId,
    selection.anchor,
    selection.diagramId,
    selection.sourceSubsectionId,
    selection.slidesBrandId,
    selection.slidesSectionId,
    selection.brandNavId,
    selection.brandPageKey,
  ]);

  useEffect(() => {
    const onHashChange = () => {
      setSelection((current) => {
        const fields = readRouteFieldsFromLocationHash();
        if (!fields) {
          if (
            current.docId === DEFAULT_SELECTION.docId &&
            current.anchor === DEFAULT_SELECTION.anchor &&
            current.diagramId === DEFAULT_SELECTION.diagramId &&
            current.sourceSubsectionId === DEFAULT_SELECTION.sourceSubsectionId &&
            current.slidesBrandId === DEFAULT_SELECTION.slidesBrandId &&
            current.slidesSectionId === DEFAULT_SELECTION.slidesSectionId &&
            current.brandNavId === DEFAULT_SELECTION.brandNavId &&
            current.brandPageKey === DEFAULT_SELECTION.brandPageKey
          ) {
            return current;
          }
          return { ...DEFAULT_SELECTION, revision: current.revision + 1 };
        }
        if (
          fields.docId === current.docId &&
          fields.anchor === current.anchor &&
          fields.diagramId === current.diagramId &&
          fields.sourceSubsectionId === current.sourceSubsectionId &&
          fields.slidesBrandId === current.slidesBrandId &&
          fields.slidesSectionId === current.slidesSectionId &&
          fields.brandNavId === current.brandNavId &&
          fields.brandPageKey === current.brandPageKey
        ) {
          return current;
        }
        return { ...fields, revision: current.revision + 1 };
      });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (!narrowDrawerUi || !isSidebarExpanded(sidebarMode)) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [narrowDrawerUi, sidebarMode]);

  const focusMain = () => {
    window.requestAnimationFrame(() => mainRef.current?.focus());
  };

  const toggleSidebar = () => {
    setSidebarMode((mode) => cycleSidebarMode(mode, narrowDrawerUi));
  };

  const closeSidebarForNav = () => {
    if (narrowDrawerUi) setSidebarMode("collapsed");
  };

  const selectReferenceDoc = (docId: string, anchor?: string) => {
    setSelection((current) => ({
      anchor: anchor ?? null,
      diagramId: null,
      docId,
      revision: current.revision + 1,
      sourceSubsectionId: null,
      slidesBrandId: null,
      slidesSectionId: null,
      brandNavId: null,
      brandPageKey: null,
    }));
    if (narrowDrawerUi) setSidebarMode("collapsed");
  };

  const selectMasterAnchor = (anchor: string) => {
    selectReferenceDoc("master", anchor);
  };

  const selectTocSubsection = (subsection: TocSubsection) => {
    const routeTarget = resolveTocRoute(subsection);
    setSelection((current) => ({
      anchor: routeTarget.anchor ?? null,
      diagramId: routeTarget.diagramId ?? null,
      docId: routeTarget.docId,
      revision: current.revision + 1,
      sourceSubsectionId: subsection.id,
      slidesBrandId: null,
      slidesSectionId: null,
      brandNavId: null,
      brandPageKey: null,
    }));
    if (narrowDrawerUi) setSidebarMode("collapsed");
  };

  const selectArchitectureDiagramId = (diagramId: string) => {
    setSelection((current) => ({
      docId: "architecture",
      diagramId,
      anchor: null,
      sourceSubsectionId: null,
      slidesBrandId: null,
      slidesSectionId: null,
      brandNavId: null,
      brandPageKey: null,
      revision: current.revision + 1,
    }));
  };

  const selectSlideSection = (brandId: string, sectionId: string) => {
    setSelection((current) => ({
      docId: "slide-decks",
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: brandId,
      slidesSectionId: sectionId,
      brandNavId: null,
      brandPageKey: null,
      revision: current.revision + 1,
    }));
    if (narrowDrawerUi) setSidebarMode("collapsed");
  };

  const selectBrandPage = (brandNavId: string, pageKey: string) => {
    setSelection((current) => ({
      docId: "brand-pages",
      anchor: null,
      diagramId: null,
      sourceSubsectionId: null,
      slidesBrandId: null,
      slidesSectionId: null,
      brandNavId,
      brandPageKey: pageKey,
      revision: current.revision + 1,
    }));
    if (narrowDrawerUi) setSidebarMode("collapsed");
  };

  const sidebarFooter =
    doc.kind === "architecture" ? (
      <>
        Architecture view: use <strong>tabs</strong> or <strong>arrow keys</strong> on the tab strip; open{" "}
        <strong>text outlines</strong> for non-visual access. Diagram <strong>Size</strong> (- / + or %) is
        saved in this browser.
      </>
    ) : doc.kind === "slides-hub" ? (
      <>
        Slide decks: HTML pitch decks from <code>public/</code>, embedded below. Use{" "}
        <strong>Open … in new tab</strong> for fullscreen outside the viewer.
      </>
    ) : doc.kind === "brand-hub" ? (
      <>
        Brand pages: per-brand <strong>intro</strong> and <strong>ecosystem context</strong> from the sidebar.
        Expand a brand menu to switch between nested pages.
      </>
    ) : doc.kind === "master" ? (
      <>
        Master view: use the nested <strong>volume TOC</strong> to jump to sections. Source status, owner, and
        traceability are generated from <code>masterToc.ts</code>.
      </>
    ) : (
      <>
        Diagrams in markdown use <strong>Size</strong> (- / + or %) to scale (saved in this browser).
        Copy/Download exports the original Mermaid SVG. Refresh after editing <code>.md</code> files.
      </>
    );

  return (
    <>
      {narrowDrawerUi && isSidebarExpanded(sidebarMode) ? (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation menu"
          onClick={() => setSidebarMode("collapsed")}
        />
      ) : null}
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          focusMain();
        }}
      >
        Skip to main content
      </a>
      <div
        className={["shell", sidebarModeShellClass(sidebarMode), narrowDrawerUi ? "shell--drawer" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <Sidebar
          docs={DOCS}
          activeAnchor={doc.kind === "master" ? selection.anchor : null}
          activeId={activeId}
          activeTocSubsectionId={selection.sourceSubsectionId}
          activeSlideBrandId={selection.slidesBrandId}
          activeSlideSectionId={selection.slidesSectionId}
          activeBrandNavId={selection.brandNavId}
          activeBrandPageKey={selection.brandPageKey}
          sidebarMode={sidebarMode}
          narrowDrawerUi={narrowDrawerUi}
          footer={sidebarFooter}
          onSelectMasterAnchor={selectMasterAnchor}
          onSelectReferenceDoc={selectReferenceDoc}
          onSelectTocSubsection={selectTocSubsection}
          onSelectSlideSection={selectSlideSection}
          onSelectBrandPage={selectBrandPage}
          onToggleSidebar={toggleSidebar}
          onCloseSidebarForNav={closeSidebarForNav}
        />
        <main
          ref={mainRef}
          id="main-content"
          className={[
            "main",
            narrowDrawerUi && isSidebarCollapsed(sidebarMode) ? "main--drawer-collapsed" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          tabIndex={-1}
        >
          {narrowDrawerUi && isSidebarCollapsed(sidebarMode) ? (
            <nav className="main__drawer-open-bar" aria-label="Site">
              <button
                type="button"
                className="main__drawer-open-btn"
                aria-controls="site-sidebar"
                aria-label="Open navigation menu"
                onClick={() => setSidebarMode("expanded")}
              >
                <span className="main__drawer-open-icon" aria-hidden="true">
                  ☰
                </span>
                <span className="main__drawer-open-label">Menu</span>
              </button>
            </nav>
          ) : null}
          <Suspense fallback={<p className="doc-status">Loading document…</p>}>
            {doc.kind === "architecture" ? (
              <div className="prose prose--wide">
                <ArchitectureDiagramsPage
                  activeDiagramId={selection.diagramId}
                  navigationRevision={selection.revision}
                  onDiagramIdChange={selectArchitectureDiagramId}
                />
              </div>
            ) : doc.kind === "slides-hub" ? (
              <SlideDecksPage
                key={`${selection.slidesBrandId}-${selection.slidesSectionId}`}
                brandId={selection.slidesBrandId}
                sectionId={selection.slidesSectionId}
              />
            ) : doc.kind === "brand-hub" ? (
              <BrandPagesView
                key={`${selection.brandNavId}-${selection.brandPageKey}`}
                accordionId={selection.brandNavId}
                pageKey={selection.brandPageKey}
              />
            ) : (
              <DocumentView
                key={doc.id}
                doc={doc}
                navigationRevision={selection.revision}
                targetAnchor={selection.anchor}
              />
            )}
          </Suspense>
        </main>
      </div>
    </>
  );
}
