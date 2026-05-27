import ecosystemSource from "../../../JCS Business Model Ecosystem.md?raw";
import dictionarySource from "../../../JCS Data Dictionary.md?raw";
import financialReportsSource from "../../../JCS Financial Reports.md?raw";
import nftSource from "../../../JCS NFT Infrastructure.md?raw";
import aiUsageSource from "../../../JCS AI Usage.md?raw";
import rolloutSource from "../../../JCS Phased Rollout Map.md?raw";
import readmeSource from "../../../README.md?raw";
import { masterContentMatrixSource, masterDocumentSource } from "./masterDocument";
import { MASTER_TOC, type TocVolume } from "./masterToc";

export type MarkdownDoc = {
  kind: "markdown";
  id: string;
  title: string;
  description: string;
  source: string;
};

export type MasterDoc = Omit<MarkdownDoc, "kind"> & {
  kind: "master";
  toc: TocVolume[];
};

export type ArchitectureDoc = {
  kind: "architecture";
  id: "architecture";
  title: string;
  description: string;
};

/** Slide hub: no markdown source; rendered by SlideDecksPage. */
export type SlidesHubDoc = {
  kind: "slides-hub";
  id: "slide-decks";
  title: string;
  description: string;
};

/** Brand intro + ecosystem context pages; rendered by BrandPagesView. */
export type BrandHubDoc = {
  kind: "brand-hub";
  id: "brand-pages";
  title: string;
  description: string;
};

export type RenderableDoc = MasterDoc | MarkdownDoc;

export type DocNavItem = RenderableDoc | ArchitectureDoc | SlidesHubDoc | BrandHubDoc;

export const DOCS: DocNavItem[] = [
  {
    kind: "master",
    id: "master",
    title: "Master Document",
    description: "5 volumes, 18 sections, 63 subsections",
    source: masterDocumentSource,
    toc: MASTER_TOC,
  },
  {
    kind: "markdown",
    id: "content-matrix",
    title: "Content Matrix",
    description: "Traceability, status, owners, and source headings",
    source: masterContentMatrixSource,
  },
  {
    kind: "markdown",
    id: "ecosystem",
    title: "Reference: Business Model",
    description: "Full narrative — brands, products, integrations",
    source: ecosystemSource,
  },
  {
    kind: "markdown",
    id: "ai-usage",
    title: "Reference: AI Usage",
    description: "Per-brand AI: CMS, websites, scanner, beats, cross-cutting ads",
    source: aiUsageSource,
  },
  {
    kind: "architecture",
    id: "architecture",
    title: "Architecture Diagrams",
    description: "Ecosystem map, commerce spine + ownership layer, BudBook ER, BudBeat bridge",
  },
  {
    kind: "slides-hub",
    id: "slide-decks",
    title: "Slide decks",
    description: "Google Slides and deck sections by brand",
  },
  {
    kind: "brand-hub",
    id: "brand-pages",
    title: "Brand pages",
    description: "Per-brand intro and ecosystem context",
  },
  {
    kind: "markdown",
    id: "nft",
    title: "Reference: NFT Architecture",
    description: "Membership, drops, passports, royalties, on-chain analytics",
    source: nftSource,
  },
  {
    kind: "markdown",
    id: "rollout",
    title: "Reference: Rollout Map",
    description: "Loops, phases A-F, dependency graph, swimlanes",
    source: rolloutSource,
  },
  {
    kind: "markdown",
    id: "dictionary",
    title: "Reference: Data Dictionary",
    description: "Entities, fields, systems of record",
    source: dictionarySource,
  },
  {
    kind: "markdown",
    id: "financial-reports",
    title: "Reference: Financial Reports",
    description: "Refined model — P&L, segments, cash flow, 18 streams, charts",
    source: financialReportsSource,
  },
  {
    kind: "markdown",
    id: "readme",
    title: "Reference: README & Security",
    description: "Repository workflow, content updates, security notes, assets, CI",
    source: readmeSource,
  },
];
