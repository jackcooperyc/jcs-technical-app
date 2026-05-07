/**
 * Canonical Mermaid sources for the JCS ecosystem architecture.
 * Kept in TS so the viewer can navigate without parsing markdown.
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
      "How CUPR.OS, CUPR, BudBook, BudBeat, BudBook Pro, and the Unified Inventory Network relate as one JCS system.",
    textOutline: [
      "JCS contains CUPR.OS (B2B SaaS), CUPR (consumer brand), BudBook (journal and social), and BudBeat (live video).",
      "CUPR.OS and CUPR both feed the Unified Inventory Network.",
      "BudBook’s Shop feature and BudBook Pro (limited access plus print-on-demand) also connect to the Unified Inventory Network.",
      "BudBook Pro has a secondary bridge toward the CUPR.OS business layer.",
      "BudBeat requires a BudBook account; BudBook supplies profile data read-only to BudBeat (Stash and Classes).",
      "BudBeat writes session activity back into the BudBook Journal.",
      "BudBook Pro sponsors BudBeat events and trends and receives BudBeat analytics.",
    ],
    chart: `
flowchart TB
  subgraph JCS["JCS Ecosystem"]
    COS["CUPR.OS<br/>B2B SaaS"]
    CUPR["CUPR<br/>consumer brand"]
    BB["BudBook<br/>journal + social"]
    BBT["BudBeat<br/>live video"]
  end

  UIN["Unified Inventory Network"]

  BBPro["BudBook Pro<br/>business tier"]

  COS --> UIN
  CUPR --> UIN
  BB -->|"Shop feature"| UIN
  BBPro -->|"limited UIN + POD"| UIN
  BBPro -.->|"ecosystem bridge"| COS

  BB -->|"account required"| BBT
  BB -->|"read-only: Stash + Classes"| BBT
  BBT -->|"session sync → Journal"| BB

  BBPro -->|"sponsor events / trends"| BBT
  BBPro -->|"analytics access"| BBT
`.trim(),
  },
  {
    id: "commerce-data-spine",
    title: "Commerce and intelligence spine",
    summary:
      "From discovery channels and operational systems through CUPR.OS into the Unified Inventory Network and consumer surfaces.",
    textOutline: [
      "Discovery and listing channels flow into multi-channel integration, then 1-Click Website, then the CMS layer.",
      "POS, wholesale, delivery, and ERP or compliance systems feed a unified operational dashboard.",
      "The dashboard powers the CMS, programmatic ads and attribution, and the Unified Inventory Network.",
      "Generic smokeware, partner inventories, and print-on-demand merge into the Unified Inventory Network.",
      "The network surfaces to consumers through BudBook Shop and BudBook Pro affiliate or storefront experiences.",
    ],
    chart: `
flowchart LR
  GB["Discovery + listings<br/>Google Yelp Leafly Weedmaps social"]

  MC["Multi-channel<br/>integration"]
  WEB["1-Click Website<br/>AI draft + revise"]
  CMS["Compliance AI Studio<br/>assets + publishing"]
  ADS["Programmatic ads<br/>+ attribution"]
  DASH["Unified operational<br/>dashboard"]

  POS["POS / retail OS"]
  WH["Wholesale infra"]
  DEL["Delivery"]
  ERP["ERP + compliance"]

  UIN["Unified Inventory Network"]
  GEN["U.S. generic smokeware"]
  PI["Partner inventories<br/>+ cross-hosting"]
  POD["Print-on-demand"]

  SHOP["BudBook Shop"]
  PRO["BudBook Pro<br/>affiliate access"]

  GB --> MC --> WEB --> CMS
  POS --> DASH
  WH --> DASH
  DEL --> DASH
  ERP --> DASH
  DASH --> CMS
  DASH --> ADS
  DASH --> UIN
  GEN --> UIN
  PI --> UIN
  POD --> UIN
  UIN --> SHOP
  UIN --> PRO
`.trim(),
  },
  {
    id: "budbook-data-model",
    title: "BudBook core data model",
    summary:
      "Entity relationships among User, Stash items, Sessions, Cannadex references, and social graph (per ecosystem doc).",
    textOutline: [
      "Each User owns Products, Accessories, Dispensary favorites, and Sessions.",
      "Sessions reference a Product via product_id and Accessories via accessories_used.",
      "Products link to Cannadex Strain and Terpene entities for education and insights.",
      "Products may reference a Dispensary for purchase context.",
      "Social Circles and Friends extend the same user identity model.",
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
      "Async inventory and Classes stay authoritative in BudBook; BudBeat consumes them read-only and returns session logs to the Journal.",
    textOutline: [
      "BudBook is the system of record for Stash, Classes, and profile edits.",
      "BudBeat requires a BudBook account before joining a session.",
      "Entering a BudBeat lobby pulls the BudBook profile and a user-selected Class matching current gear.",
      "During the session, collaborators see a lightweight Player Icon; hover reveals active Stash context.",
      "After or during the session, structured activity can sync into the BudBook Journal.",
    ],
    chart: `
sequenceDiagram
  participant BB as BudBook
  participant BBT as BudBeat

  Note over BB: Authoritative: Stash, Classes, profile
  BBT->>BB: Authenticate + read profile (read-only)
  Note over BBT: Lobby: choose Class for live setup
  BBT->>BBT: Render grid + Player Icon / hover Stash
  BBT->>BB: Write session summary to Journal (sync)
`.trim(),
  },
];
