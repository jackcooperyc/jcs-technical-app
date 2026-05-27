import {
  Children,
  createElement,
  isValidElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import type { RenderableDoc } from "../content/docs";
import { MermaidDiagram } from "../MermaidDiagram";
import { filterMarkdownSections, splitMarkdownIntoSections } from "../markdown/sections";
import { slugifyHeadingText } from "../markdown/slug";

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type HeadingProps = ComponentPropsWithoutRef<"h1"> & {
  children?: ReactNode;
  node?: unknown;
};

function textFromNode(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number" || typeof node === "bigint") return String(node);
  if (Array.isArray(node)) return node.map(textFromNode).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textFromNode(node.props.children);
  return "";
}

function makeHeading(Tag: HeadingTag) {
  return function Heading(props: HeadingProps) {
    const { children, className, node, ...rest } = props;
    void node;
    const id = slugifyHeadingText(textFromNode(children));
    const headingClassName = ["doc-heading", className].filter(Boolean).join(" ");

    return createElement(
      Tag,
      {
        ...rest,
        className: headingClassName,
        id: id || undefined,
        tabIndex: -1,
      },
      children,
    );
  };
}

const markdownComponents: Components = {
  h1: makeHeading("h1"),
  h2: makeHeading("h2"),
  h3: makeHeading("h3"),
  h4: makeHeading("h4"),
  h5: makeHeading("h5"),
  h6: makeHeading("h6"),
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
    if (nodes.length === 1 && isValidElement(nodes[0]) && nodes[0].type === MermaidDiagram) {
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

function DocSearchIcon() {
  return (
    <svg className="doc-search__glyph" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M14.5 14.5L20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

type Props = {
  doc: RenderableDoc;
  navigationRevision?: number;
  targetAnchor?: string | null;
};

export function DocumentView({ doc, navigationRevision = 0, targetAnchor }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [docSearchOpen, setDocSearchOpen] = useState(false);
  const docSearchInputRef = useRef<HTMLInputElement>(null);

  const closeDocSearch = useCallback(() => {
    setSearchQuery("");
    setDocSearchOpen(false);
  }, []);

  useEffect(() => {
    if (!docSearchOpen) return;
    const id = window.requestAnimationFrame(() => docSearchInputRef.current?.focus());
    return () => window.cancelAnimationFrame(id);
  }, [docSearchOpen]);

  useEffect(() => {
    if (!docSearchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDocSearch();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [docSearchOpen, closeDocSearch]);

  useEffect(() => {
    if (targetAnchor) return;
    const id = window.requestAnimationFrame(() => {
      setSearchQuery("");
      setDocSearchOpen(false);
      document.getElementById("main-content")?.scrollTo({ top: 0, left: 0 });
    });
    return () => window.cancelAnimationFrame(id);
  }, [doc.id, navigationRevision, targetAnchor]);

  useEffect(() => {
    if (!targetAnchor) return;

    let scrollFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      setSearchQuery("");
      setDocSearchOpen(false);

      scrollFrame = window.requestAnimationFrame(() => {
        const target = document.getElementById(targetAnchor);
        if (!target) {
          document.getElementById("main-content")?.scrollTo({ top: 0, left: 0 });
          return;
        }
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ block: "start", behavior: prefersReducedMotion ? "auto" : "smooth" });
        if (target instanceof HTMLElement) target.focus({ preventScroll: true });
      });
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(scrollFrame);
    };
  }, [navigationRevision, targetAnchor]);

  const exportMasterMarkdown = useCallback(() => {
    if (doc.kind !== "master") return;
    const blob = new Blob([doc.source], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "JCS-Master-Document.md";
    anchor.rel = "noopener";
    anchor.click();
    URL.revokeObjectURL(url);
  }, [doc]);

  const sections = useMemo(() => {
    return splitMarkdownIntoSections(doc.source);
  }, [doc.source]);

  const visibleSections = useMemo(() => {
    return filterMarkdownSections(sections, searchQuery, docSearchOpen);
  }, [docSearchOpen, searchQuery, sections]);

  return (
    <article className="prose prose--with-doc-search">
      <div className="doc-toolbar" aria-label="Document tools">
        {doc.kind === "master" ? (
          <button
            type="button"
            className="doc-export-btn"
            onClick={exportMasterMarkdown}
            title="Download the full master document as a Markdown file"
          >
            Export .md
          </button>
        ) : null}
        <div className="doc-search" role="search">
          {!docSearchOpen ? (
            <button
              type="button"
              className="doc-search__icon-btn"
              aria-label="Open document search"
              aria-expanded="false"
              title="Search this document"
              onClick={() => setDocSearchOpen(true)}
            >
              <DocSearchIcon />
            </button>
          ) : (
            <div className="doc-search__panel">
              <label className="visually-hidden" htmlFor="doc-search-input">
                Search this document
              </label>
              <input
                ref={docSearchInputRef}
                id="doc-search-input"
                className="doc-search__input"
                type="search"
                value={searchQuery}
                placeholder="Search…"
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="button"
                className="doc-search__close"
                aria-label="Close document search"
                title="Close"
                onClick={closeDocSearch}
              >
                ×
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="doc-sections">
        {visibleSections.map((section) => (
          <section key={section.key} className="doc-section">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
              {section.markdown}
            </ReactMarkdown>
          </section>
        ))}
      </div>
    </article>
  );
}
