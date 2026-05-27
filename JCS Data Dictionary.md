# JCS Ecosystem — Data Dictionary

Source of truth for definitions: `JCS Business Model Ecosystem.md`. **§11** (NFT / Web3 logical entities) additionally aligns with `JCS NFT Infrastructure.md`. Fields marked **(extended)** are implied by the cited documents but not named as columns there; use them for schema design, not as contractual specs.

---

## 1. Conventions

| Term | Meaning |
|------|---------|
| **PK** | Primary key |
| **FK** | Foreign key |
| **SoR** | System of record — authoritative store for the entity |
| **PII** | Personally identifiable information; restrict access and logging |

---

## 2. Systems of record (high level)

| Domain | SoR (per current model) | Notes |
|--------|---------------------------|--------|
| Consumer identity & journal | **BudBook** | Account, Stash, Sessions, social graph |
| Live performance identity overlay | **BudBeat** | Uses BudBook profile/Stash/Classes read-only |
| B2B tenant & ops/marketing | **CUPR.OS** | Partner accounts, integrations, CMS, ads |
| NFT / Web3 platform layer | **CUPR.OS — NFT infrastructure** | Wallet association (e.g. SIWE), membership tiers (ERC-1155 semantics), drop/mint configuration, metadata references, royalty/split rules, phygital verification and claim lifecycle, on-chain event indexing and audience export to ads/CMS — per `JCS NFT Infrastructure.md` |
| Shared commerce catalogue | **CUPR.OS — Unified Inventory Network** | Generic smokeware, partner inventory visibility, POD |
| Consumer hardware SKUs | **CUPR** (brand) | Surfaced in network and subscription bundles |

---

## 3. BudBook — core entities

### 3.1 `User`

Represents a BudBook account holder. BudBeat requires a BudBook profile before access.

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `email` | string | Y | Used for friend tagging / invites where noted |
| `created_at` | datetime | Y | |
| `updated_at` | datetime | Y | |

**Relationships:** Owns Product, Accessory, Dispensary (favorites), Session, Circle memberships, Friend links. Document references **`created_by`** tying inventory rows to the owning user.

---

### 3.2 `Product` (Stash — cannabis product)

Items in **My Stash** — flower, concentrates, edibles, vapes, etc.

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `created_by` | FK → User | Y | Owning user |
| `strain_name` | string | | Strain name |
| `brand` | string | | Brand |
| `cannabis_type` | enum | | e.g. indica / sativa / hybrid |
| `category` | enum | | flower, edible, vape, concentrate, … |
| `thc_percent` | decimal | | |
| `cbd_percent` | decimal | | |
| `terpene_profile` | structured / JSON | | Links conceptually to Cannadex |
| `lab_analysis_url` | URL | | COA / lab report |
| `packaging_date` | date | | |
| `harvest_date` | date | | |
| `batch_number` | string | | |
| `quantity` | decimal | | Inventory amount |
| `notes` | text | | Private notes |

**Relationships:** Referenced by `Session.product_id`. Terpene/strain detail aligns with **Cannadex** `Strain` / `Terpene`. Optional link to purchase context / dispensary (**extended** `dispensary_id` or embedded in stash semantics per legacy note in doc).

---

### 3.3 `Accessory` (Stash — hardware)

Grinders, pipes, bongs, vaporizers, storage, etc.

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `created_by` | FK → User | Y | |
| `name` | string | | |
| `category` | string | | Type of accessory |
| `brand` | string | | |
| `purchase_date` | date | | |
| `purchase_location` | string | | When/where purchased |
| `price_paid` | money | | |
| `condition` | string / enum | | Status of condition |
| `style` | string | | |
| `color` | string | | |
| `size` | string | | |
| `image_urls` | array\<URL\> | | Uploads |

**Relationships:** Referenced by `Session.accessories_used` (list of Accessory IDs).

---

### 3.4 `Dispensary` (Stash — shops)

Favorite dispensaries and smoke shops; foundation for **My Shops**.

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `created_by` | FK → User | Y | |
| `name` | string | | |
| `address` | string | | |
| `phone` | string | | |
| `website` | URL | | |
| `notes` | text | | Personal experience notes |
| `loyalty_program_id` | string | | **My Shops:** loyalty linkage |

**Relationships:** Social **Shops** discovery extends discovery beyond personal list. **My Shops** adds live menus, specials, notifications (**extended** operational fields supplied by retail integrations).

---

### 3.5 `Session` (Journal)

Consumption session log; canonical field list from ecosystem doc.

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `session_name` | string | | User-defined label |
| `product_id` | FK → Product | | Product used |
| `date` | datetime | | Session time |
| `consumption_method` | enum / string | | smoking, vaporizing, edibles, … |
| `accessories_used` | array\<Accessory.id\> | | Accessory IDs |
| `method_notes` | text | | Flavor, smoothness, etc. |
| `method_tags` | array\<string\> | | e.g. `flavor`, `smoothness` |
| `amount_consumed` | decimal | | |
| `amount_unit` | string | | g, mg, ml, puffs, drops, … |
| `effects_felt` | text / structured | | |
| `mood_before` | int | | 1–10 |
| `mood_after` | int | | 1–10 |
| `pain_before` | int | | 0–10 |
| `pain_after` | int | | 0–10 |
| `anxiety_before` | int | | 0–10 |
| `anxiety_after` | int | | 0–10 |
| `notes` | text | | |
| `rating` | int | | 1–5 overall |
| `context` | text | | What user was doing |
| `activities` | text / array | | Activities during session |
| `tagged_friends` | array\<email\> | | Invited to confirm |
| `confirmed_friends` | array\<email\> | | Confirmed participation |
| `session_image_url` | URL | | Dual-camera image |
| `session_background_color` | string | | UI gradient/color |
| `shared_media` | array\<SharedMedia\> | | See §3.6 |

**SoR:** BudBook. **BudBeat** may create/append journal-related records when syncing session data to the Journal (per doc).

---

### 3.6 `SharedMedia` (embedded in Session)

| Field | Type | Description |
|-------|------|-------------|
| `url` | URL | |
| `platform` | string | |
| `title` | string | |
| `thumbnail_url` | URL | |

---

### 3.7 Cannadex — `Strain` & `Terpene`

Educational / reference entities; Product terpene and strain fields **connect** here.

| Entity | Purpose |
|--------|---------|
| `Strain` | Canonical strain reference |
| `Terpene` | Canonical terpene reference |

**(extended)** Typical attributes: `id`, `name`, `description`, optional cross-refs. Not fully enumerated in ecosystem doc.

---

### 3.8 Social — `Circle`

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `name` | string | | |
| `privacy` | enum | Y | `private` \| `public` \| `exclusive` |
| `sponsor_store_id` | FK **(extended)** | | Public circles may be store-sponsored |

Private: members share/post sessions, comment, media. Public: open join. Exclusive: public feed visibility, invite-only membership.

---

### 3.9 Social — `Friend`

Bidirectional relationship between Users (requests / accepted). Supports session participation tagging.

**(extended)** `user_id`, `friend_user_id`, `status`, `created_at`.

---

### 3.10 `Class` (BudBook — BudBeat integration)

**Not fully schema-documented** in ecosystem file; described behaviorally: user-defined **loadouts / personas** (e.g. “The Glass Purist”) selected in BudBeat lobby. Editing only in BudBook.

**(extended)** `id`, `created_by`, `name`, `description`, optional FK set to default accessories/products for display in BudBeat.

---

## 4. BudBeat — runtime vs journal data

| Concept | Storage | Description |
|---------|---------|-------------|
| Live room state | BudBeat (ephemeral) | Queue, active performer, playback sync |
| Participant display context | Read-only from BudBook | Selected **Class**, **Stash** snapshot for Player Icon / hover |
| Outcome / memory | BudBook `Session` / Journal | Auto-sync from BudBeat where implemented |

---

## 5. CUPR.OS — B2B (logical dictionary)

Tenants are dispensaries and smoke shops. Below aligns with described features: channels, website, operational APIs, CMS, ads, **Unified Inventory Network**.

### 5.1 `PartnerAccount` (tenant)

**(extended)** B2B organization using CUPR.OS.

| Attribute | Type | Description |
|-----------|------|-------------|
| `id` | UUID | PK |
| `legal_name` | string | |
| `brand_name` | string | Used across channels and site |
| `vertical` | enum | dispensary \| smoke_shop \| … |
| `created_at` | datetime | |

---

### 5.2 `ChannelIntegration`

Connected external profiles (Google Business, Yelp, Leafly, Weedmaps, Dutchie, Snapchat, TikTok, Apple Business Connect, …).

**(extended)** `id`, `partner_id`, `channel_type`, `external_account_id`, `auth_state`, `sync_status`, `last_synced_at`.

---

### 5.3 `PartnerWebsite`

Output of **1-Click Website Creation**; contextual inputs include scrape, integrated profiles, manual data; generation via **Google AI Studio API**.

**(extended)** `id`, `partner_id`, `draft_html` / `cms_payload`, `generation_version`, `published_url`.

---

### 5.4 `OperationalIntegration`

API connections to POS, wholesale, delivery, ERP, compliance (e.g. Meadow, Nabis, Flower, Canix).

**Data signals named in doc (analytics / intelligence layer):**

| Signal category | Examples |
|-----------------|----------|
| Menu / retail | menu performance |
| Inventory | inventory movement, reorder behavior |
| Fulfillment | fulfillment velocity |
| Compliance | compliance status |

**(extended)** Store as time-series or snapshot facts keyed by `partner_id` + `source_system` + `metric_key`.

---

### 5.5 `CMSAsset` & compliance metadata

CMS features: **Compliance-Trained AI Studio**, automated copy/SEO/image optimization, multi-channel publishing.

**(extended)** `id`, `partner_id`, `asset_type`, `jurisdiction_ruleset`, `compliance_check_status`, `published_channels[]`, `created_at`.

---

### 5.6 `AdCampaign` / attribution

Programmatic ads and performance; attribution uses hub-and-spoke integrations (retail signals → automation).

**(extended)** Campaign IDs, spend, impressions, conversions linked to `partner_id` and optional SKU/menu identifiers.

---

## 6. Unified Inventory Network (UIN)

Nationwide catalogue: **CUPR generic U.S. smokeware**, **partner inventories**, **print-on-demand**, warehousing/distribution per doc.

### 6.1 `CatalogueItem`

| Attribute | Type | Description |
|-----------|------|-------------|
| `id` | UUID | |
| `sku_type` | enum | `generic_smokeware` \| `partner_inventory` \| `pod_merchandise` |
| `title` | string | |
| `description` | text | |
| `fulfillment_model` | enum | wholesale_to_store \| affiliate_web_sale \| partner_ship \| **(extended)** |

Partner hosting rules: partners may **host** subsets of another partner’s catalogue on their **CUPR.OS-hosted** site; commissions on affiliate sales with **zero fulfillment** for hosting partner where described.

### 6.2 `InventoryHosting`

**(extended)** Which partner displays which remote/partner SKUs, filters by product type, commission splits.

### 6.3 `PrintOnDemandOrder`

Apparel, marketing swag, print products; roadmap to merge with generic smokeware for **custom branded smokeware**.

---

## 7. Consumer commerce bridges

### 7.1 BudBook `Shop` context

Consumer pathway to **UIN**: browse/purchase extended catalogues (partner stores, generic smokeware, POD); commissions flow to **favorite local shops** as described.

**(extended)** `user_id`, `partner_store_id`, `uin_line_items`, `commission_allocation`, checkout ids.

### 7.2 `BudBookProSubscription`

Tier for dispensaries, brands, smoke shops, influencers, budtenders: enhanced profile, **priority SEO**, **loyalty integration**, **limited UIN + POD**, affiliate monetization.

Links **(extended):** `user_or_org_id`, `tier_flags`, `uin_scope`, `loyalty_connector_ids`.

### 7.3 BudBeat sponsorship / analytics (BudBook Pro)

**(extended)** `sponsorship_id`, `budbeat_event_id`, `analytics_scope` for Pro members.

---

## 8. CUPR consumer brand (product master data)

LockBox variants (110, 90, 130 MOAB, Lock-E), Stash Bags, subscription consumables list (cleaning, papers, beverages, etc.). SKUs should appear in **UIN** and optionally **subscription** fulfillment tables.

**(extended)** `CUPR_SKU` with `product_line`, `subscription_eligible`.

---

## 9. CUPR.OS — NFT infrastructure (logical)

Logical entities for the **NFT infrastructure layer** owned by CUPR.OS and consumed by BudBook, BudBeat, and CUPR (see `JCS NFT Infrastructure.md`). **BudBook** remains SoR for Stash rows (**§3.3 `Accessory`**) that a claimed passport may attach to; CUPR.OS NFT services orchestrate wallets, drops, on-chain receipts, indexing, and B2B web3 admin.

Flow diagrams (hub-and-spoke, phygital → Stash, royalties, indexer → ads) live in the ecosystem viewer under **NFT infrastructure**; this section defines **data** shapes only.

### 9.1 `WalletLink`

Associates a chain wallet to a JCS identity via **SIWE-style** verification (or equivalent).

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `user_id` | FK → User | | **(extended)** Consumer link; nullable if wallet is tenant-only |
| `partner_account_id` | FK → PartnerAccount | | **(extended)** B2B tenant link for ops wallets |
| `chain_id` | string / int | Y | EVM chain id or equivalent |
| `address` | string | Y | Normalized wallet address (unique per `chain_id`) |
| `verified_at` | datetime | | Last successful ownership proof |
| `last_siwe_at` | datetime | | **(extended)** Last sign-in-with-ethereum (or equivalent) |

---

### 9.2 `MembershipTier` & `UserTierEntitlement`

**ERC-1155-style** tier definitions vs per-user balance/entitlement (membership tokens in the NFT doc).

**`MembershipTier`** (catalog / contract-facing)

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `partner_account_id` | FK → PartnerAccount | | **(extended)** Owning brand/tenant for B2B-configured tiers |
| `slug` | string | Y | Stable tier key for rules and UX |
| `name` | string | Y | Display name |
| `contract_address` | string | | **(extended)** On-chain collection / tier contract |
| `token_id` | string / int | | **(extended)** ERC-1155 id when applicable |
| `benefits_ledger_ref` | string / JSON pointer | | **(extended)** Link to perks configuration (discounts, early drop, gated rooms) |

**`UserTierEntitlement`**

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `wallet_link_id` | FK → WalletLink | Y | Holder wallet |
| `membership_tier_id` | FK → MembershipTier | Y | Tier granted |
| `balance` | int | Y | **(extended)** Token balance / seat count |
| `effective_from` | datetime | | **(extended)** |
| `effective_until` | datetime | | **(extended)** Optional expiry |

---

### 9.3 `BrandDrop`, `DropAllowlist`, `MintWindow`

Multi-tenant **drop / mint engine**: configuration, eligibility, and time/supply windows.

**`BrandDrop`**

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `partner_account_id` | FK → PartnerAccount | Y | Tenant running the drop |
| `slug` | string | Y | Stable id for URLs and APIs |
| `title` | string | Y | |
| `status` | enum | Y | draft \| scheduled \| live \| ended \| cancelled **(extended)** |
| `supply_cap` | int | | Max mints / sales |
| `metadata_policy` | string / JSON | | **(extended)** Pinning / immutability rules |

**`DropAllowlist`**

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `brand_drop_id` | FK → BrandDrop | Y | |
| `wallet_address` | string | Y | Allowlisted address **(extended)** |
| `max_mint` | int | | **(extended)** Per-wallet cap on this list |

**`MintWindow`**

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `brand_drop_id` | FK → BrandDrop | Y | |
| `starts_at` | datetime | Y | |
| `ends_at` | datetime | Y | |
| `eligibility_rule` | JSON / string | | **(extended)** Tier id, allowlist ref, public, etc. |

---

### 9.4 `NftMetadataRef`

**IPFS pinning** (or equivalent) plus immutable content reference for token metadata.

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `cid` | string | | Content id when using IPFS |
| `uri` | URL | Y | Resolved metadata URI (ipfs:// or gateway) |
| `content_hash` | string | | **(extended)** bytes32 or multihash for integrity |
| `immutable` | boolean | Y | Whether metadata is treated as immutable post-mint |

---

### 9.5 `PrimarySale` & `CheckoutSession` **(extended)**

**Primary sale handling** — checkout, receipts, linkage to drop and chain settlement.

**`PrimarySale`**

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `brand_drop_id` | FK → BrandDrop | Y | |
| `buyer_wallet_link_id` | FK → WalletLink | | **(extended)** |
| `tx_hash` | string | | On-chain settlement id |
| `quantity` | int | Y | Units purchased / minted |
| `currency` | string | | Fiat or native token symbol **(extended)** |
| `gross_amount` | money / decimal | | **(extended)** |

**`CheckoutSession`**

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `primary_sale_id` | FK → PrimarySale | | **(extended)** One checkout may fan out to multiple sales rows |
| `line_items` | JSON | | **(extended)** SKU / tier / price lines |
| `completed_at` | datetime | | |

---

### 9.6 `RoyaltySplitRule`

**Primary** and **secondary** revenue paths (platform, brand, collaborators) per NFT doc; implementation may use PaymentSplitter / royalty hooks **(extended)**.

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `partner_account_id` | FK → PartnerAccount | | **(extended)** Tenant-owned rule set |
| `brand_drop_id` | FK → BrandDrop | | **(extended)** Scoped to a drop/collection when set |
| `sale_phase` | enum | Y | primary \| secondary |
| `recipient_type` | enum | Y | brand \| collaborator \| platform \| other **(extended)** |
| `recipient_ref` | string / FK | | Wallet, org, or payout id **(extended)** |
| `basis_points` | int | | **(extended)** Share in basis points or use `weight` |
| `weight` | int | | **(extended)** Relative weight if not bps |

---

### 9.7 `ProductPassport` & `PhygitalVerification`

**Phygital verification**: QR/serial → verify → **claim** passport NFT → optional attachment to **BudBook Stash** `Accessory`.

**`PhygitalVerification`**

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `serial_or_qr_payload` | string | Y | Scanned identifier |
| `catalogue_item_id` | FK → CatalogueItem | | **(extended)** When serial maps to UIN SKU |
| `status` | enum | Y | valid \| invalid \| already_claimed \| revoked **(extended)** |
| `verified_at` | datetime | Y | |

**`ProductPassport`**

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `phygital_verification_id` | FK → PhygitalVerification | | Last successful verification |
| `nft_metadata_ref_id` | FK → NftMetadataRef | | On-chain metadata pointer |
| `claimed_wallet_link_id` | FK → WalletLink | Y | Wallet that claimed the passport |
| `accessory_id` | FK → Accessory | | **(extended)** BudBook Stash row in **§3.3** when linked in-app |
| `token_contract` | string | | **(extended)** |
| `token_id` | string | | **(extended)** |

---

### 9.8 `DisputeOrClaim`

**Dispute / claim lifecycle** (fraud prevention, transfers, replacement policies) **(extended)**.

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `product_passport_id` | FK → ProductPassport | | |
| `primary_sale_id` | FK → PrimarySale | | **(extended)** Purchase-related claims |
| `status` | enum | Y | open \| investigating \| resolved \| rejected **(extended)** |
| `resolution` | text | | |
| `policy_ref` | string | | **(extended)** Link to replacement / support policy |

---

### 9.9 `OnChainNftEvent` & `WalletAudienceSegment`

**Indexing** (on-chain events → normalized stream), **audiences** (wallet cohorts), **measurement** (export to ads / CMS per NFT doc).

**`OnChainNftEvent`**

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `chain_id` | string / int | Y | |
| `tx_hash` | string | Y | |
| `log_index` | int | | **(extended)** |
| `event_type` | enum | Y | mint \| transfer \| sale \| burn \| custom **(extended)** |
| `contract_address` | string | Y | |
| `token_id` | string | | |
| `from_address` | string | | |
| `to_address` | string | | |
| `payload` | JSON | | **(extended)** Normalized args / decoded log |

**`WalletAudienceSegment`**

| Attribute | Type | Req | Description |
|-----------|------|-----|-------------|
| `id` | UUID | Y | PK |
| `partner_account_id` | FK → PartnerAccount | | **(extended)** Tenant-scoped segment |
| `name` | string | Y | |
| `definition` | JSON | | **(extended)** Rules over `OnChainNftEvent` / holdings |
| `export_ad_campaign_id` | FK → AdCampaign | | **(extended)** **§5.6** activation target |
| `export_cms_ref` | string | | **(extended)** CMS personalization handle |

---

## 10. Entity relationship summary (text)

```
User 1──* Product
User 1──* Accessory
User 1──* Dispensary
User 1──* Session
Session *──1 Product
Session *──* Accessory (via accessories_used[])
Product *──* Strain / Terpene (via Cannadex semantics)
User *──* Circle (membership)
User *──* User (friends)

PartnerAccount (CUPR.OS) 1──* ChannelIntegration
PartnerAccount 1──* OperationalIntegration (signals)
PartnerAccount 1──* PartnerWebsite
PartnerAccount *──* CatalogueItem (UIN participation / hosting)

User ── Shop ── Unified Inventory Network (commerce bridge)
BudBookProSubscription ──► limited UIN / POD / loyalty

User 1──* WalletLink (NFT §9.1)
WalletLink 1──* UserTierEntitlement
MembershipTier 1──* UserTierEntitlement
PartnerAccount 1──* BrandDrop
BrandDrop 1──* DropAllowlist
BrandDrop 1──* MintWindow
BrandDrop 1──* PrimarySale
ProductPassport *──0..1 Accessory (BudBook Stash passport link)
OnChainNftEvent ──► WalletAudienceSegment ──► AdCampaign / CMS
```

---

## 11. Revision

Regenerate or amend this dictionary when `JCS Business Model Ecosystem.md` changes; bump a **Revision** note below when you edit fields.

| Date | Change |
|------|--------|
| 2026-05-06 | Initial dictionary from ecosystem document |
| 2026-05-11 | Added §9 NFT infrastructure logical dictionary; §2 SoR row; ER summary extensions; SoT preamble cites `JCS NFT Infrastructure.md` for §9 — per `JCS NFT Infrastructure.md` |
