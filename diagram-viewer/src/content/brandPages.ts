import { SIDEBAR_BRAND_ACCORDIONS } from "../config/sidebarBrands";

export type BrandPageKey = "intro" | "ecosystem-context";

export type BrandPageEntry = {
  accordionId: string;
  brandLabel: string;
  pageKey: BrandPageKey;
  title: string;
  markdown: string;
};

/** Maps sidebar accordion id → slide-decks brand id (when a pitch deck exists). */
export const BRAND_ACCORDION_DECK_BRAND: Record<string, string | undefined> = {
  "cupr-os": "cupros",
  cupr: undefined,
  budbook: "budbook",
  budbeat: "budbeat",
};

const BRAND_INTRO: Record<string, string> = {
  "cupr-os": `CŪPR.OS is the B2B digital marketing and operations OS for dispensaries, smoke shops, and cannabis-adjacent brands. It is the commercial spine of the JCS ecosystem: partners connect discovery channels, run CMS and ads, and operate the Unified Inventory Network (UIN) from one hub-and-spoke platform.

## Core characteristics

- **Channel orchestration** — Google, Yelp, Leafly, Weedmaps, Dutchie, social, and Apple Business Connect managed from a single control plane; profiles can be created where gaps exist.
- **Operational integrations** — POS, wholesale, delivery, and compliance data (target partners: Meadow, Nabis, Flower Co., Canix) feed live menu, inventory, and attribution intelligence.
- **Unified Inventory Network** — Generic CŪPR smokeware catalogue, partner white-label products, and print-on-demand merch with wholesale and zero-fulfillment affiliate paths.
- **Ownership layer** — CŪPR.OS embedded product passports and loyalty events tied to UIN commerce through Thirdweb, Pinata/IPFS, and Base or Polygon.

## Primary features

| Capability | Outcome for partners |
|------------|---------------------|
| CMS + paid media | Consistent brand presence and campaign control |
| UIN commerce | New margin on catalogue, POD, and affiliate sales |
| Data spine | Shared moat across retail, wholesale, and consumer touchpoints |
| NFT / loyalty hooks | Differentiated retention via passes and drops (see NFT Architecture reference) |`,

  cupr: `CŪPR (Cannabis Utility Performance Research) is the consumer utility smokeware brand in the JCS stack. Positioning is engineering-first: products solve real consumption friction rather than competing on aesthetics alone.

## Core characteristics

- **LockBox** — Patent-pending flagship with a 120° rotating handle (three functional positions) for stability, portability, and session ergonomics.
- **Accessories & consumables** — Lighters, storage, cleaning, apparel, and session-support products distributed through the UIN and DTC.
- **Domestic glass roadmap** — Long-term UIN aggregation strategy to build viable U.S. borosilicate manufacturing demand.

## Primary features

| Product line | Role |
|--------------|------|
| LockBox hardware | Anchor SKU and wholesale hero for partner shelves |
| Accessory ecosystem | Basket expansion and repeat purchase |
| UIN distribution | Network-wide placement without every partner sourcing independently |
| 3D / CAD assets | Builder-facing models (e.g. Onshape LockBox) for trade and education |`,

  budbook: `BudBook is the personal cannabis journal and social platform for consumers—and the identity layer BudBeat depends on. It turns dense COA lab data into mobile-friendly terpene and session insight users can act on over time.

## Core characteristics

- **Journal & Stash** — Sessions, products, accessories, and trend views grounded in lab-derived terpene profiles.
- **Social graph** — Community features that keep consumption data personal yet shareable where users choose.
- **Shop / UIN gateway** — Discovery and purchase across partner catalogues, CŪPR generic glass, and POD without leaving the app.

  ![BudBook Shop and Unified Inventory Network gateway](/BudBookUIN.png)

- **BudBook Plus+** — Consumer subscription tier that gates BudBook Market, the private P2P exchange for independent buyers and sellers.

  BudBook Plus+ is a premium consumer membership tier that grants users exclusive access to a decentralized, Consumer-to-Consumer (C2C) Peer-to-Peer (P2P) Exchange within the BudBook Market.

  By upgrading to this tier, members unlock several key marketplace capabilities:

  - **Stash-to-Stash Commerce** — Members gain the exclusive ability to buy, sell, or trade physical accessories—such as vintage borosilicate glass, limited-edition items, or gear they no longer use—directly from their personal digital "My Stash" inventory onto the P2P feed.
  - **Digital Asset Liquidity** — Beyond physical goods, the exchange allows users to securely trade and monetize digital assets on an open market. This includes converting earned digital rewards like limited-run promotional NFTs, brand loyalty points, or exclusive dispensary access passes into liquid assets.
  - **NFT-Backed Trust** — To eliminate the counterfeit issues that plague traditional secondary markets, high-value items traded on the BudBook Plus+ exchange are backed by the CŪPR.OS NFT authentication program. When a member purchases an accessory, the on-chain NFT representing its certificate of authenticity and provenance automatically transfers to the buyer's connected wallet alongside the physical transaction.
  - **A Secure, Ring-Fenced Community** — While standard BudBook users are granted "read-only" access to browse the marketplace, the actual ability to execute transactions is strictly gated behind the BudBook Plus+ tier. This "transactional gate" drives recurring subscription revenue while ensuring the platform maintains a high-quality, secure community dedicated exclusively to private, independent buyers and sellers, completely separated from commercial partners.
  - **Ecosystem Revenue Generation** — Transactions on this exclusive exchange also generate a perpetual revenue stream for the broader JCS ecosystem. The platform enforces an automated smart-contract royalty—typically between 2% and 5%—on all secondary P2P resales.

  ![BudBook Plus+ P2P marketplace and membership flow](/BudBookPlusFlow.png)

- **BudBook Pro** — B2B tier for shops, brands, and creators: loyalty tools, limited UIN access, BudBeat sponsorship, and analytics.

## Primary features

| Surface | Value |
|---------|--------|
| COA intelligence | Readable product truth from QR-linked lab reports |
| Stash + sessions | Longitudinal taste and effect journaling |
| Plus+ membership | Consumer subscription and BudBook Market access |
| Pro membership | B2B monetization and event sponsorship rights |
| NFT passes | ERC-1155 Pro passes with cross-brand perks via CŪPR.OS ownership infrastructure |`,

  budbeat: `BudBeat is the live video and music performance layer for BudBook users. It extends journal identity into real-time rooms with proprietary audio mixing—sessions that can flow back into BudBook memory and sponsor analytics.

## Core characteristics

- **Live rooms** — Performance-first video with queue, performer rotation, and sync’d playback.
- **BudBook identity** — Profiles, Classes (loadouts), and Stash snapshots read-only in-room for Player Icon and hover context.
- **Sponsorship economy** — BudBook Pro brands buy placement and analytics on engaged performance communities.
- **Journal sync** — Outcomes can append to BudBook Session / Journal where integrations are enabled.

## Primary features

| Capability | Outcome |
|------------|---------|
| Live mixing | Differentiated creator experience vs. generic streaming |
| Class personas | User-defined loadouts edited in BudBook, displayed in BudBeat |
| Premium tier | Subscription on top of BudBook account requirement |
| Event drops | Collectible moments tied to NFT / loyalty programs |`,
};

const BRAND_ECOSYSTEM: Record<string, string> = {
  "cupr-os": `Within JCS, CŪPR.OS is the **orchestration layer** every other brand plugs into.

## Integration map

\`\`\`
Partner ops ──► CŪPR.OS (CMS, ads, UIN, data APIs)
                    ├──► CŪPR catalogue & LockBox wholesale
                    ├──► BudBook / Pro (consumer + limited UIN bridge)
                    ├──► BudBeat sponsorship & analytics (via Pro)
                    └──► CŪPR.OS ownership (passports, loyalty, drops)
\`\`\`

## Value creation

- **For CŪPR** — UIN aggregates demand and routes hardware without standalone retail ops per partner.
- **For BudBook** — Shop surfaces partner and generic inventory; Plus+ gates BudBook Market; Pro tier reaches UIN without full OS signup.
- **For BudBeat** — Pro sponsors fund visibility; platform reads BudBook identity for trust in live rooms.
- **For the network** — Shared partner IDs and inventory truth reduce duplicate catalog work and improve attribution across touchpoints.

## Strategic role

CŪPR.OS revenue (SaaS, UIN margin, ads, integrations) compounds when downstream brands increase partner retention and consumer MAU—documented as the primary B2B engine in Financial Reports and the Master Document.`,

  cupr: `CŪPR supplies **physical product gravity** that digital brands convert into recurring engagement.

## Integration map

- **CŪPR.OS UIN** — LockBox, accessories, and consumables flow to partner shelves and affiliate storefronts.
- **BudBook Shop** — Consumers purchase CŪPR generic glass and merch alongside local partner menus.
- **Phygital** — Hardware serials / QR can anchor product passport claims linked to Stash accessories.
- **BudBeat** — Sponsored sessions and drops can feature CŪPR hardware as prizes or creator kits.

## Value creation

Hardware gives the ecosystem a tangible wedge: partners merchandise LockBox, consumers journal sessions with CŪPR products, and passport data closes the loop between shelf, app, and loyalty. Without CŪPR, the stack skews software-only and loses smoke-shop floor credibility.`,

  budbook: `BudBook is the **consumer identity and journal system of record** bridging retail partners to live culture.

## Integration map

- **CŪPR.OS partners** — End customers discovered via dispensary/smoke-shop channels become BudBook accounts and journal users.
- **UIN Shop** — Same inventory spine as partner sites; commissions return to local retail relationships.
- **BudBeat** — Requires BudBook profile; Classes and Stash inform live UX; sessions can sync to Journal.
- **BudBook Plus+** — Consumer membership unlocks BudBook Market, the private P2P exchange tied to the BudBook identity graph.
- **NFT layer** — Pro passes and drops issued through CŪPR.OS ownership infrastructure unlock cross-brand perks.

![BudBook Shop gateway to the Unified Inventory Network](/BudBookShop.png)

## Value creation

BudBook converts foot traffic into owned MAU, terpene literacy, Plus+ subscription revenue, and Pro/BudBeat upsell. Financial models assume rising adoption from CŪPR.OS partner customer pools—making BudBook the primary B2C monetization and retention counterweight to B2B SaaS churn risk.

### BudBook Pro: Up-Selling Strategy

![BudBook Pro B2B growth stairway: Creator, Partner, and Enterprise tiers](/BudBookProStairway.png)`,

  budbeat: `BudBeat monetizes **attention and performance** on top of BudBook's identity graph.

## Integration map

- **BudBook (required)** — Authentication, Classes, Stash read models, and journal write-back.
- **BudBook Pro** — Sponsorship purchases, trend placement, and audience analytics exports.
- **CŪPR.OS** — Indirect via Pro; event commerce and drops may reference UIN SKUs.
- **NFT / collectibles** — Limited drops tied to live milestones; mint paths through ecosystem loyalty programs.

## Value creation

BudBeat lengthens consumer LTV after journal habit: creators perform, brands sponsor, and data returns to Pro dashboards. It differentiates JCS from catalog-only cannabis SaaS by owning a live community surface competitors cannot replicate without rebuilding BudBook identity first.`,
};

function pageTitle(brandLabel: string, pageKey: BrandPageKey): string {
  if (pageKey === "intro") return `${brandLabel} Intro`;
  return "Ecosystem Context";
}

function buildEntries(): BrandPageEntry[] {
  const entries: BrandPageEntry[] = [];
  for (const brand of SIDEBAR_BRAND_ACCORDIONS) {
    for (const pageKey of ["intro", "ecosystem-context"] as const) {
      const body = pageKey === "intro" ? BRAND_INTRO[brand.id] : BRAND_ECOSYSTEM[brand.id];
      if (!body) continue;
      entries.push({
        accordionId: brand.id,
        brandLabel: brand.label,
        pageKey,
        title: pageTitle(brand.label, pageKey),
        markdown: `# ${pageTitle(brand.label, pageKey)}\n\n${body}`,
      });
    }
  }
  return entries;
}

const ENTRIES = buildEntries();
const ENTRY_BY_KEY = new Map(ENTRIES.map((e) => [`${e.accordionId}:${e.pageKey}`, e]));

export function brandIntroLabel(brandLabel: string): string {
  return pageTitle(brandLabel, "intro");
}

export function brandEcosystemContextLabel(): string {
  return pageTitle("", "ecosystem-context");
}

export function getBrandPage(accordionId: string, pageKey: BrandPageKey): BrandPageEntry | undefined {
  return ENTRY_BY_KEY.get(`${accordionId}:${pageKey}`);
}

export function normalizeBrandPageSelection(
  accordionId: string | null | undefined,
  pageKey: string | null | undefined,
): { accordionId: string; pageKey: BrandPageKey } | null {
  if (!accordionId || !pageKey) return null;
  if (pageKey !== "intro" && pageKey !== "ecosystem-context") return null;
  const entry = getBrandPage(accordionId, pageKey);
  if (!entry) return null;
  return { accordionId, pageKey };
}

export function isValidBrandAccordionId(id: string): boolean {
  return SIDEBAR_BRAND_ACCORDIONS.some((b) => b.id === id);
}
