import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ARCHITECTURE_DIAGRAMS } from "./architecture/diagramSource";
import { MermaidDiagram } from "./MermaidDiagram";

type Props = {
  activeDiagramId?: string | null;
  navigationRevision?: number;
  /** Fired when the user picks a diagram tab (keeps URL hash in sync). */
  onDiagramIdChange?: (diagramId: string) => void;
};

export function ArchitectureDiagramsPage({
  activeDiagramId,
  navigationRevision = 0,
  onDiagramIdChange,
}: Props) {
  const baseId = useId().replace(/:/g, "");
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectTab = useCallback(
    (next: number, moveFocus: boolean) => {
      const clamped = Math.max(0, Math.min(ARCHITECTURE_DIAGRAMS.length - 1, next));
      setActive(clamped);
      onDiagramIdChange?.(ARCHITECTURE_DIAGRAMS[clamped].id);
      if (moveFocus) {
        queueMicrotask(() => tabRefs.current[clamped]?.focus());
      }
    },
    [onDiagramIdChange],
  );

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = ARCHITECTURE_DIAGRAMS.length - 1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectTab(index === last ? 0 : index + 1, true);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectTab(index === 0 ? last : index - 1, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTab(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectTab(last, true);
    }
  };

  useEffect(() => {
    if (!activeDiagramId) return;
    const next = ARCHITECTURE_DIAGRAMS.findIndex((diagram) => diagram.id === activeDiagramId);
    if (next < 0) return;

    let focusFrame = 0;
    const selectFrame = window.requestAnimationFrame(() => {
      setActive(next);
      focusFrame = window.requestAnimationFrame(() => {
        document.getElementById(`panel-${activeDiagramId}`)?.focus();
      });
    });

    return () => {
      window.cancelAnimationFrame(selectFrame);
      window.cancelAnimationFrame(focusFrame);
    };
  }, [activeDiagramId, navigationRevision]);

  return (
    <div className="architecture">
      <header className="architecture__hero">
        <p className="architecture__eyebrow uin-pill">
          Grounded in JCS Business Model Ecosystem and Phased Rollout Map (NFT module depth: JCS NFT
          Infrastructure)
        </p>
        <h1 id={`${baseId}-page-title`}>Architecture Diagrams</h1>
        <p className="architecture__lede">
          Interactive maps of brands, the commerce and intelligence spine (including CŪPR.OS ownership and
          claim flows), BudBook data, and the BudBeat bridge. Phase sequencing and the dependency graph live
          on the Phased rollout map document (section 4). Use the tab strip or keyboard arrows to move between
          diagrams; expand each outline for a plain-language graph.
        </p>
      </header>

      <nav className="architecture__toc" aria-labelledby={`${baseId}-toc-heading`}>
        <h2 id={`${baseId}-toc-heading`} className="architecture__toc-heading">
          Diagrams on this page
        </h2>
        <ol className="architecture__toc-list">
          {ARCHITECTURE_DIAGRAMS.map((d, i) => (
            <li key={d.id}>
              <button
                type="button"
                className="architecture__toc-link"
                onClick={() => {
                  selectTab(i, false);
                  setTimeout(() => {
                    document.getElementById(`panel-${d.id}`)?.focus();
                  }, 0);
                }}
              >
                {d.title}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="architecture__tabs-wrap">
        <p id={`${baseId}-tab-help`} className="visually-hidden">
          Tab strip with {ARCHITECTURE_DIAGRAMS.length} architecture diagrams. Use left and right arrow keys
          to change the active diagram.
        </p>
        <div
          role="tablist"
          aria-label="Architecture diagrams"
          aria-describedby={`${baseId}-tab-help`}
          aria-orientation="horizontal"
          className="architecture__tablist"
        >
          {ARCHITECTURE_DIAGRAMS.map((d, i) => {
            const selected = i === active;
            return (
              <button
                key={d.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${d.id}`}
                aria-selected={selected ? "true" : "false"}
                aria-controls={`panel-${d.id}`}
                tabIndex={selected ? 0 : -1}
                className={`architecture__tab ${selected ? "architecture__tab--active" : ""}`}
                onClick={() => selectTab(i, false)}
                onKeyDown={(e) => onTabKeyDown(e, i)}
              >
                <span className="architecture__tab-title">{d.title}</span>
                <span className="architecture__tab-meta">{d.summary}</span>
              </button>
            );
          })}
        </div>
      </div>

      {ARCHITECTURE_DIAGRAMS.map((d, i) => {
        const isActive = i === active;
        const titleId = `${baseId}-${d.id}-title`;
        const summaryId = `${baseId}-${d.id}-summary`;
        const outlineId = `${baseId}-${d.id}-outline`;

        return (
          <section
            key={d.id}
            id={`panel-${d.id}`}
            role="tabpanel"
            hidden={!isActive}
            aria-labelledby={`tab-${d.id}`}
            tabIndex={-1}
            className="architecture__panel"
          >
            {isActive ? (
              <>
                <h2 id={titleId} className="architecture__panel-title">
                  {d.title}
                </h2>
                <p id={summaryId} className="architecture__panel-summary">
                  {d.summary}
                </p>

                <details className="architecture__outline">
                  <summary>Structured text outline (screen reader and print friendly)</summary>
                  <ul id={outlineId} className="architecture__outline-list">
                    {d.textOutline.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </details>

                <MermaidDiagram
                  key={d.id}
                  chart={d.chart}
                  labelledBy={titleId}
                  describedBy={`${summaryId} ${outlineId}`}
                  exportBasename={d.id}
                />
              </>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
