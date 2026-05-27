import { ARCHITECTURE_DIAGRAMS } from "../architecture/diagramSource";
import {
  MASTER_TOC,
  SOURCE_DOCUMENTS,
  STATUS_LABELS,
  flattenSections,
  flattenToc,
  getSourceDocument,
  type SourceDocumentId,
  type TocSection,
  type TocSubsection,
  type TocVolume,
} from "./masterToc";

const architectureDiagramBySubsection: Partial<Record<string, string>> = {
  "6.1": "ecosystem-map",
  "6.2": "commerce-data-spine",
  "6.3": "budbook-data-model",
  "6.4": "budbeat-bridge",
};

const overviewDraftBodies: Partial<Record<string, string[]>> = {
  "1.1": [
    "**Draft overview copy**",
    "",
    "The JCS Ecosystem is building the operating layer for cannabis-adjacent commerce: a coordinated system where B2B software, physical products, consumer identity, live media, commerce, and ownership data reinforce one another.",
    "",
    "CŪPR.OS is the commercial spine. It gives dispensaries, smoke shops, cannabis-adjacent brands, and ecosystem partners a single layer for websites, CMS/Ads workflows, channel integrations, operational data, Unified Inventory Network participation, and phygital configuration. CŪPR supplies the physical product catalogue and proprietary hardware that can move through that network. BudBook turns consumer usage, Stash, Sessions, My Shops, Shop activity, BudBook Plus+, and BudBook Market participation into a first-party engagement graph. BudBeat extends that graph into live performance, creator monetization, sponsorships, and media-driven retention. Digital Ownership & Loyalty is embedded inside CŪPR.OS: Thirdweb handles contract deployment, Pinata/IPFS handles metadata storage, and Base or Polygon support product passports, membership passes, loyalty events, royalties, and wallet/audience signals.",
    "",
    "The wedge is practical operator infrastructure: faster compliant content, cleaner storefronts, better inventory and attribution, and new revenue lines that generic marketing software does not provide. The long-term business is a vertically integrated data and commerce ecosystem. As more operators, consumers, products, creators, and partners participate, JCS compounds distribution, first-party data, ownership signals, and switching costs across the full system.",
  ],
  "1.2": [
    "**Draft ecosystem snapshot**",
    "",
    "| Surface | Role in the ecosystem | Primary value |",
    "| --- | --- | --- |",
    "| **CŪPR.OS** | B2B SaaS operating layer | Websites, CMS/Ads, channel and ops integrations, UIN, analytics, and phygital configuration |",
    "| **CŪPR** | Consumer utility smokeware brand | LockBox hardware, stash bags, accessories, consumables, and physical catalogue supply for DTC, wholesale, and UIN channels |",
    "| **BudBook** | Consumer journal, social, and commerce gateway | Identity, Stash, Sessions, product scanner, My Shops, Shop, BudBook Plus+, BudBook Market, loyalty surfaces, and BudBook Pro |",
    "| **BudBeat** | Live performance and media layer | BudBook-gated sessions, creator tools, AI beats, sponsorships, tipping, ticketed rooms, and session writeback to the Journal |",
    "",
    "These are not isolated apps. CŪPR.OS captures the business relationship and embeds Digital Ownership & Loyalty as a feature layer, CŪPR adds product supply, BudBook captures consumer identity and behavior, and BudBeat creates media retention and sponsor inventory. Ownership infrastructure makes eligible commerce traceable and re-marketable without making JCS a blockchain infrastructure company.",
  ],
  "2.1": [
    "**Draft founding narrative**",
    "",
    "JCS starts from a simple operating reality: cannabis and smoke-shop commerce is fragmented at every layer. Operators need compliant digital presence, storefront updates, product distribution, loyalty, attribution, and local demand generation, but the available tools split those workflows across agencies, generic SaaS, marketplaces, POS systems, manual spreadsheets, and social channels that were not designed for regulated commerce.",
    "",
    "The founding insight is that the strongest company in this category will not be a single marketing tool or a single consumer app. It will be the system that connects operator workflows to consumer behavior, product movement, media engagement, and ownership signals. CŪPR.OS began as the B2B control layer for that system, but the ecosystem becomes defensible because each additional surface solves a real adjacent problem: CŪPR creates proprietary physical catalogue depth, BudBook gives consumers a useful personal record, retail gateway, and Plus+ marketplace subscription path, BudBeat turns community engagement into live media, and CŪPR.OS embedded ownership infrastructure makes product and membership activity portable, traceable, and monetizable.",
  ],
  "2.2": [
    "**Draft audience and use cases**",
    "",
    "| Audience | Use case |",
    "| --- | --- |",
    "| **Single-location dispensaries and smoke shops** | Launch and manage a credible digital presence, publish compliant content, connect inventory, and access new product and affiliate revenue without agency overhead |",
    "| **Multi-location operators** | Standardize publishing, storefront, attribution, loyalty, and operational visibility across locations |",
    "| **Cannabis-adjacent brands and product partners** | Reach retail partners through the UIN, configure phygital product/passport flows, and participate in co-marketing or affiliate distribution |",
    "| **Consumers** | Track products and sessions in BudBook, save shops, discover inventory, claim eligible ownership records, and participate in loyalty experiences |",
    "| **Creators and community hosts** | Use BudBeat for live performance, AI-assisted media, ticketed or gated sessions, sponsorships, tipping, and marketplace participation |",
    "| **Investors and strategic partners** | Underwrite a multi-surface ecosystem where B2B SaaS, physical commerce, consumer engagement, media, and ownership infrastructure share one data and distribution loop |",
  ],
  "2.3": [
    "**Draft ecosystem loops**",
    "",
    "The ecosystem compounds through three connected loops.",
    "",
    "The **B2B operations loop** starts in CŪPR.OS: operators connect channels, CMS/Ads workflows, websites, operational integrations, UIN participation, analytics, and embedded ownership configuration. Better operational data improves publishing, attribution, partner value, and retention.",
    "",
    "The **commerce and consumer loop** connects CŪPR.OS, CŪPR, and BudBook. Products move through DTC, wholesale, partner-hosted storefronts, UIN affiliate flows, BudBook Shop, My Shops, and the BudBook Market P2P exchange gated by BudBook Plus+. Consumers save products, shops, sessions, and claimed ownership records, creating a richer first-party engagement layer while CŪPR.OS supplies the embedded ownership rail.",
    "",
    "The **creator and media loop** connects BudBook to BudBeat. BudBook identity, Stash, Classes, and Sessions give BudBeat context; BudBeat creates live events, sponsorship inventory, creator subscriptions, tipping, ticketed access, and session artifacts that write back into BudBook. This makes media activity a retention engine instead of a disconnected entertainment product.",
  ],
  "2.4": [
    "**Draft strategic moat**",
    "",
    "JCS defensibility comes from the combination of vertical specificity and ecosystem depth.",
    "",
    "- **Compliance-native execution:** CŪPR.OS builds regulated-commerce constraints into content, storefront, ad, channel, and workflow decisions instead of treating compliance as a manual review step.",
    "- **Operational integration depth:** POS, menu, inventory, distribution, ERP, compliance, and channel integrations create a live intelligence layer that agencies and generic marketing tools cannot easily replicate.",
    "- **Commerce network effects:** The UIN increases product access, affiliate revenue, partner cross-hosting, and demand aggregation as more retailers and brands participate.",
    "- **First-party consumer graph:** BudBook captures usage, Stash, Sessions, shop affinity, loyalty, and commerce behavior that can improve personalization and retention across the ecosystem.",
    "- **Media and creator retention:** BudBeat adds recurring engagement, sponsorship inventory, creator monetization, and community events tied back to BudBook identity.",
    "- **Ownership and loyalty signals:** CŪPR.OS embedded product passports, membership passes, royalties, and wallet cohorts make eligible product activity traceable without commingling cannabis POS data with on-chain payloads.",
  ],
  "4.2": [
    "**Draft revenue architecture**",
    "",
    "JCS monetizes through a layered revenue architecture rather than a single subscription SKU. The financial model should remain aligned to Base/Pro CŪPR.OS assumptions, UIN participation, physical product lines, consumer subscriptions, media monetization, and CŪPR.OS embedded Digital Ownership & Loyalty.",
    "",
    "| Layer | Revenue streams |",
    "| --- | --- |",
    "| **CŪPR.OS SaaS** | Base and Pro subscriptions, website hosting, CMS/Ads management, operations integration fees, analytics upgrades |",
    "| **Unified Inventory Network** | Generic smokeware wholesale margin, affiliate commissions, partner cross-hosting, print-on-demand margin |",
    "| **CŪPR physical products** | LockBox DTC and wholesale, stash bags, accessories, consumables, subscription delivery, future domestic generic smokeware catalogue |",
    "| **BudBook** | BudBook Plus+ consumer subscriptions, BudBook Pro Business, in-app advertising, commerce gateway participation, loyalty surfaces, BudBook Market access |",
    "| **BudBeat** | BudBeat Pro creator tier, sponsored events, livestream tipping, ticket-gated sessions, NFT/pass-gated sessions, beat marketplace commission |",
    "| **CŪPR.OS ownership infrastructure** | Loyalty/pass minting fees, product passport issuance, secondary market transaction fees, platform royalties, enterprise licensing, wallet/audience analytics |",
    "",
    "The expansion logic is depth per operator, breadth across locations, and ecosystem revenue beyond direct SaaS. CŪPR.OS should remain the primary commercial spine, while CŪPR products, BudBook engagement, BudBeat media, and ownership infrastructure increase partner retention and lifetime value.",
  ],
  "4.3": [
    "**Draft customer segments**",
    "",
    "| Segment | Primary buyer or participant | Core use case |",
    "| --- | --- | --- |",
    "| **Independent dispensaries** | Owner-operator or GM | Digital presence, compliant content, storefront updates, menu visibility, UIN access, loyalty, and attribution |",
    "| **Smoke shops and headshops** | Owner-operator | Product promotion, affiliate commerce, CŪPR catalogue access, local marketing, lightweight operating infrastructure |",
    "| **Multi-location cannabis operators** | Marketing, operations, or growth lead | Standardized workflows, location-level publishing, integrations, analytics, and cross-store coordination |",
    "| **Brands, distributors, and product partners** | Brand/operator partner | UIN distribution, cross-hosting, phygital product configuration, co-marketing, and partner analytics |",
    "| **Consumers** | BudBook user | Journal, Stash, Sessions, shop discovery, product tracking, ownership claims, loyalty, and commerce |",
    "| **Creators and sponsors** | BudBeat host, performer, brand, or BudBook Pro account | Live rooms, sponsorships, creator tools, gated access, tipping, ticketing, and audience analytics |",
    "",
    "The shared theme is infrastructure for teams and communities that are underserved by horizontal software: regulated retailers, cannabis-adjacent product sellers, consumers who want a useful personal cannabis record, and creators building culture around the same retail and product graph.",
  ],
  "3.3": [
    "**Draft BudBook portfolio copy**",
    "",
    "BudBook is the consumer identity, journal, social, and commerce gateway for the ecosystem. Its core product remains the personal cannabis record: Stash, Sessions, QR-powered product scanning, terpene and effect insights, My Shops, and Shop discovery through the Unified Inventory Network.",
    "",
    "**BudBook Plus+** is the consumer subscription tier. Plus+ gates access to **BudBook Market**, a private peer-to-peer exchange for independent buyers and sellers of eligible cannabis-adjacent goods, collectibles, accessories, and verified product-passport items. The tier creates a recurring B2C monetization path without requiring consumers to become business-facing BudBook Pro accounts.",
    "",
    "BudBook Pro remains the B2B/professional tier for dispensaries, brands, smoke shops, creators, influencers, and budtenders. Its role is visibility, loyalty tooling, scoped UIN/POD access, BudBeat sponsorship rights, and analytics. The distinction should stay clean: **BudBook Plus+ = consumer marketplace membership; BudBook Pro = business/professional growth tier.**",
  ],
  "12.2": [
    "**Draft consumer journey copy**",
    "",
    "The consumer journey starts with a BudBook account, then builds value through Stash setup, COA QR scanning, Session logging, shop saves, My Shops loyalty/deal visibility, and Shop discovery. As the user records products and sessions, BudBook becomes the consumer system of record that connects personal insights to retail and commerce behavior.",
    "",
    "A Plus+ upgrade opens **BudBook Market**, the private P2P exchange for independent buyers and sellers. The journey should be framed as: discover or list eligible items, verify marketplace access through Plus+, communicate or transact through the marketplace flow, and retain any eligible product-passport or ownership context in BudBook where available.",
    "",
    "The consumer subscription value is access and trust, not a new data model in this pass. Do not add pricing, marketplace fee percentages, escrow rules, or transaction-policy details until a separate pricing and policy source is approved.",
  ],
};

function escapeTableCell(value: string): string {
  return value.replace(/\|/g, "\\|").replace(/\n/g, "<br />");
}

function sourceDocLabel(sourceDocId?: SourceDocumentId): string {
  if (!sourceDocId) return "No source document yet";
  const sourceDoc = getSourceDocument(sourceDocId);
  return sourceDoc ? `${sourceDoc.title} (${sourceDoc.file})` : sourceDocId;
}

function relatedSourceDocLabels(subsection: TocSubsection): string {
  if (!subsection.relatedSourceDocs?.length) return "None";
  return subsection.relatedSourceDocs.map(sourceDocLabel).join("; ");
}

function routeTargetLabel(subsection: TocSubsection): string {
  const routeTarget = subsection.routeTarget;
  const anchor = routeTarget.anchor ? `#${routeTarget.anchor}` : "";
  const diagram = routeTarget.diagramId ? ` (${routeTarget.diagramId})` : "";
  return `${routeTarget.mode}: ${routeTarget.docId}${anchor}${diagram}`;
}

function sourceTrace(subsection: TocSubsection): string[] {
  const lines = [
    `- **Status:** ${STATUS_LABELS[subsection.status]}`,
    `- **Owner:** ${subsection.owner}`,
    `- **Last reviewed:** ${subsection.lastReviewed}`,
    `- **Route target:** ${routeTargetLabel(subsection)}`,
    `- **Primary source:** ${sourceDocLabel(subsection.sourceDoc)}`,
  ];

  if (subsection.relatedSourceDocs?.length) {
    lines.push(`- **Related sources:** ${relatedSourceDocLabels(subsection)}`);
  }

  if (subsection.sourceHeadings.length > 0) {
    lines.push(`- **Source headings:** ${subsection.sourceHeadings.join("; ")}`);
  }

  return lines;
}

function subsectionBody(subsection: TocSubsection): string[] {
  const draftBody = overviewDraftBodies[subsection.number] ?? [];
  const lines = [
    `#### ${subsection.number} ${subsection.title}`,
    "",
    ...sourceTrace(subsection),
    "",
    subsection.summary,
    ...(draftBody.length ? ["", ...draftBody] : []),
  ];

  const architectureDiagramId = architectureDiagramBySubsection[subsection.number];
  const architectureDiagram = architectureDiagramId
    ? ARCHITECTURE_DIAGRAMS.find((diagram) => diagram.id === architectureDiagramId)
    : undefined;

  if (architectureDiagram) {
    lines.push(
      "",
      `**Embedded architecture source:** ${architectureDiagram.title}`,
      "",
      architectureDiagram.summary,
      "",
      "```mermaid",
      architectureDiagram.chart,
      "```",
    );
  }

  if (subsection.status === "net-new" || !subsection.sourceDoc) {
    lines.push(
      "",
      "> Draft note: this subsection is net-new and should be reviewed before investor-facing distribution.",
    );
  } else if (subsection.status === "draft") {
    lines.push("", "> Draft note: source material exists, but this subsection still needs owner review.");
  } else if (subsection.status === "rewrite-needed") {
    lines.push(
      "",
      "> Rewrite note: source material exists, but it should be condensed or reframed for this master document.",
    );
  }

  return lines;
}

function sectionBody(section: TocSection): string[] {
  return [
    `### ${section.number}. ${section.title}`,
    "",
    section.description,
    "",
    ...section.subsections.flatMap((subsection) => [...subsectionBody(subsection), ""]),
  ];
}

function volumeBody(volume: TocVolume): string[] {
  return [
    `## Volume ${volume.roman} — ${volume.title}`,
    "",
    volume.description,
    "",
    ...volume.sections.flatMap((section) => [...sectionBody(section), ""]),
  ];
}

function tocLines(volumes: TocVolume[]): string[] {
  return volumes.flatMap((volume) => [
    `- [Volume ${volume.roman} — ${volume.title}](#${volume.anchor})`,
    ...volume.sections.flatMap((section) => [
      `  - [${section.number}. ${section.title}](#${section.anchor})`,
      ...section.subsections.map(
        (subsection) => `    - [${subsection.number} ${subsection.title}](#${subsection.anchor})`,
      ),
    ]),
  ]);
}

function sourceDocumentIndex(): string[] {
  return SOURCE_DOCUMENTS.map((sourceDocument) => `- **${sourceDocument.title}:** ${sourceDocument.file}`);
}

export function buildMasterDocument(volumes: TocVolume[] = MASTER_TOC): string {
  const sectionCount = flattenSections(volumes).length;
  const subsectionCount = flattenToc(volumes).length;

  return [
    "# JCS Master Document",
    "",
    `This master document configures the JCS ecosystem into ${volumes.length} volumes, ${sectionCount} sections, and ${subsectionCount} subsections. It is designed as the primary investor, partner, and builder-facing navigation layer while preserving the original source documents as reference material.`,
    "",
    "## How to use this document",
    "",
    "- Start with Volume I for the strategic narrative before moving into implementation detail.",
    "- Use Volume II for AI, architecture, NFT/phygital, security, privacy, and compliance context.",
    "- Use Volume III to operate the business: roadmap, KPIs, team, journeys, and SOPs.",
    "- Use Volume IV for financial model, fundraising, and risk management.",
    "- Use Volume V for data governance, legal posture, and partner terms.",
    "",
    "## Table of Contents",
    "",
    ...tocLines(volumes),
    "",
    "## Source Document Index",
    "",
    ...sourceDocumentIndex(),
    "",
    ...volumes.flatMap((volume) => [...volumeBody(volume), ""]),
    "## Revision",
    "",
    "- **Version:** Master TOC configuration v1",
    "- **Last reviewed:** 2026-05-12",
    "- **Editorial source of truth:** `diagram-viewer/src/content/masterToc.ts`",
    "- **Validation:** app tests verify the 5-volume, 18-section, 63-subsection structure and source traceability.",
  ].join("\n");
}

export function buildMasterContentMatrix(volumes: TocVolume[] = MASTER_TOC): string {
  const rows = flattenToc(volumes).map((subsection) =>
    [
      `${subsection.number} ${subsection.title}`,
      STATUS_LABELS[subsection.status],
      subsection.owner,
      routeTargetLabel(subsection),
      sourceDocLabel(subsection.sourceDoc),
      relatedSourceDocLabels(subsection),
      subsection.sourceHeadings.length ? subsection.sourceHeadings.join("; ") : "None yet",
      subsection.lastReviewed,
    ]
      .map(escapeTableCell)
      .join(" | "),
  );

  return [
    "# JCS Master Content Matrix",
    "",
    "This matrix maps the 63 master subsections to the current source documents, editorial status, owner, and review date. It is generated from the same TOC metadata that drives the app navigation.",
    "",
    "| Subsection | Status | Owner | Route target | Primary source | Related sources | Source headings | Last reviewed |",
    "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ...rows.map((row) => `| ${row} |`),
    "",
    "## Status Definitions",
    "",
    "- **Source-ready:** source material is strong enough to migrate directly with light editing.",
    "- **Rewrite needed:** source material exists, but it needs condensation, reframing, or combination with another source.",
    "- **Net-new:** no current source document exists; create the section from stakeholder input.",
    "- **Draft / Needs Review:** a starter section can be drafted now, but the owner must review before external distribution.",
  ].join("\n");
}

export const masterDocumentSource = buildMasterDocument();
export const masterContentMatrixSource = buildMasterContentMatrix();
