import { Children, isValidElement, useEffect, useRef, useState } from "react";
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

export default function App() {
  const [activeId, setActiveId] = useState(DOCS[0].id);
  const [sidebarOpen, setSidebarOpen] = useState(readSidebarOpen);
  const mainRef = useRef<HTMLElement>(null);
  const doc = DOCS.find((d) => d.id === activeId) ?? DOCS[0];

  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, sidebarOpen ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, [sidebarOpen]);

  const focusMain = () => {
    window.requestAnimationFrame(() => mainRef.current?.focus());
  };

  return (
    <>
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
        className={
          sidebarOpen ? "shell" : "shell shell--sidebar-collapsed"
        }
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
                  onClick={() => setActiveId(d.id)}
                >
                  <span className="sidebar__link-title">{d.title}</span>
                  <span className="sidebar__link-desc">{d.description}</span>
                </button>
              ))}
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
