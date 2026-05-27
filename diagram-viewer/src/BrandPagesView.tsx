import { useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getBrandPage, normalizeBrandPageSelection, type BrandPageKey } from "./content/brandPages";

type Props = {
  accordionId: string | null;
  pageKey: string | null;
};

export function BrandPagesView({ accordionId, pageKey }: Props) {
  const resolved = useMemo(() => normalizeBrandPageSelection(accordionId, pageKey), [accordionId, pageKey]);

  const entry = resolved ? getBrandPage(resolved.accordionId, resolved.pageKey as BrandPageKey) : undefined;

  if (!entry) {
    return (
      <article className="prose">
        <p className="doc-status">Select a brand page from the sidebar.</p>
      </article>
    );
  }

  return (
    <article className="prose">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{entry.markdown}</ReactMarkdown>
    </article>
  );
}
