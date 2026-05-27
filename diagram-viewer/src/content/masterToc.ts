import { slugifyHeadingText } from "../markdown/slug";

export type TocStatus = "source-ready" | "rewrite-needed" | "net-new" | "draft";
export type TocRoman = "I" | "II" | "III" | "IV" | "V";
export type TocRouteMode = "master" | "source" | "architecture" | "draft";

export type TocRouteTarget = {
  docId: string;
  anchor?: string;
  diagramId?: string;
  mode: TocRouteMode;
};

export const STATUS_LABELS: Record<TocStatus, string> = {
  "source-ready": "Source-ready",
  "rewrite-needed": "Rewrite needed",
  "net-new": "Net-new",
  draft: "Draft / Needs Review",
};

export const SOURCE_DOCUMENTS = [
  {
    id: "ecosystem",
    title: "Business Model Ecosystem",
    file: "JCS Business Model Ecosystem.md",
  },
  {
    id: "ai-usage",
    title: "AI Usage",
    file: "JCS AI Usage.md",
  },
  {
    id: "architecture",
    title: "Architecture Diagrams",
    file: "diagram-viewer/src/architecture/diagramSource.ts",
  },
  {
    id: "nft",
    title: "NFT Architecture",
    file: "JCS NFT Infrastructure.md",
  },
  {
    id: "rollout",
    title: "Phased Rollout Map",
    file: "JCS Phased Rollout Map.md",
  },
  {
    id: "dictionary",
    title: "Data Dictionary",
    file: "JCS Data Dictionary.md",
  },
  {
    id: "financial-reports",
    title: "Financial Reports",
    file: "JCS Financial Reports.md",
  },
  {
    id: "readme",
    title: "Repository README",
    file: "README.md",
  },
] as const;

export type SourceDocumentId = (typeof SOURCE_DOCUMENTS)[number]["id"];

export type TocSubsection = {
  id: string;
  number: string;
  title: string;
  anchor: string;
  sourceDoc?: SourceDocumentId;
  relatedSourceDocs?: SourceDocumentId[];
  sourceHeadings: string[];
  status: TocStatus;
  owner: string;
  lastReviewed: string;
  summary: string;
  routeTarget: TocRouteTarget;
};

export type TocSection = {
  id: string;
  number: number;
  title: string;
  description: string;
  anchor: string;
  subsections: TocSubsection[];
};

export type TocVolume = {
  id: string;
  roman: TocRoman;
  title: string;
  description: string;
  anchor: string;
  sections: TocSection[];
};

type SubsectionInput = {
  sourceDoc?: SourceDocumentId;
  relatedSourceDocs?: SourceDocumentId[];
  sourceHeadings?: string[];
  routeHeading?: string;
  routeTarget?: TocRouteTarget;
  status?: TocStatus;
  owner?: string;
  summary: string;
};

const REVIEW_DATE = "2026-05-12";

const ARCHITECTURE_ROUTE_DIAGRAMS: Record<string, string> = {
  "6.1": "ecosystem-map",
  "6.2": "commerce-data-spine",
  "6.3": "budbook-data-model",
  "6.4": "budbeat-bridge",
};

function routeTargetForSubsection(
  number: string,
  subsectionAnchor: string,
  input: SubsectionInput,
): TocRouteTarget {
  if (input.routeTarget) return input.routeTarget;

  if (input.status === "draft" || input.status === "net-new" || !input.sourceDoc) {
    return {
      docId: "master",
      anchor: subsectionAnchor,
      mode: "draft",
    };
  }

  if (input.sourceDoc === "architecture") {
    return {
      docId: "architecture",
      diagramId: ARCHITECTURE_ROUTE_DIAGRAMS[number],
      mode: "architecture",
    };
  }

  return {
    docId: input.sourceDoc,
    ...(input.routeHeading ? { anchor: slugifyHeadingText(input.routeHeading) } : {}),
    mode: "source",
  };
}

function subsection(number: string, title: string, input: SubsectionInput): TocSubsection {
  const anchor = slugifyHeadingText(`${number} ${title}`);

  return {
    id: `subsection-${number.replace(".", "-")}-${slugifyHeadingText(title)}`,
    number,
    title,
    anchor,
    sourceHeadings: input.sourceHeadings ?? [],
    status: input.status ?? "source-ready",
    owner: input.owner ?? "Strategy",
    lastReviewed: REVIEW_DATE,
    summary: input.summary,
    routeTarget: routeTargetForSubsection(number, anchor, input),
    ...(input.sourceDoc ? { sourceDoc: input.sourceDoc } : {}),
    ...(input.relatedSourceDocs?.length ? { relatedSourceDocs: input.relatedSourceDocs } : {}),
  };
}

function section(
  number: number,
  title: string,
  description: string,
  subsections: TocSubsection[],
): TocSection {
  return {
    id: `section-${number}-${slugifyHeadingText(title)}`,
    number,
    title,
    description,
    anchor: slugifyHeadingText(`${number} ${title}`),
    subsections,
  };
}

function volume(roman: TocRoman, title: string, description: string, sections: TocSection[]): TocVolume {
  return {
    id: `volume-${roman.toLowerCase()}-${slugifyHeadingText(title)}`,
    roman,
    title,
    description,
    anchor: slugifyHeadingText(`Volume ${roman} ${title}`),
    sections,
  };
}

export const MASTER_TOC: TocVolume[] = [
  volume("I", "Foundation & Vision", "Audience-ready context before technical depth.", [
    section(1, "Executive Summary", "A one-page entry point for investors, partners, and builders.", [
      subsection("1.1", "One-page thesis", {
        sourceDoc: "ecosystem",
        relatedSourceDocs: ["financial-reports", "rollout"],
        sourceHeadings: ["Executive Summary", "Funding & Capital Plan", "Phased rollout"],
        routeHeading: "Executive Summary",
        status: "rewrite-needed",
        summary:
          "Condense the ecosystem into the core JCS thesis: one operating layer connecting B2B SaaS, consumer hardware, journal/social behavior, live media, commerce, and ownership data.",
      }),
      subsection("1.2", "Ecosystem snapshot", {
        sourceDoc: "ecosystem",
        sourceHeadings: ["CŪPR.OS", "CŪPR", "BudBook", "BudBeat"],
        routeHeading: "Executive Summary",
        summary:
          "Present the four primary brands as one coordinated system, with digital ownership framed as an embedded CŪPR.OS feature layer.",
      }),
      subsection("1.3", "Strategic opportunity", {
        sourceDoc: "ecosystem",
        relatedSourceDocs: ["financial-reports"],
        sourceHeadings: ["The TAM Expansion Narrative", "Market Context"],
        routeHeading: "5.4 The TAM Expansion Narrative",
        status: "rewrite-needed",
        summary:
          "Frame why JCS can expand from operational software and consumer products into data, media, commerce, and loyalty infrastructure.",
      }),
      subsection("1.4", "Roadmap and funding context", {
        sourceDoc: "rollout",
        relatedSourceDocs: ["financial-reports"],
        sourceHeadings: ["Phased rollout", "Funding & Capital Plan"],
        routeHeading: "3. Phased rollout (what ships when)",
        status: "rewrite-needed",
        summary: "Link the phased roadmap to capital needs, proof points, and investor-facing milestones.",
      }),
    ]),
    section(
      2,
      "Vision & Ecosystem Thesis",
      "The long-range narrative that explains why the ecosystem exists.",
      [
        subsection("2.1", "Founding narrative", {
          sourceDoc: "ecosystem",
          sourceHeadings: ["Executive Summary", "Platform Identity", "Brand Identity"],
          routeHeading: "Executive Summary",
          status: "draft",
          summary:
            "Draft the origin story and market frustration that make the ecosystem feel inevitable; current source material provides product identity but not a complete founding narrative.",
        }),
        subsection("2.2", "Audience and use cases", {
          sourceDoc: "ecosystem",
          sourceHeadings: ["CŪPR.OS", "BudBook", "BudBook Plus+", "BudBeat", "BudBook Pro"],
          routeHeading: "Executive Summary",
          status: "rewrite-needed",
          summary:
            "Define the investor, partner, builder, consumer, creator, and operator audiences and how each uses the JCS system.",
        }),
        subsection("2.3", "Ecosystem loops and flywheels", {
          sourceDoc: "rollout",
          relatedSourceDocs: ["ecosystem"],
          sourceHeadings: [
            "The three loops",
            "How the three loops interlock",
            "Full Ecosystem Revenue Stack",
          ],
          routeHeading: "1. The three loops (reference)",
          summary:
            "Explain the B2B operations loop, consumer commerce loop, and creator/media loop as compounding flywheels.",
        }),
        subsection("2.4", "Strategic moat", {
          sourceDoc: "ecosystem",
          relatedSourceDocs: ["rollout"],
          sourceHeadings: ["Data Moat & Ad Targeting", "Compounding & moat"],
          routeTarget: {
            docId: "rollout",
            anchor: slugifyHeadingText("Phase F — Compounding & moat (full doc vision)"),
            mode: "source",
          },
          status: "rewrite-needed",
          summary:
            "Describe the defensibility created by operational integrations, first-party behavior, UIN inventory, phygital signals, and network participation.",
        }),
      ],
    ),
    section(3, "Product & Brand Portfolio", "The product portfolio and each brand's role in the ecosystem.", [
      subsection("3.1", "CŪPR.OS", {
        sourceDoc: "ecosystem",
        sourceHeadings: [
          "Part 1: CŪPR.OS",
          "Platform Identity",
          "Core Feature Stack",
          "Unified Inventory Network",
        ],
        routeHeading: "Part 1: CŪPR.OS — The B2B SaaS Operating Layer",
        summary:
          "Position CŪPR.OS as the B2B operating layer for websites, CMS, integrations, inventory, ads, and phygital configuration.",
      }),
      subsection("3.2", "CŪPR", {
        sourceDoc: "ecosystem",
        sourceHeadings: ["Part 2: CŪPR", "Brand Identity", "The LockBox", "Extended Product Catalogue"],
        routeHeading: "Part 2: CŪPR — Consumer Utility Smokeware Brand",
        summary:
          "Define CŪPR as the consumer utility smokeware brand and physical catalogue that feeds product demand and ownership events.",
      }),
      subsection("3.3", "BudBook", {
        sourceDoc: "ecosystem",
        relatedSourceDocs: ["dictionary"],
        sourceHeadings: [
          "Part 3: BudBook",
          "Personal Features",
          "Social Features",
          "BudBook Plus+",
          "BudBook Market",
          "BudBook Pro",
        ],
        routeHeading: "Part 3: BudBook — Personal Cannabis Journal & Social Platform",
        summary:
          "Describe BudBook as the cannabis journal, social graph, commerce gateway, Plus+ consumer marketplace membership, and business-facing Pro bridge.",
      }),
      subsection("3.4", "BudBeat", {
        sourceDoc: "ecosystem",
        relatedSourceDocs: ["ai-usage"],
        sourceHeadings: ["Part 4: BudBeat", "Core Technical Features", "Media & Content Features"],
        routeHeading: "Part 4: BudBeat — Live Video Performance Platform",
        summary:
          "Describe BudBeat as the live performance and media layer connected to BudBook identity, classes, sessions, and creator monetization.",
      }),
    ]),
    section(
      4,
      "Market & Business Model Overview",
      "Market context, revenue architecture, segments, and economic logic.",
      [
        subsection("4.1", "Market context", {
          sourceDoc: "financial-reports",
          sourceHeadings: ["Market Context", "Business Overview"],
          routeHeading: "Market Context",
          summary:
            "Summarize the market conditions and category-level opportunity used by the financial model.",
        }),
        subsection("4.2", "Revenue architecture", {
          sourceDoc: "financial-reports",
          relatedSourceDocs: ["ecosystem"],
          sourceHeadings: [
            "Revenue Model — Detailed",
            "18-Stream Revenue Map",
            "Full Ecosystem Revenue Stack",
          ],
          routeHeading: "Revenue Model — Detailed",
          summary:
            "Unify SaaS, product sales, affiliate commerce, media, BudBook Plus+ subscriptions, NFT/passport fees, ads, and analytics into one revenue architecture.",
        }),
        subsection("4.3", "Customer segments", {
          sourceDoc: "ecosystem",
          relatedSourceDocs: ["financial-reports"],
          sourceHeadings: ["CŪPR.OS", "BudBook", "BudBeat", "Segment P&L"],
          routeHeading: "Part 1: CŪPR.OS — The B2B SaaS Operating Layer",
          status: "rewrite-needed",
          summary:
            "Define the customers and participants behind each revenue stream, including retailers, brands, consumers, creators, and partners.",
        }),
        subsection("4.4", "Ecosystem economics", {
          sourceDoc: "financial-reports",
          sourceHeadings: ["Unit Economics", "Segment P&L", "Key Operating & Financial Metrics"],
          routeHeading: "Unit Economics",
          summary:
            "Explain how unit economics and segment P&Ls roll up into the total ecosystem financial model.",
        }),
      ],
    ),
  ]),
  volume(
    "II",
    "Technology & Architecture",
    "AI, architecture, ownership infrastructure, and security controls.",
    [
      section(
        5,
        "AI Strategy & Usage",
        "AI capabilities by product line and cross-cutting commercial context.",
        [
          subsection("5.1", "AI principles", {
            sourceDoc: "ai-usage",
            sourceHeadings: ["How to read this page", "Commercial / cost context"],
            routeHeading: "How to read this page",
            status: "rewrite-needed",
            owner: "Product",
            summary:
              "State the practical AI principles: assistive workflows, compliance-aware generation, cost discipline, and explicit human review where risk is high.",
          }),
          subsection("5.2", "CŪPR.OS AI", {
            sourceDoc: "ai-usage",
            sourceHeadings: [
              "CŪPR.OS — B2B operating layer",
              "1-Click Website Creation",
              "Compliance-Trained AI Studio",
            ],
            routeHeading: "CŪPR.OS — B2B operating layer",
            owner: "Product",
            summary:
              "Document website generation, CMS assistance, compliance-trained publishing workflows, and operational intelligence for CŪPR.OS.",
          }),
          subsection("5.3", "BudBook AI", {
            sourceDoc: "ai-usage",
            sourceHeadings: [
              "BudBook",
              "Cannabis Product Scanner",
              "Terpene–effect correlation engine",
              "Personalization",
            ],
            routeHeading: "BudBook — Journal, social, and commerce gateway",
            owner: "Product",
            summary:
              "Document scanner, journal intelligence, terpene/effect insights, personalization, and consumer-facing verification touchpoints.",
          }),
          subsection("5.4", "BudBeat AI", {
            sourceDoc: "ai-usage",
            sourceHeadings: [
              "BudBeat",
              "AI Beats / Personal Crate",
              "Community Library",
              "BudBeat Pro",
              "Beat Marketplace",
            ],
            routeHeading: "BudBeat — Live performance & media",
            owner: "Product",
            summary:
              "Document AI-assisted beat discovery, creator tooling, community library behavior, Pro tier usage, and marketplace monetization.",
          }),
        ],
      ),
      section(
        6,
        "System Architecture",
        "Interactive architecture diagrams and their operating implications.",
        [
          subsection("6.1", "Ecosystem map", {
            sourceDoc: "architecture",
            relatedSourceDocs: ["ecosystem", "rollout"],
            sourceHeadings: ["Ecosystem map", "JCS Ecosystem", "Phased rollout"],
            owner: "Engineering",
            summary:
              "Show how CŪPR.OS, CŪPR, BudBook, BudBook Plus+, BudBook Market, BudBeat, BudBook Pro, Shop, My Shops, the UIN, and embedded ownership infrastructure fit together.",
          }),
          subsection("6.2", "Commerce and data spine", {
            sourceDoc: "architecture",
            relatedSourceDocs: ["ecosystem", "rollout"],
            sourceHeadings: ["Commerce and intelligence spine", "How it flows through CŪPR.OS"],
            owner: "Engineering",
            summary:
              "Map discovery, operational integrations, CMS, ads, UIN, Shop, claims, wallets, and cohort signals without mixing POS rows into NFT payloads.",
          }),
          subsection("6.3", "BudBook data model", {
            sourceDoc: "architecture",
            relatedSourceDocs: ["dictionary"],
            sourceHeadings: ["BudBook core data model", "BudBook — core entities"],
            owner: "Engineering",
            summary:
              "Summarize user, stash, session, Cannadex, dispensary, social, shop, and passport relationships.",
          }),
          subsection("6.4", "BudBeat bridge", {
            sourceDoc: "architecture",
            relatedSourceDocs: ["ecosystem", "dictionary"],
            sourceHeadings: ["BudBook to BudBeat bridge", "BudBeat — Live performance & media"],
            owner: "Engineering",
            summary:
              "Explain BudBook as the identity and journal system of record for BudBeat sessions, classes, gated rooms, and session sync.",
          }),
        ],
      ),
      section(
        7,
        "NFT & Phygital Ownership Infrastructure",
        "Membership, drops, passports, royalties, analytics, and ownership-event framing.",
        [
          subsection("7.1", "Ownership thesis", {
            sourceDoc: "nft",
            relatedSourceDocs: ["ecosystem"],
            sourceHeadings: ["Why this is a CUPR.OS layer", "The Reframe: Ownership Events, Not NFT Sales"],
            routeHeading: "Why this is a CUPR.OS layer (not “a BudBook feature”)",
            owner: "Product",
            summary:
              "Frame NFT infrastructure as ownership-event utility and verification, not speculative NFT sales.",
          }),
          subsection("7.2", "Identity, wallet, and membership", {
            sourceDoc: "nft",
            relatedSourceDocs: ["dictionary"],
            sourceHeadings: ["Identity", "WalletLink", "MembershipTier", "UserTierEntitlement"],
            routeHeading: "Identity",
            owner: "Engineering",
            summary:
              "Document wallet links, membership tiers, user entitlements, embedded/external wallet options, and gated access.",
          }),
          subsection("7.3", "Drops, passports, and verification", {
            sourceDoc: "nft",
            relatedSourceDocs: ["dictionary"],
            sourceHeadings: [
              "BrandDrop",
              "ProductPassport",
              "PhygitalVerification",
              "Phygital verification → BudBook Stash passport",
            ],
            routeHeading: "Diagram: Phygital verification → BudBook Stash passport",
            owner: "Engineering",
            summary:
              "Document drops, allowlists, mint windows, metadata references, physical product passports, QR/serial verification, and claim resolution.",
          }),
          subsection("7.4", "Royalties and analytics", {
            sourceDoc: "nft",
            relatedSourceDocs: ["dictionary", "ecosystem"],
            sourceHeadings: [
              "Commerce",
              "Analytics",
              "RoyaltySplitRule",
              "On-chain events → audiences → ad activation",
            ],
            routeHeading: "Diagram: Royalties and splits (platform + collaborators)",
            owner: "Engineering",
            summary:
              "Document primary sales, checkout sessions, royalty splits, event indexing, audience segments, and ad activation use cases.",
          }),
        ],
      ),
      section(
        8,
        "Security, Privacy & Compliance Architecture",
        "The missing fourth technical pillar: controls, privacy, and compliance posture.",
        [
          subsection("8.1", "App and content security", {
            sourceDoc: "readme",
            sourceHeadings: ["Security Notes", "CI", "Content Updates"],
            routeHeading: "Security Notes",
            status: "rewrite-needed",
            owner: "Security",
            summary:
              "Capture current viewer safeguards: strict Mermaid rendering, SVG sanitization, reviewed public links, headers, dependency audit, and build checks.",
          }),
          subsection("8.2", "Data protection controls", {
            sourceDoc: "dictionary",
            sourceHeadings: ["Systems of record", "BudBook — core entities", "CUPR.OS — B2B"],
            routeHeading: "2. Systems of record (high level)",
            status: "draft",
            owner: "Data Governance",
            summary:
              "Draft the privacy controls needed around identity, wallet links, journal data, operational integrations, partner accounts, and analytics cohorts.",
          }),
          subsection("8.3", "Compliance risk controls", {
            sourceDoc: "ecosystem",
            relatedSourceDocs: ["financial-reports"],
            sourceHeadings: ["Regulatory Architecture", "Key Risks & Mitigations", "Risk Register"],
            routeHeading: "5.8 Regulatory Architecture",
            status: "rewrite-needed",
            owner: "Legal",
            summary:
              "Connect compliance-trained CMS workflows, cannabis advertising constraints, token-risk framing, and mitigation ownership.",
          }),
        ],
      ),
    ],
  ),
  volume("III", "Execution & Operations", "Roadmap, KPIs, team model, user journeys, and SOPs.", [
    section(9, "Phased Rollout & Roadmap", "What ships when and why order matters.", [
      subsection("9.1", "Three-loop reference model", {
        sourceDoc: "rollout",
        sourceHeadings: ["The three loops", "How the three loops interlock"],
        routeHeading: "1. The three loops (reference)",
        owner: "Operations",
        summary:
          "Use the three-loop model as the operating reference for sequencing and dependency decisions.",
      }),
      subsection("9.2", "Phases A-F", {
        sourceDoc: "rollout",
        sourceHeadings: ["Phased rollout", "Phase A", "Phase B", "Phase C", "Phase D", "Phase E", "Phase F"],
        routeHeading: "3. Phased rollout (what ships when)",
        owner: "Operations",
        summary:
          "Preserve the A-F roadmap from closed B2B loop through UIN, BudBook core, Shop/My Shops, BudBeat, and compounding moat.",
      }),
      subsection("9.3", "Dependency graph", {
        sourceDoc: "rollout",
        sourceHeadings: ["Phases as a dependency graph"],
        routeHeading: "4. Phases as a dependency graph (order matters)",
        owner: "Operations",
        summary:
          "Make phase ordering explicit so implementation, hiring, and fundraising decisions follow dependency reality.",
      }),
      subsection("9.4", "Swimlanes", {
        sourceDoc: "rollout",
        sourceHeadings: ["Swimlane: who touches which loop per phase"],
        routeHeading: "5. Swimlane: who touches which loop per phase",
        owner: "Operations",
        summary:
          "Show which product and business loops are active in each phase and who must coordinate across them.",
      }),
    ]),
    section(10, "KPI Framework", "Metrics that prove traction and operating health.", [
      subsection("10.1", "North-star metrics", {
        sourceDoc: "financial-reports",
        sourceHeadings: ["Key Operating & Financial Metrics"],
        routeHeading: "Key Operating & Financial Metrics",
        status: "rewrite-needed",
        owner: "Finance",
        summary:
          "Draft the ecosystem-level metrics that should be reviewed first: revenue, active partners, consumer activation, retention, and contribution margin.",
      }),
      subsection("10.2", "Segment KPIs", {
        sourceDoc: "financial-reports",
        sourceHeadings: ["Segment P&L", "BudBook App Funnel", "CUPR.OS SaaS Unit Economics"],
        routeHeading: "Segment P&L",
        status: "rewrite-needed",
        owner: "Finance",
        summary:
          "Break KPIs down by CŪPR.OS, CŪPR physical, BudBook, BudBeat, UIN, and ownership infrastructure.",
      }),
      subsection("10.3", "Reporting cadence", {
        status: "net-new",
        owner: "Operations",
        summary:
          "Define weekly operating review, monthly financial review, quarterly investor update, and board/advisor reporting cadence.",
      }),
    ]),
    section(11, "Team, Governance & Resourcing", "Who owns execution and how decisions move.", [
      subsection("11.1", "Leadership and ownership", {
        status: "net-new",
        owner: "Operations",
        summary:
          "Define accountable owners for product, engineering, operations, finance, legal/compliance, growth, partnerships, and data governance.",
      }),
      subsection("11.2", "Hiring and headcount", {
        sourceDoc: "financial-reports",
        sourceHeadings: ["Headcount", "Operating Expenses"],
        routeHeading: "Headcount",
        status: "rewrite-needed",
        owner: "Finance",
        summary:
          "Tie hiring plan and headcount assumptions to phases, burn, operating needs, and funding milestones.",
      }),
      subsection("11.3", "Decision rights", {
        status: "net-new",
        owner: "Operations",
        summary:
          "Define which decisions sit with product, engineering, legal/compliance, finance, and executive ownership to prevent execution ambiguity.",
      }),
    ]),
    section(12, "User Journeys", "End-to-end flows for the ecosystem's highest-value participants.", [
      subsection("12.1", "B2B partner journey", {
        sourceDoc: "ecosystem",
        relatedSourceDocs: ["rollout"],
        sourceHeadings: ["CŪPR.OS", "Phase A", "Phase B", "Operational integrations"],
        routeHeading: "Part 1: CŪPR.OS — The B2B SaaS Operating Layer",
        status: "rewrite-needed",
        owner: "Product",
        summary:
          "Map partner onboarding from website/CMS setup through integrations, UIN participation, ads, analytics, and phygital configuration.",
      }),
      subsection("12.2", "Consumer journal and shop journey", {
        sourceDoc: "ecosystem",
        relatedSourceDocs: ["rollout", "dictionary"],
        sourceHeadings: [
          "BudBook",
          "BudBook Plus+",
          "BudBook Market",
          "Shop + My Shops",
          "BudBook core entities",
        ],
        routeHeading: "Part 3: BudBook — Personal Cannabis Journal & Social Platform",
        status: "rewrite-needed",
        owner: "Product",
        summary:
          "Map consumer identity, stash, sessions, social graph, My Shops, Shop, BudBook Plus+ upgrade, BudBook Market access, recommendations, and commerce conversion.",
      }),
      subsection("12.3", "Creator and performer journey", {
        sourceDoc: "ecosystem",
        relatedSourceDocs: ["ai-usage"],
        sourceHeadings: ["BudBeat", "BudBeat Pro", "AI Beats / Personal Crate", "Beat Marketplace"],
        routeHeading: "Part 4: BudBeat — Live Video Performance Platform",
        status: "rewrite-needed",
        owner: "Product",
        summary:
          "Map creator flow through BudBook identity, BudBeat rooms, AI-assisted media, tipping, Pro analytics, and marketplace monetization.",
      }),
      subsection("12.4", "Phygital claim journey", {
        sourceDoc: "nft",
        relatedSourceDocs: ["dictionary", "architecture"],
        sourceHeadings: ["Phygital verification", "ProductPassport", "Post-purchase claim"],
        routeHeading: "Diagram: Phygital verification → BudBook Stash passport",
        owner: "Product",
        summary:
          "Map purchase, QR/serial proof, wallet-optional claim, passport issuance, BudBook stash attachment, and downstream analytics.",
      }),
    ]),
    section(13, "SOPs & Operating Cadence", "Repeatable operating procedures needed to run the business.", [
      subsection("13.1", "Content and compliance publishing", {
        sourceDoc: "ai-usage",
        relatedSourceDocs: ["readme"],
        sourceHeadings: ["Compliance-Trained AI Studio", "Content Updates", "Security Notes"],
        routeHeading: "Compliance-Trained AI Studio (CMS)",
        status: "draft",
        owner: "Operations",
        summary:
          "Draft the SOP for AI-assisted content creation, compliance review, publishing, asset handling, and release verification.",
      }),
      subsection("13.2", "Partner onboarding", {
        sourceDoc: "rollout",
        relatedSourceDocs: ["ecosystem"],
        sourceHeadings: ["Phase A", "Phase B", "CŪPR.OS"],
        routeHeading: "Phase A — Foundations & a minimal **closed** B2B loop",
        status: "draft",
        owner: "Operations",
        summary:
          "Draft the SOP for qualifying, onboarding, configuring, supporting, and expanding B2B partners.",
      }),
      subsection("13.3", "Support and incident cadence", {
        sourceDoc: "readme",
        sourceHeadings: ["CI", "Security Notes"],
        routeHeading: "CI",
        status: "draft",
        owner: "Operations",
        summary:
          "Draft escalation paths and review cadence for bugs, support requests, security events, compliance issues, and deployment incidents.",
      }),
    ]),
  ]),
  volume("IV", "Finance & Risk", "Financial model, fundraising, and risk management.", [
    section(
      14,
      "Financial Model & Unit Economics",
      "Financial assumptions, statements, economics, and charts.",
      [
        subsection("14.1", "Operating assumptions", {
          sourceDoc: "financial-reports",
          sourceHeadings: ["Operating Assumptions"],
          routeHeading: "Operating Assumptions",
          owner: "Finance",
          summary:
            "Capture assumptions for CŪPR.OS, CŪPR products, BudBook, BudBeat, Digital Ownership & Loyalty, and headcount.",
        }),
        subsection("14.2", "Revenue and P&L", {
          sourceDoc: "financial-reports",
          sourceHeadings: ["Revenue Model — Detailed", "3-Year Profit & Loss Statement"],
          routeHeading: "Revenue Model — Detailed",
          owner: "Finance",
          summary: "Present revenue by stream and the consolidated P&L model.",
        }),
        subsection("14.3", "Cash flow and unit economics", {
          sourceDoc: "financial-reports",
          sourceHeadings: ["Cash Flow Statement", "Unit Economics"],
          routeHeading: "Cash Flow Statement",
          owner: "Finance",
          summary:
            "Present cash movement, free cash flow, SaaS unit economics, physical product margins, Digital Ownership & Loyalty economics, and BudBook funnel economics.",
        }),
        subsection("14.4", "Segment P&L and charts", {
          sourceDoc: "financial-reports",
          sourceHeadings: ["Segment P&L", "Visual chart suite"],
          routeHeading: "Segment P&L",
          owner: "Finance",
          summary:
            "Show segment contribution, revenue mix, gross margins, EBITDA, free cash flow, LTV/CAC, and opex charts.",
        }),
      ],
    ),
    section(15, "Fundraising & Capital Plan", "Use of funds and investor materials.", [
      subsection("15.1", "Use of funds", {
        sourceDoc: "financial-reports",
        sourceHeadings: ["Funding & Capital Plan"],
        routeHeading: "Funding & Capital Plan",
        owner: "Finance",
        summary:
          "Connect capital raised to hiring, product development, inventory, marketing, integrations, and runway.",
      }),
      subsection("15.2", "Investor materials and data room", {
        status: "net-new",
        owner: "Finance",
        summary:
          "Define data room structure, investor FAQ, model package, roadmap evidence, product demos, diligence docs, and update cadence.",
      }),
    ]),
    section(
      16,
      "Risk Register & Mitigation Plan",
      "Known risks, mitigations, owners, and escalation triggers.",
      [
        subsection("16.1", "Risk register", {
          sourceDoc: "financial-reports",
          relatedSourceDocs: ["ecosystem"],
          sourceHeadings: ["Risk Register", "Key Risks & Mitigations"],
          routeHeading: "Risk Register",
          owner: "Operations",
          summary:
            "Preserve the current risk register and connect financial, regulatory, technical, market, and execution risks.",
        }),
        subsection("16.2", "Mitigations and owners", {
          sourceDoc: "ecosystem",
          relatedSourceDocs: ["financial-reports"],
          sourceHeadings: ["Key Risks & Mitigations", "Risk Register"],
          routeHeading: "Part 7: Key Risks & Mitigations",
          status: "rewrite-needed",
          owner: "Operations",
          summary: "Assign risk owners and turn mitigation notes into accountable operating actions.",
        }),
        subsection("16.3", "Contingency triggers", {
          sourceDoc: "financial-reports",
          sourceHeadings: ["Risk Register", "Cash Flow Summary"],
          routeHeading: "Risk Register",
          status: "draft",
          owner: "Finance",
          summary:
            "Draft thresholds that trigger budget changes, phase gates, legal review, vendor replacement, or product sequencing changes.",
        }),
      ],
    ),
  ]),
  volume("V", "Data & Legal", "Data governance, legal posture, and partner terms.", [
    section(
      17,
      "Data Dictionary & Governance",
      "Data definitions and governance layer beneath the ecosystem.",
      [
        subsection("17.1", "Conventions and systems of record", {
          sourceDoc: "dictionary",
          sourceHeadings: ["Conventions", "Systems of record"],
          routeHeading: "1. Conventions",
          owner: "Data Governance",
          summary: "Preserve naming conventions, system boundaries, and authoritative data ownership rules.",
        }),
        subsection("17.2", "Entities by product line", {
          sourceDoc: "dictionary",
          sourceHeadings: [
            "BudBook — core entities",
            "CUPR.OS — B2B",
            "Unified Inventory Network",
            "NFT infrastructure",
          ],
          routeHeading: "3. BudBook — core entities",
          owner: "Data Governance",
          summary:
            "Organize entity definitions across BudBook, BudBeat, CŪPR.OS, UIN, consumer commerce, CŪPR, and NFT infrastructure.",
        }),
        subsection("17.3", "Data governance and revisions", {
          sourceDoc: "dictionary",
          sourceHeadings: ["Entity relationship summary", "Revision"],
          routeHeading: "10. Entity relationship summary (text)",
          status: "rewrite-needed",
          owner: "Data Governance",
          summary:
            "Add governance ownership, revision cadence, source-of-truth rules, and schema-change review discipline.",
        }),
      ],
    ),
    section(
      18,
      "Legal Framework & Partnership Terms",
      "Regulatory, commercial, IP, token, and vendor terms.",
      [
        subsection("18.1", "Regulatory framework", {
          sourceDoc: "ecosystem",
          relatedSourceDocs: ["financial-reports"],
          sourceHeadings: ["Regulatory Architecture", "Risk Register"],
          routeHeading: "5.8 Regulatory Architecture",
          status: "rewrite-needed",
          owner: "Legal",
          summary:
            "Draft the legal framework around cannabis compliance, advertising constraints, data privacy, claims, tokens, and consumer protections.",
        }),
        subsection("18.2", "Commercial and partnership terms", {
          status: "net-new",
          owner: "Legal",
          summary:
            "Define template terms for B2B SaaS, partner inventory hosting, affiliate commerce, sponsorships, creator programs, and marketplace participation.",
        }),
        subsection("18.3", "IP, token, and vendor terms", {
          sourceDoc: "nft",
          relatedSourceDocs: ["ecosystem"],
          sourceHeadings: [
            "Token Architecture",
            "Gas Chain Strategy",
            "Regulatory Architecture",
            "Thirdweb, Pinata, Base, and Polygon responsibilities",
          ],
          routeHeading: "5.5 Token Architecture: ERC-1155 (via Thirdweb)",
          status: "draft",
          owner: "Legal",
          summary:
            "Draft treatment of IP ownership, media rights, token utility, royalty rules, vendor responsibilities, and Thirdweb, Pinata, Base, or Polygon terms.",
        }),
      ],
    ),
  ]),
];

export function flattenToc(volumes: TocVolume[] = MASTER_TOC): TocSubsection[] {
  return volumes.flatMap((tocVolume) => tocVolume.sections.flatMap((tocSection) => tocSection.subsections));
}

export function flattenSections(volumes: TocVolume[] = MASTER_TOC): TocSection[] {
  return volumes.flatMap((tocVolume) => tocVolume.sections);
}

export function getTocCounts(volumes: TocVolume[] = MASTER_TOC) {
  return {
    volumes: volumes.length,
    sections: flattenSections(volumes).length,
    subsections: flattenToc(volumes).length,
  };
}

export function getSourceDocument(id: SourceDocumentId) {
  return SOURCE_DOCUMENTS.find((sourceDocument) => sourceDocument.id === id);
}

export function resolveTocRoute(subsection: TocSubsection): TocRouteTarget {
  return subsection.routeTarget;
}
