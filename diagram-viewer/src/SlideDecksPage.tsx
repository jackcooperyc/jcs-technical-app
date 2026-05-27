import { useMemo } from "react";
import { getSlideDeckSection, normalizeSlideDeckSelection } from "./config/slideDecks";

type Props = {
  brandId: string | null;
  sectionId: string | null;
};

export function SlideDecksPage({ brandId, sectionId }: Props) {
  const resolved = useMemo(() => normalizeSlideDeckSelection(brandId, sectionId), [brandId, sectionId]);
  const entry = getSlideDeckSection(resolved.brandId, resolved.sectionId);
  const title = entry ? `${entry.title}` : "Slide decks";
  const hasEmbed = Boolean(entry?.embedUrl?.trim());
  const hasOpen = Boolean(entry?.openUrl?.trim());
  const openLabel = entry?.openUrl.trim().includes("docs.google.com")
    ? "Open in Google Slides"
    : `Open ${title} in new tab`;

  return (
    <article className="prose prose--wide slide-decks" aria-labelledby="slide-decks-title">
      <header className="slide-decks__header">
        <h1 id="slide-decks-title" className="slide-decks__title doc-heading">
          {title}
        </h1>
        {entry?.notes ? <p className="slide-decks__notes">{entry.notes}</p> : null}
      </header>

      {hasEmbed ? (
        <div
          className={[
            "slide-decks__frame-wrap uin-glass-card",
            entry?.embedLayout === "viewport" ? "slide-decks__frame-wrap--viewport" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <iframe
            key={`${resolved.brandId}-${resolved.sectionId}`}
            className="slide-decks__frame"
            title={`${entry?.title ?? "Slide deck"} embedded deck`}
            src={entry!.embedUrl.trim()}
            loading="lazy"
            allow="fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      ) : null}

      {hasOpen ? (
        <p className="slide-decks__actions">
          <a
            className="slide-decks__open-link uin-pill"
            href={entry!.openUrl.trim()}
            target="_blank"
            rel="noopener noreferrer"
          >
            {openLabel}
          </a>
        </p>
      ) : null}

      {!hasEmbed && !hasOpen ? (
        <p className="slide-decks__placeholder">
          No embed or link configured for this deck. Add <code>embedUrl</code> and/or <code>openUrl</code> in{" "}
          <code>diagram-viewer/src/config/slideDecks.ts</code>.
        </p>
      ) : null}
    </article>
  );
}
