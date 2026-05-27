import { describe, expect, it } from "vitest";
import { ARCHITECTURE_DIAGRAMS } from "../architecture/diagramSource";
import { filterMarkdownSections, splitMarkdownIntoSections } from "../markdown/sections";
import { slugifyHeadingText } from "../markdown/slug";
import { DOCS } from "./docs";
import { masterContentMatrixSource, masterDocumentSource } from "./masterDocument";
import {
  MASTER_TOC,
  SOURCE_DOCUMENTS,
  flattenSections,
  flattenToc,
  getTocCounts,
  resolveTocRoute,
  type SourceDocumentId,
} from "./masterToc";

function markdownHeadingAnchors(source: string): Set<string> {
  return new Set(
    source
      .split("\n")
      .map((line) => line.match(/^#{1,6}\s+(.+?)\s*$/)?.[1])
      .filter((heading): heading is string => typeof heading === "string")
      .map(slugifyHeadingText)
      .filter(Boolean),
  );
}

describe("master TOC", () => {
  it("matches the configured 5-volume, 18-section, 63-subsection structure", () => {
    expect(getTocCounts()).toEqual({
      volumes: 5,
      sections: 18,
      subsections: 63,
    });
  });

  it("uses unique non-empty anchors across volumes, sections, and subsections", () => {
    const anchors = MASTER_TOC.flatMap((volume) => [
      volume.anchor,
      ...volume.sections.flatMap((section) => [
        section.anchor,
        ...section.subsections.map((subsection) => subsection.anchor),
      ]),
    ]);

    expect(anchors.every(Boolean)).toBe(true);
    expect(new Set(anchors).size).toBe(anchors.length);
  });

  it("keeps every subsection covered by a source document or intentional draft status", () => {
    const uncovered = flattenToc().filter(
      (subsection) =>
        !subsection.sourceDoc && subsection.status !== "net-new" && subsection.status !== "draft",
    );

    expect(uncovered).toEqual([]);
  });

  it("references only known source documents", () => {
    const sourceDocumentIds = new Set<SourceDocumentId>(
      SOURCE_DOCUMENTS.map((sourceDocument) => sourceDocument.id),
    );
    const unknownReferences = flattenToc().flatMap((subsection) => {
      const referencedIds = [subsection.sourceDoc, ...(subsection.relatedSourceDocs ?? [])].filter(
        (sourceDocumentId): sourceDocumentId is SourceDocumentId => typeof sourceDocumentId === "string",
      );
      return referencedIds.filter((sourceDocumentId) => !sourceDocumentIds.has(sourceDocumentId));
    });

    expect(unknownReferences).toEqual([]);
  });

  it("generates master document headings that remain searchable", () => {
    const sections = splitMarkdownIntoSections(masterDocumentSource);
    const sectionTitles = sections.map((section) => section.title);

    expect(sectionTitles).toContain("JCS Master Document");
    expect(sectionTitles).toContain("Volume I — Foundation & Vision");
    expect(sectionTitles).toContain("18. Legal Framework & Partnership Terms");
    expect(filterMarkdownSections(sections, "Phygital claim journey", true).length).toBeGreaterThan(0);
  });

  it("keeps master ownership and BudBook Plus+ language aligned", () => {
    const staleProvider = ["Kl", "ik"].join("");
    const unsupportedHardwareProof = ["NF", "C"].join("");

    expect(masterDocumentSource).not.toContain(staleProvider);
    expect(masterDocumentSource).not.toContain(unsupportedHardwareProof);
    expect(masterDocumentSource).not.toContain("| **Digital Ownership & Loyalty** |");

    for (const brand of ["CŪPR.OS", "CŪPR", "BudBook", "BudBeat"]) {
      expect(masterDocumentSource).toContain(`| **${brand}** |`);
    }

    for (const requiredTerm of ["BudBook Plus+", "BudBook Market", "Thirdweb", "Pinata", "Base", "Polygon"]) {
      expect(masterDocumentSource).toContain(requiredTerm);
    }
  });

  it("renders every configured subsection heading in the master document", () => {
    for (const subsection of flattenToc()) {
      expect(masterDocumentSource).toContain(`#### ${subsection.number} ${subsection.title}`);
    }
  });

  it("preserves contiguous section numbering", () => {
    expect(flattenSections().map((section) => section.number)).toEqual(
      Array.from({ length: 18 }, (_, index) => index + 1),
    );
  });

  it("resolves every subsection to an existing page context", () => {
    const docIds = new Set(DOCS.map((doc) => doc.id));
    const unknownRouteDocIds = flattenToc()
      .map(resolveTocRoute)
      .filter((routeTarget) => !docIds.has(routeTarget.docId));

    expect(unknownRouteDocIds).toEqual([]);
  });

  it("routes architecture subsections to real diagram tabs", () => {
    const diagramIds = new Set(ARCHITECTURE_DIAGRAMS.map((diagram) => diagram.id));
    const invalidArchitectureRoutes = flattenToc()
      .map(resolveTocRoute)
      .filter((routeTarget) => routeTarget.mode === "architecture")
      .filter((routeTarget) => !routeTarget.diagramId || !diagramIds.has(routeTarget.diagramId));

    expect(invalidArchitectureRoutes).toEqual([]);
  });

  it("keeps source and master route anchors resolvable when an anchor is configured", () => {
    const anchorsByDocId = new Map<string, Set<string>>([
      ["master", markdownHeadingAnchors(masterDocumentSource)],
      ["content-matrix", markdownHeadingAnchors(masterContentMatrixSource)],
      ...DOCS.filter((doc) => doc.kind === "markdown").map(
        (doc) => [doc.id, markdownHeadingAnchors(doc.source)] as const,
      ),
    ]);

    const missingAnchors = flattenToc()
      .map((subsection) => ({
        subsection,
        routeTarget: resolveTocRoute(subsection),
      }))
      .filter(({ routeTarget }) => routeTarget.mode !== "architecture" && Boolean(routeTarget.anchor))
      .filter(({ routeTarget }) => !anchorsByDocId.get(routeTarget.docId)?.has(routeTarget.anchor ?? ""));

    expect(missingAnchors).toEqual([]);
  });

  it("routes draft and net-new subsections back to their master placeholders", () => {
    const invalidDraftRoutes = flattenToc()
      .filter((subsection) => subsection.status === "draft" || subsection.status === "net-new")
      .filter((subsection) => {
        const routeTarget = resolveTocRoute(subsection);
        return routeTarget.docId !== "master" || routeTarget.anchor !== subsection.anchor;
      });

    expect(invalidDraftRoutes).toEqual([]);
  });
});
