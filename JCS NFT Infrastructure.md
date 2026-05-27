# JCS NFT Infrastructure Layer

This document defines how **NFT infrastructure** is incorporated into the JCS ecosystem as a **shared platform layer** owned by **CUPR.OS** and consumed by **BudBook**, **BudBeat**, and **CUPR**. The current infrastructure stack uses the **Thirdweb SDK** for contract deployment and token interaction, **Pinata/IPFS** for metadata storage, and **Base** as the recommended primary chain with **Polygon** available as a secondary chain option.

Use the **document search** control (search icon in the page header) to find topics in this file.

---

## Why this is a CUPR.OS layer (not “a BudBook feature”)
<!-- jcs-tags: identity,commerce,trust,analytics -->

In the ecosystem, CUPR.OS already functions as the integration and operating layer (channels, ops integrations, unified inventory, CMS, ad management). NFT infrastructure belongs here because it spans:

- Identity (auth, tiers, access control)
- Commerce (campaigns, minting, royalties)
- Trust (provenance, verification, claims)
- Analytics (events, indexing, audiences)

BudBook/BudBeat/CUPR consume these primitives as product experiences.

---

## Modules (internal to the NFT layer)
<!-- jcs-tags: identity,commerce,trust,analytics -->

### Identity
<!-- jcs-tags: identity -->

- **Wallet auth** (e.g., SIWE) to associate a wallet with a JCS user and/or a CUPR.OS tenant account
- **Membership tokens** (ERC-1155 tiers) to represent tiered access and benefits

### Commerce
<!-- jcs-tags: commerce -->

- **Drop / mint engine** (multi-tenant “drop wizard” per brand/partner)
- **Contract deployment** (Thirdweb SDK for ERC-1155 contracts, minting flows, and token-gated checks)
- **Metadata storage** (Pinata/IPFS pinning + immutable metadata references)
- **Primary sale handling** (checkout, allowlists, time windows, supply caps)

### Trust
<!-- jcs-tags: trust -->

- **Phygital verification** (QR → verify/claim) connecting physical goods to on-chain passports
- **Dispute/claim lifecycle** (fraud prevention, transfers, replacement policies)

### Analytics
<!-- jcs-tags: analytics -->

- **Indexing** (on-chain events → normalized event stream)
- **Audiences** (wallet cohorts → first-party segments)
- **Measurement** (campaign attribution + downstream activation)

---

## Diagram: NFT layer overview (hub-and-spoke)
<!-- jcs-tags: identity,commerce,trust,analytics -->

```mermaid
flowchart TD
  subgraph cupros [CUPR.OS]
    nftLayer[NFT_Infrastructure_Layer]
    cms[CMS_And_Content]
    adLayer[Ad_Management_And_Attribution]
    uin[Unified_Inventory_Network]
  end

  subgraph nft [NFT_Infrastructure_Layer_Modules]
    siwe[WalletAuth_SIWE]
    tiers[ERC1155_MembershipTiers]
    drops[BrandDrop_And_MintEngine]
    meta[Metadata_And_Storage]
    royalty[Royalties_And_Splits]
    verify[Phygital_Verify_And_Claim]
    indexer[Onchain_Indexer]
  end

  nftLayer --> siwe
  nftLayer --> tiers
  nftLayer --> drops
  nftLayer --> meta
  nftLayer --> royalty
  nftLayer --> verify
  nftLayer --> indexer

  cupros --> nftLayer
  cms --> drops
  uin --> verify

  subgraph apps [Consumer_Apps]
    budbook[BudBook]
    budbeat[BudBeat]
    cupr[CUPR]
  end

  siwe --> budbook
  tiers --> budbook
  tiers --> budbeat
  verify --> budbook
  drops --> cupr

  indexer --> adLayer
  budbook --> adLayer
  budbeat --> adLayer
```

---

## Diagram: Phygital verification → BudBook Stash passport
<!-- jcs-tags: trust,identity -->

```mermaid
flowchart TD
  PhysicalItem[Physical_Item_Serial_QR] --> Scan[Scan_QR]
  Scan --> Verify[Verify_Serial_And_Metadata]
  Verify --> Claim[Claim_ProductPassport_NFT]
  Claim --> Wallet[User_Wallet]
  Wallet --> BudBookStash[BudBook_Stash_Accessory_Record]
  Verify -->|"If_invalid_or_already_claimed"| Support[Support_And_Dispute_Flow]
```

---

## Diagram: Royalties and splits (platform + collaborators)
<!-- jcs-tags: commerce -->

```mermaid
flowchart TD
  PrimarySale[Primary_Sale] --> Splitter[PaymentSplitter]
  Splitter --> Brand[Brand_Share]
  Splitter --> Maker[Glassblower_Collab_Share]
  Splitter --> Platform[CUPR_OS_Platform_Fee]

  SecondarySale[Secondary_Sale] --> RoyaltyHook[Royalty_Route]
  RoyaltyHook --> Brand
  RoyaltyHook --> Maker
  RoyaltyHook --> Platform
```

---

## Diagram: On-chain events → audiences → ad activation
<!-- jcs-tags: analytics -->

```mermaid
flowchart TD
  Chain[Blockchain_Events] --> Index[Indexer_And_Normalizer]
  Index --> Events[NFT_Event_Stream]
  Events --> Cohorts[Wallet_Cohorts_And_Segments]
  Cohorts --> Ads[Programmatic_Ads_And_Attribution]
  Cohorts --> CMS[Content_Personalization]
```

---

## Product UX surfaces (CUPR.OS / BudBook / BudBeat)
<!-- jcs-tags: identity,commerce,trust,analytics -->

### Shared primitives (all apps)
<!-- jcs-tags: identity,trust -->

- **Connect wallet** (SIWE-style sign-in) with a visible “connected identity” state
- **Membership status** (tier + benefits ledger)
- **Passports** (claimed/verified items) with a clear verification status
- **Redemption surface** (when a token unlocks a perk: discount, access, early drop)

#### Core flows (shared mental model)
<!-- jcs-tags: identity,commerce,trust,analytics -->

- **Join / upgrade**
  - Connect wallet → sign-in → mint/receive tier token → benefits unlocked
- **Verify physical goods**
  - Scan QR/serial → verify → claim passport → attach to inventory item (BudBook Stash) → post-purchase support
- **Participate in drops**
  - Discover drop → eligibility check (tier/allowlist) → mint/buy → receipt + provenance in profile
- **Measure + activate**
  - On-chain events indexed → cohort/segments built → exported to CUPR.OS ads + personalization

### CUPR.OS (B2B admin)
<!-- jcs-tags: commerce,analytics -->

- **Web3 module** (nav item)
  - Create drop (wizard)
  - Configure tiers/benefits
  - Configure royalties/splits
  - View on-chain analytics → export segments to ads
  - Guardrails: compliance checks for creative + audience activation rules (where applicable)

### BudBook (consumer)
<!-- jcs-tags: identity,trust -->

- **MyPass** section
  - Membership tier + perks
  - Claimed passports integrated into **Stash** items
  - Verification CTA: scan QR → verify/claim
  - “Proof” view per item: authenticity, ownership history (where shown), and support actions

### BudBeat (live experiences)
<!-- jcs-tags: identity -->

- **Token-gated rooms/events**
  - Visible “access unlocked” state
  - Optional member badges (non-intrusive)
  - Sponsors can gate competitions or perks by tier
  - Host tooling: set gate rule (tier/collection) + preview who qualifies
