import { useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type mermaidModule from "mermaid";

const ZOOM_STORAGE_KEY = "jcs-diagram-zoom";
const ZOOM_LEVELS = [0.85, 1, 1.25, 1.5, 1.75, 2, 2.25] as const;

type ZoomLevel = (typeof ZOOM_LEVELS)[number];

function nearestZoomLevel(z: number): ZoomLevel {
  return ZOOM_LEVELS.reduce<ZoomLevel>(
    (best, curr) => (Math.abs(curr - z) < Math.abs(best - z) ? curr : best),
    ZOOM_LEVELS[0],
  );
}

let initialized = false;

/**
 * Global defaults only — each diagram can override via %%{init: ...}%% in the source.
 */
function ensureMermaid(mermaid: typeof mermaidModule) {
  if (initialized) return;
  mermaid.initialize({
    startOnLoad: false,
    theme: "dark",
    securityLevel: "strict",
  });
  initialized = true;
}

const SHADOW_DISPLAY_CSS = `
/*
 * Presentation only — does not modify the copied/downloaded SVG string.
 * Mermaid often emits small intrinsic widths; filling the column improves readability (WCAG).
 */
:host {
  display: block;
  width: 100%;
  box-sizing: border-box;
}
svg {
  display: block;
  width: 100% !important;
  max-width: 100% !important;
  height: auto !important;
}
/* Edge labels + foreignObject text: improve contrast vs thin default strokes */
svg .edgeLabel,
svg .edgeLabel p {
  font-weight: 500;
}
`;

type Props = {
  chart: string;
  /** Prefer over generic aria-label when a visible heading describes the figure */
  labelledBy?: string;
  /** Extra context ids (e.g. summary + outline lists) */
  describedBy?: string;
  /** Safe filename fragment for SVG export */
  exportBasename?: string;
};

function readStoredZoom(): ZoomLevel {
  try {
    const n = Number(localStorage.getItem(ZOOM_STORAGE_KEY));
    if (Number.isFinite(n) && n >= 0.75 && n <= 2.35) return nearestZoomLevel(n);
  } catch {
    /* ignore */
  }
  return 1.5;
}

export function MermaidDiagram({ chart, labelledBy, describedBy, exportBasename }: Props) {
  const reactId = useId().replace(/:/g, "");
  const hostRef = useRef<HTMLDivElement>(null);
  const svgSourceRef = useRef<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [svgReady, setSvgReady] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [zoom, setZoom] = useState<ZoomLevel>(readStoredZoom);

  useLayoutEffect(() => {
    let cancelled = false;
    const run = async () => {
      setError(null);
      setStatusMessage(null);
      setSvgReady(false);
      svgSourceRef.current = null;

      const hostPre = hostRef.current;
      if (hostPre?.shadowRoot) {
        hostPre.shadowRoot.innerHTML = "";
      }

      try {
        const { default: mermaid } = await import("mermaid");
        ensureMermaid(mermaid);
        const { svg } = await mermaid.render(`mm-${reactId}`, chart.trim());
        if (cancelled) return;
        svgSourceRef.current = svg;

        const host = hostRef.current;
        if (!host) return;

        let shadow = host.shadowRoot;
        if (!shadow) {
          shadow = host.attachShadow({ mode: "open" });
        }
        const style = document.createElement("style");
        style.textContent = SHADOW_DISPLAY_CSS;
        const template = document.createElement("template");
        template.innerHTML = svg;
        shadow.replaceChildren(style, template.content.cloneNode(true));
        setSvgReady(true);
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : String(e));
        }
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [chart, reactId]);

  const persistZoom = (z: ZoomLevel) => {
    setZoom(z);
    try {
      localStorage.setItem(ZOOM_STORAGE_KEY, String(z));
    } catch {
      /* ignore */
    }
  };

  const stepZoom = (delta: number) => {
    const snapped = nearestZoomLevel(zoom);
    const i = ZOOM_LEVELS.indexOf(snapped);
    const start = i === -1 ? 2 : i;
    const next = ZOOM_LEVELS[Math.min(ZOOM_LEVELS.length - 1, Math.max(0, start + delta))];
    persistZoom(next);
  };

  const copySvg = async () => {
    const raw = svgSourceRef.current;
    if (!raw) return;
    try {
      await navigator.clipboard.writeText(raw);
      setStatusMessage("SVG source copied.");
    } catch (e) {
      setStatusMessage(e instanceof Error ? `Copy failed: ${e.message}` : "Copy failed.");
    }
  };

  const downloadSvg = () => {
    const raw = svgSourceRef.current;
    if (!raw) return;
    const blob = new Blob([raw], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const safeBase = (exportBasename ?? reactId).replace(/[^\w.-]+/g, "-");
    a.download = `jcs-${safeBase}.svg`;
    a.style.display = "none";
    document.body.append(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    setStatusMessage("SVG download started.");
  };

  if (error) {
    return (
      <figure className="diagram diagram--error">
        <figcaption>Mermaid render error</figcaption>
        <pre>{error}</pre>
      </figure>
    );
  }

  return (
    <figure
      className="diagram"
      aria-label={labelledBy ? undefined : "Diagram"}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      style={
        {
          "--diagram-zoom": String(zoom),
        } as CSSProperties
      }
    >
      <div className="diagram__toolbar" role="toolbar" aria-label="Diagram controls">
        <span className="diagram__badge">Diagram</span>

        <div className="diagram__zoom" role="group" aria-label="Diagram display size">
          <span className="diagram__zoom-label" id={`zoom-label-${reactId}`}>
            Size
          </span>
          <button
            type="button"
            className="diagram__zoom-btn"
            aria-label="Decrease diagram size"
            onClick={() => stepZoom(-1)}
          >
            −
          </button>
          <select
            className="diagram__zoom-select"
            aria-labelledby={`zoom-label-${reactId}`}
            value={zoom}
            onChange={(e) => persistZoom(Number(e.target.value) as ZoomLevel)}
          >
            {ZOOM_LEVELS.map((z) => (
              <option key={z} value={z}>
                {Math.round(z * 100)}%
              </option>
            ))}
          </select>
          <button
            type="button"
            className="diagram__zoom-btn"
            aria-label="Increase diagram size"
            onClick={() => stepZoom(1)}
          >
            +
          </button>
        </div>

        <button type="button" className="diagram__btn" disabled={!svgReady} onClick={() => void copySvg()}>
          Copy SVG source
        </button>
        <button type="button" className="diagram__btn" disabled={!svgReady} onClick={downloadSvg}>
          Download .svg
        </button>
        {statusMessage ? (
          <span className="diagram__status" role="status">
            {statusMessage}
          </span>
        ) : null}
      </div>

      <div className="diagram__viewport">
        <div className="diagram__zoom-target">
          <div className="diagram__shadow-host" ref={hostRef} />
        </div>
      </div>
    </figure>
  );
}

MermaidDiagram.displayName = "MermaidDiagram";
