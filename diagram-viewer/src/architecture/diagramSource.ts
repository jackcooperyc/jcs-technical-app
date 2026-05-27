/**
 * Canonical Mermaid sources for the JCS ecosystem architecture viewer.
 * Kept in TS so the viewer can navigate without parsing markdown.
 *
 * The narrative docs remain canonical for business requirements; this file is
 * canonical for interactive diagram source and accessibility outlines.
 *
 * Aligned with JCS Business Model Ecosystem.md, JCS Phased Rollout Map.md,
 * and high-level touchpoints from JCS NFT Infrastructure.md (CUPR.OS
 * ownership layer; Thirdweb + Pinata + Base/Polygon infrastructure).
 */

export type ArchitectureDiagram = {
  id: string;
  title: string;
  summary: string;
  /** Plain-language graph for screen readers and print. */
  textOutline: string[];
  chart: string;
};

export const ARCHITECTURE_DIAGRAMS: ArchitectureDiagram[] = [
  {
    id: "ecosystem-map",
    title: "Ecosystem map",
    summary:
      "How CŪPR.OS, CŪPR, BudBook, BudBook Plus+, BudBook Market, BudBeat, BudBook Pro, Shop, My Shops, embedded ownership infrastructure, and the Unified Inventory Network form one JCS system (ecosystem Parts 1–5; rollout §3).",
    textOutline: [
      "JCS contains CŪPR.OS (B2B SaaS), CŪPR (consumer brand), BudBook (journal and social), and BudBeat (live video).",
      "CŪPR.OS and CŪPR both feed the Unified Inventory Network; CŪPR.OS configures embedded ownership events on UIN SKUs using Thirdweb, Pinata/IPFS, and Base or Polygon.",
      "Ownership certificates bind to QR or serial payloads; deep NFT modules (wallet auth, indexer) live in JCS NFT Infrastructure.md.",
      "Shop is the consumer gateway to the UIN; My Shops is the retail companion (loyalty, menus, deals) tied to favorited partners — ecosystem Part 3.",
      "BudBook Plus+ gates BudBook Market, the private P2P exchange for independent buyers and sellers.",
      "BudBook Pro has ERC-1155 membership passes via CŪPR.OS ownership infrastructure, limited UIN/POD, a bridge to CŪPR.OS, and sponsors BudBeat with analytics access.",
      "BudBeat requires a BudBook account; BudBook supplies Stash and Classes read-only; optional NFT-gated rooms verify a CŪPR.OS-issued pass at session entry (ecosystem Part 4.5).",
      "BudBeat writes session activity back into the BudBook Journal.",
      "See Phased Rollout Map §3 for phase tables, §4 for the dependency + phygital overlay diagram, and §8 for legacy Part 6 label mapping.",
    ],
    chart: `
flowchart TB
  subgraph jcs ["JCS Ecosystem"]
    COS["C\u016aPR.OS B2B SaaS"]
    CUPR["C\u016aPR consumer brand"]
    BB["BudBook journal + social"]
    BBT["BudBeat live video"]
  end

  UIN["Unified Inventory Network"]
  OWN["C\u016aPR.OS ownership layer Thirdweb Pinata Base Polygon"]

  BBPro["BudBook Pro business tier"]
  BBPlus["BudBook Plus+ consumer tier"]
  BBMarket["BudBook Market P2P exchange"]
  SHOP["Shop UIN gateway"]
  MYSH["My Shops retail companion"]

  COS --> UIN
  COS --> OWN
  OWN --> UIN
  CUPR --> UIN

  BB --> SHOP --> UIN
  BB --> MYSH
  BB --> BBPlus --> BBMarket
  BBMarket -.->|"eligible passport context"| OWN
  MYSH -.->|"favorited partners SKUs"| UIN

  BBPro -->|"limited UIN + POD"| UIN
  BBPro -->|"ERC-1155 passes"| OWN
  BBPro -.->|"ecosystem bridge"| COS

  BB -->|"account required"| BBT
  BB -->|"read-only Stash + Classes"| BBT
  BBT -->|"session sync Journal"| BB

  BBPro -->|"sponsor events trends"| BBT
  BBPro -->|"analytics access"| BBT
`.trim(),
  },
  {
    id: "commerce-data-spine",
    title: "Commerce and intelligence spine",
    summary:
      "Discovery and ops signals through CŪPR.OS into CMS, ads, and UIN — plus embedded ownership infrastructure, post-purchase claim, wallet cohort signals to ads, and POS data kept separate from the NFT pipeline (ecosystem Part 5.8; rollout §7).",
    textOutline: [
      "Discovery and listing channels flow into multi-channel integration, then 1-Click Website, then the Compliance AI Studio CMS.",
      "POS, wholesale (e.g. Nabis-class), Flower Co. delivery, and ERP or compliance systems feed the unified operational dashboard — not mixed into on-chain ownership payloads.",
      "The dashboard powers CMS, programmatic ads and attribution, and the Unified Inventory Network.",
      "Generic smokeware, partner inventories, and print-on-demand merge into the UIN; CMS can configure phygital issuance for pilot SKUs (rollout Phase B).",
      "After checkout, Shop (or partner handoff) leads to a wallet-optional post-purchase claim; CŪPR.OS issues the ownership certificate through Thirdweb and stores metadata through Pinata/IPFS (rollout Phase D).",
      "Ownership events and wallet or tier cohorts can feed ads and personalization as first-party signals (ecosystem Part 5.7) — dashed from on-chain analytics, not from POS rows.",
      "BudBook Shop and BudBook Pro surfaces consume UIN catalogues and affiliate rules.",
    ],
    chart: `
flowchart LR
  GB["Discovery + listings Google Yelp Leafly Weedmaps social"]

  MC["Multi-channel integration"]
  WEB["1-Click Website AI draft + revise"]
  CMS["Compliance AI Studio assets + publishing"]
  ADS["Programmatic ads + attribution"]
  DASH["Unified operational dashboard"]

  subgraph retailOps ["Retail ops cannabis sale data"]
    POS["POS retail OS"]
    WH["Wholesale infra"]
    DEL["Flower Co. delivery"]
    ERP["ERP + compliance"]
  end

  UIN["Unified Inventory Network"]
  GEN["U.S. generic smokeware"]
  PI["Partner inventories + cross-hosting"]
  POD["Print-on-demand"]

  OWN["C\u016aPR.OS ownership events Thirdweb Pinata Base Polygon"]
  CLAIM["Post-purchase claim"]
  WAL["Embedded or external wallet"]
  EVT["Wallet + tier cohort signals"]

  SHOP["BudBook Shop"]
  PRO["BudBook Pro affiliate access"]

  GB --> MC --> WEB --> CMS
  POS --> DASH
  WH --> DASH
  DEL --> DASH
  ERP --> DASH
  DASH --> CMS
  DASH --> ADS
  DASH --> UIN
  CMS -.->|"phygital config"| OWN

  GEN --> UIN
  PI --> UIN
  POD --> UIN
  UIN --> OWN
  UIN --> SHOP
  SHOP --> CLAIM --> WAL
  OWN --> CLAIM
  WAL --> EVT
  EVT -.->|"targeting"| ADS

  UIN --> PRO
`.trim(),
  },
  {
    id: "budbook-data-model",
    title: "BudBook core data model",
    summary:
      "Entity relationships among User, Stash items, Sessions, Cannadex references, and social graph (ecosystem Part 3; JCS Data Dictionary). Shop and My Shops are product surfaces, not extra ER entities here.",
    textOutline: [
      "Each User owns Products, Accessories, Dispensary favorites, and Sessions.",
      "Sessions reference a Product via product_id and Accessories via accessories_used.",
      "Products link to Cannadex Strain and Terpene entities for education and insights.",
      "Products may reference a Dispensary for purchase context.",
      "Social Circles and Friends extend the same user identity model.",
      "Shop is the consumer path into the Unified Inventory Network; My Shops links saved stores to partner feeds loyalty menus and deals (ecosystem Part 3.3).",
      "Optional phygital product passport can attach to an Accessory row after claim — see Data Dictionary section 11 and NFT Infrastructure doc.",
    ],
    chart: `
erDiagram
  USER ||--o{ PRODUCT : "owns / created_by"
  USER ||--o{ ACCESSORY : "owns"
  USER ||--o{ DISPENSARY : "favorites"
  USER ||--o{ SESSION : "logs"
  USER ||--o{ CIRCLE : "membership"
  USER ||--o{ FRIEND : "connections"

  SESSION }o--|| PRODUCT : "product_id"
  SESSION }o--o{ ACCESSORY : "accessories_used"

  PRODUCT }o--o| STRAIN : "Cannadex"
  PRODUCT }o--o{ TERPENE : "Cannadex profile"

  PRODUCT }o--o| DISPENSARY : "purchase context"
`.trim(),
  },
  {
    id: "budbeat-bridge",
    title: "BudBook to BudBeat bridge",
    summary:
      "Async inventory and Classes stay authoritative in BudBook; BudBeat consumes them read-only; optional CŪPR.OS ownership pass check for gated rooms; session sync to Journal; tipping, Beat marketplace, and BudBeat Pro per ecosystem Part 4.5.",
    textOutline: [
      "BudBook is the system of record for Stash, Classes, and profile edits.",
      "BudBeat requires a BudBook account before joining a session.",
      "NFT-gated or pass-gated rooms can call CŪPR.OS ownership infrastructure to verify a CŪPR.OS-issued pass at session entry (rollout Phase E).",
      "Entering a BudBeat lobby pulls the BudBook profile and a user-selected Class matching current gear.",
      "During the session, collaborators see a lightweight Player Icon; hover reveals active Stash context.",
      "After or during the session, structured activity can sync into the BudBook Journal.",
      "Livestream tipping, Beat marketplace commissions, and BudBeat Pro creator tier are monetization layers on this bridge (ecosystem Part 4.5).",
    ],
    chart: `
sequenceDiagram
  participant BB as BudBook
  participant BBT as BudBeat
  participant OWN as C\u016aPR.OS Ownership

  Note over BB: Authoritative Stash Classes profile
  BBT->>BB: Authenticate + read profile read-only
  opt NFT-gated or pass-gated room
    BBT->>OWN: Verify C\u016aPR.OS-issued pass tier
    OWN-->>BBT: Allow or deny entry
  end
  Note over BBT: Lobby choose Class for live setup
  BBT->>BBT: Render grid + Player Icon hover Stash
  BBT->>BB: Write session summary to Journal sync
`.trim(),
  },
];
