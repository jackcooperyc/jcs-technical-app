import { Children, isValidElement, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";
import { ArchitectureDiagramsPage } from "./ArchitectureDiagramsPage";
import { MermaidDiagram } from "./MermaidDiagram";

import ecosystemSource from "../../JCS Business Model Ecosystem.md?raw";
import dictionarySource from "../../JCS Data Dictionary.md?raw";
import rolloutSource from "../../JCS Phased Rollout Map.md?raw";

type MarkdownDoc = {
  kind: "markdown";
  id: string;
  title: string;
  description: string;
  source: string;
};

type ArchitectureDoc = {
  kind: "architecture";
  id: "architecture";
  title: string;
  description: string;
};

type DocNavItem = MarkdownDoc | ArchitectureDoc;

type SidebarQuickLink = {
  id: string;
  title: string;
  href: string;
  imageSrc: string;
  /** Height multiplier vs 2.75rem baseline; omit for 1 */
  logoScale?: number;
};

const SIDEBAR_QUICK_LINKS: SidebarQuickLink[] = [
  {
    id: "cupr-os",
    title: "CUPR.OS App",
    href: "https://c-pros-217895678902.us-west1.run.app/",
    imageSrc: "/cuproslogowhitev2.png",
    logoScale: 1.25,
  },
  {
    id: "lockbox-3d",
    title: "LockBox 3D Model",
    href: "https://cad.onshape.com/documents/b761ae51a9ef80fc0e63aa8a/w/d0bf62c7458d375effcc6ae3/e/354dda445d79e38c45fa7478?renderMode=0&uiState=69ff74a8cbc837332907248f",
    imageSrc: "/CUPRBRANDLOGOWHITE.png",
    logoScale: 1.2,
  },
  {
    id: "budbook",
    title: "BudBook App",
    href: "https://budbook.base44.app",
    imageSrc: "/BudBookLogoGradientBG.png",
    logoScale: 1.3225,
  },
  {
    id: "budbeat",
    title: "BudBeat App",
    href: "http://localhost:3002/budbeat-app",
    imageSrc: "/BudBeatlogo.png",
    logoScale: 1.15,
  },
];

const DOCS: DocNavItem[] = [
  {
    kind: "architecture",
    id: "architecture",
    title: "Architecture diagrams",
    description: "Ecosystem map, commerce spine, BudBook ER model, BudBeat bridge",
  },
  {
    kind: "markdown",
    id: "rollout",
    title: "Phased rollout map",
    description: "Loops, phases A–F, dependency graph, swimlanes",
    source: rolloutSource,
  },
  {
    kind: "markdown",
    id: "dictionary",
    title: "Data dictionary",
    description: "Entities, fields, systems of record",
    source: dictionarySource,
  },
  {
    kind: "markdown",
    id: "ecosystem",
    title: "Business model ecosystem",
    description: "Full narrative — brands, products, integrations",
    source: ecosystemSource,
  },
];

const markdownComponents: Components = {
  table(props) {
    const { children, ...rest } = props;
    return (
      <div className="table-scroll">
        <table {...rest}>{children}</table>
      </div>
    );
  },
  pre({ children }) {
    const nodes = Children.toArray(children);
    if (
      nodes.length === 1 &&
      isValidElement(nodes[0]) &&
      nodes[0].type === MermaidDiagram
    ) {
      return nodes[0];
    }
    return <pre>{children}</pre>;
  },
  code(props) {
    const { className, children, ...rest } = props;
    const match = /language-(\w+)/.exec(className ?? "");
    const lang = match?.[1];
    const code = String(children).replace(/\n$/, "");
    const isInline = !className;

    if (!isInline && lang === "mermaid") {
      return <MermaidDiagram chart={code} />;
    }

    return (
      <code className={className} {...rest}>
        {children}
      </code>
    );
  },
};

const SIDEBAR_STORAGE_KEY = "jcs-sidebar-open";

function readSidebarOpen(): boolean {
  try {
    const v = localStorage.getItem(SIDEBAR_STORAGE_KEY);
    if (v === "0") return false;
    if (v === "1") return true;
  } catch {
    /* ignore */
  }
  return true;
}

const MOBILE_DRAWER_MQ = "(max-width: 900px)";

function readNarrowDrawerUi(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(MOBILE_DRAWER_MQ).matches;
}

export default function App() {
  const [activeId, setActiveId] = useState(DOCS[0].id);
  const [sidebarOpen, setSidebarOpen] = useState(readSidebarOpen);
  const [narrowDrawerUi, setNarrowDrawerUi] = useState(readNarrowDrawerUi);
  const mainRef = useRef<HTMLElement>(null);
  const doc = DOCS.find((d) => d.id === activeId) ?? DOCS[0];

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_DRAWER_MQ);
    const sync = () => setNarrowDrawerUi(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, sidebarOpen ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, [sidebarOpen]);

  useEffect(() => {
    if (!narrowDrawerUi || !sidebarOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [narrowDrawerUi, sidebarOpen]);

  const focusMain = () => {
    window.requestAnimationFrame(() => mainRef.current?.focus());
  };

  return (
    <>
      {narrowDrawerUi && sidebarOpen ? (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation menu"
          onClick={() => setSidebarOpen(false)}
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
        className={[
          "shell",
          sidebarOpen ? "" : "shell--sidebar-collapsed",
          narrowDrawerUi ? "shell--drawer" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="sidebar-rail">
          <aside
            id="site-sidebar"
            className="sidebar"
            aria-label="Site navigation"
            {...(!sidebarOpen ? { "aria-hidden": true } : {})}
            {...(!sidebarOpen ? { inert: true as const } : {})}
          >
            <div className="sidebar__brand">
              <span className="sidebar__logo" aria-hidden="true">
                JCS
              </span>
              <div>
                <h1>Ecosystem viewer</h1>
                <p>Markdown + Mermaid on localhost</p>
              </div>
            </div>
            <nav className="sidebar__nav" aria-label="Documents and diagrams">
              {DOCS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={`sidebar__link ${d.id === activeId ? "sidebar__link--active" : ""}`}
                  aria-current={d.id === activeId ? "page" : undefined}
                  onClick={() => {
                    setActiveId(d.id);
                    if (narrowDrawerUi) setSidebarOpen(false);
                  }}
                >
                  <span className="sidebar__link-title">{d.title}</span>
                  <span className="sidebar__link-desc">{d.description}</span>
                </button>
              ))}
            </nav>
            <div className="sidebar__grow" aria-hidden="true" />
            <nav className="sidebar__quick-links" aria-label="Related products">
              {SIDEBAR_QUICK_LINKS.map((link) => {
                const logoScale = link.logoScale ?? 1;
                const imgW = Math.round(120 * logoScale);
                const imgH = Math.round(48 * logoScale);
                return (
                <a
                  key={link.id}
                  className="sidebar__quick-link"
                  style={
                    {
                      "--qs-logo-scale": logoScale,
                    } as CSSProperties
                  }
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (narrowDrawerUi) setSidebarOpen(false);
                  }}
                >
                  <span className="sidebar__quick-link__thumb">
                    <img
                      src={link.imageSrc}
                      alt=""
                      width={imgW}
                      height={imgH}
                      decoding="async"
                    />
                  </span>
                  <span className="sidebar__quick-link__label">{link.title}</span>
                </a>
              );
              })}
            </nav>
            <footer className="sidebar__footer">
              {doc.kind === "architecture" ? (
                <>
                  Architecture view: use <strong>tabs</strong> or <strong>arrow keys</strong> on the tab strip;
                  open <strong>text outlines</strong> for non-visual access. Diagram <strong>Size</strong> (− / +
                  or %) is saved in this browser.
                </>
              ) : (
                <>
                  Diagrams in markdown use <strong>Size</strong> (− / + or %) to scale (saved in this browser).
                  Copy/Download exports the original Mermaid SVG. Refresh after editing <code>.md</code> files.
                </>
              )}
            </footer>
          </aside>
          <button
            type="button"
            className="sidebar-toggle-tab"
            onClick={() => setSidebarOpen((o) => !o)}
            aria-expanded={!!sidebarOpen}
            aria-controls="site-sidebar"
            title={sidebarOpen ? "Hide navigation panel" : "Show navigation panel"}
          >
            <span className="sidebar-toggle-tab__icon" aria-hidden="true">
              {sidebarOpen ? "◀" : "▶"}
            </span>
            <span className="visually-hidden">
              {sidebarOpen ? "Close navigation menu" : "Open navigation menu"}
            </span>
          </button>
        </div>
        <main
          ref={mainRef}
          id="main-content"
          className="main"
          tabIndex={-1}
        >
          {doc.kind === "architecture" ? (
            <div className="prose prose--wide">
              <ArchitectureDiagramsPage />
            </div>
          ) : (
            <article className="prose">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {doc.source}
              </ReactMarkdown>
            </article>
          )}
        </main>
      </div>
    </>
  );
}
