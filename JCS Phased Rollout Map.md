# JCS Ecosystem — Phased Rollout Map

This map orders delivery so each phase **unlocks the next**: shared foundations first, then the **B2B intelligence loop**, then the **commerce loop** (Unified Inventory Network + consumer surface), then the **consumer engagement loop** (BudBook → BudBeat → Journal), and finally **glue** (BudBook Pro / Shop) and compounding features.

**Merged phygital track:** *Business Model Ecosystem* **Part 6 — Implementation Phasing** (Thirdweb/Pinata ownership infrastructure, UIN pilots, wallet-optional claims, BudBeat monetization, royalty + ads moat, exploratory utility token) is **folded into the same Phase A–F labels below**. Part 6’s internal “Phase A–F” names are **retired here** in favor of this document’s phases so planning has a **single** timeline. Ownership infrastructure work **starts in A** (contract + metadata + gas strategy), **pilots in B** on UIN SKUs, **surfaces to consumers in D–E** (claim + Pro + BudBeat), and **compounds in F**.

**Revision:** 2026-05-11 (merged Part 6 phygital milestones; §4 dependency + phygital diagram canonical here — removed from Architecture diagrams); 2026-05-06 (initial three-loop rollout)

---

## 1. The three loops (reference)

These are the same three cycles described in your ecosystem model; phases below are designed to **close each loop** in order without building dead ends.

| Loop | What must exist for the loop to “close” |
|------|----------------------------------------|
| **B2B intelligence** | Channel + site context **and** at least one **operational** signal path into a **single dashboard** that can drive **CMS + attribution**. |
| **Commerce (UIN)** | **Catalogue + rules** (wholesale / host / affiliate) **and** a **consumer or partner path** that can **browse and complete** a transaction or commission event. |
| **Consumer engagement** | **BudBook** as SoR for **identity, Stash, Sessions**; **BudBeat** with **read-only** handoff and **Journal** writeback; **BudBook Pro** to fund **BudBeat** and **UIN** access without full CUPR.OS. |
| **Phygital ownership (CUPR.OS)** | **Physical sale → optional on-chain certificate** (QR/serial), **wallet-optional claim**, **secondary royalties**, and **wallet/tier signals** for CMS/ads — configured in **CUPR.OS** and powered by Thirdweb, Pinata/IPFS, and Base/Polygon, without commingling POS cannabis sale data (per ecosystem doc). |

---

## 2. One picture: how the three loops interlock

```mermaid
%%{init: {'theme': 'dark', 'flowchart': {'nodeSpacing': 70, 'rankSpacing': 95, 'padding': 28, 'curve': 'basis'}, 'themeVariables': {'fontSize': '19px', 'fontFamily': 'system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', 'primaryTextColor': '#f8fafc', 'primaryColor': '#334155', 'lineColor': '#94a3b8', 'secondaryColor': '#1e293b', 'tertiaryColor': '#0f172a'}}}%%
flowchart TB
  subgraph B2B["B2B intelligence loop"]
    CH["Channel + web context"]
    OPS["Operational APIs\n(menu, inventory, fulfillment, compliance)"]
    DASH["Unified dashboard"]
    CMS["CMS + compliance AI"]
    ADS["Ads + attribution"]
    CH --> CMS
    WEB["1-Click / hosted site"] --> CMS
    OPS --> DASH
    DASH --> CMS
    DASH --> ADS
  end

  subgraph COM["Commerce loop (UIN)"]
    UIN["Unified Inventory Network"]
    CAT["Catalogue:\ngeneric / partner / POD"]
    HOST["Cross-partner hosting +\naffiliate rules"]
    CAT --> UIN
    UIN --> HOST
  end

  subgraph CON["Consumer engagement loop"]
    BB["BudBook:\nidentity, Stash, Sessions, Shops"]
    SHOP["Shop → UIN"]
    PRO["BudBook Pro:\nloyalty, limited UIN, sponsors"]
    BBT["BudBeat:\nread-only Stash/Classes → Journal"]
    BB --> SHOP
    SHOP --> UIN
    PRO --> UIN
    PRO --> BBT
    BB --> BBT
    BBT --> BB
  end

  COS["CUPR.OS"] --> DASH
  COS --> UIN
```

*Diagram note:* `CUPR.OS → DASH` and `CUPR.OS → UIN` summarize the platform feeding the operational dashboard and the catalogue layer; the B2B subgraph holds the full channel → CMS → ads chain.

**Reading the diagram:** CUPR.OS feeds **both** intelligence and **UIN**. Inside the consumer subgraph, BudBook reaches **UIN** via **Shop**, BudBook Pro reaches **UIN** on **limited** terms and **sponsors** BudBeat while BudBeat **writes back** to BudBook. **Ads + attribution** live inside the B2B subgraph (operational signals → dashboard → CMS/ads).

---

## 3. Phased rollout (what ships when)

### Phase A — Foundations & a minimal **closed** B2B loop

**Goal:** One partner type can connect **identity**, **at least one listing channel**, and **one operational source** so **dashboard + CMS** are fed by **real signals**, not placeholders.

| Deliverable | Unlocks |
|-------------|---------|
| Partner tenant model (CUPR.OS) | All B2B features |
| Multi-channel integration (start with 1–2 high-value channels) | Listing consistency |
| 1-Click Website (single vertical slice: e.g. smoke shop **or** dispensary) | Owned destination |
| One operational integration path (e.g. POS **or** menu feed) | Live inventory/menu truth |
| Minimal operational dashboard (KPIs aligned to doc: menu performance, inventory movement, fulfillment/compliance **as available**) | **B2B intelligence loop** starts to close |
| CMS slice: asset storage + publish to **site + one social** | Marketing tied to something measurable |

**Phygital / CUPR.OS ownership (merged Part 6 → Phase A)**

| Deliverable | Unlocks |
|-------------|---------|
| **Thirdweb / Pinata / Base-Polygon strategy** finalized; API + security review; integration **scoped to UIN product onboarding** (no pilot SKUs required yet) | Phygital work is an integration, not a fork |
| **Token-gating middleware** for CUPR.OS dashboard / tier surfaces (Bronze / Silver / Gold) — wired to **tenant auth**, even if token contracts are stubbed | Same auth story for future Pro passes |
| **ERC-1155 BudBook Pro membership** — **schema + Token ID plan** through CUPR.OS ownership infrastructure (contract deployment can wait until Phase **E**) | Pro flywheel has a defined on-chain shape |
| Optional **engineering spike**: email-based **embedded wallet** prototype (no production traffic) | De-risks Part 6 wallet-optional claim UX for Phase **D** |

**Exit criteria:** Marketing actions can be **attributed** to at least **one** operational metric (even if narrow). **Additionally:** ownership path to production is **signed and scoped**; token-ID / gating design is **documented** for handoff to Phase **B** pilots and Phase **E** Pro launch.

---

### Phase B — **UIN v1** (catalogue + partner economics)

**Goal:** **Commerce loop** exists: same catalogue logic for **wholesale**, **site-hosted sales**, and **discovery**—even if consumer UI is still thin.

| Deliverable | Unlocks |
|-------------|---------|
| Generic smokeware catalogue (SKU master, fulfillment states) | CUPR manufacturing/network story |
| Partner inventory onboarding + visibility rules | Cross-store assortment |
| Hosting / affiliate rules (who can show whose SKUs, commission split) | **Commerce loop** semantics |
| POD path (subset of categories) | Merch + future branded glass |

**Phygital / CUPR.OS ownership (merged Part 6 → Phase B)**

| Deliverable | Unlocks |
|-------------|---------|
| **UIN SKU flag** for optional phygital issuance at onboarding; **pilot cohort** (target: **first 3** partner brands) with CUPR.OS-generated **ownership certificates** bound to QR/serial payloads | Commerce loop produces **real** ownership events |
| **CMS → Thirdweb / Pinata** operational workflow: drop / certificate generation + metadata storage + partner **claim surface** (subdomain or hosted page) for pilots | Marketing and ops own the phygital lifecycle |
| **CUPR.OS analytics slice:** ownership-event velocity, holder retention, secondary activity (dashboard feeds, even if manual exports at first) | B2B intelligence loop absorbs **on-chain** signals |
| **LockBox / hero SKU** phygital: **QR → NFT** production flow **designed** (and pilot if manufacturing path allows) | Aligns hardware story with UIN |

**Exit criteria:** Two partners can complete a realistic scenario (e.g. **host** partner SKUs + **record** commission). **Additionally:** At least **one** pilot can show **end-to-end** catalogue SKU → sale → **certificate issued** → **claim completed** (wallet or embedded wallet).

---

### Phase C — BudBook **core** (identity + journal spine)

**Goal:** **Consumer engagement loop** has a **system of record**: Stash → Session telemetry; Cannadex links optional but valuable.

| Deliverable | Unlocks |
|-------------|---------|
| BudBook accounts | BudBeat dependency |
| My Stash: Products, Accessories, Dispensaries | Session context |
| Session / Journal entity (full schema from data dictionary) | Insights + social later |
| Scanner / COA capture (your Montana origin story) | Differentiated onboarding |

**Phygital / CUPR.OS ownership (merged Part 6 → Phase C)**

| Deliverable | Unlocks |
|-------------|---------|
| **Stash / accessory model** reviewed for optional **product passport** link (FK or deep link only; chain optional until **D**) | BudBook SoR stays clean; phygital attaches later |
| **Account identity** ready to associate with **embedded-wallet** identity used at claim time (no UX surface required yet) | Phase **D** post-purchase claim does not require a schema rewrite |

**Exit criteria:** User can run **meaningful** session logs tied to stash objects.

---

### Phase D — **Shop + My Shops** (consumer ↔ commerce glue)

**Goal:** Wire **BudBook** to **UIN** and **live retail** signals (menus, deals, loyalty) as described.

| Deliverable | Unlocks |
|-------------|---------|
| My Shops: loyalty attach, live menu/deals (as feeds exist) | Local retention |
| **Shop** as gateway to **UIN** (browse, cart, checkout handoff) | **Commerce loop** visible to consumers |
| Map **favorite shops** to **partner_ids** where applicable | Clean attribution B2C ↔ B2B |

**Phygital / CUPR.OS ownership (merged Part 6 → Phase D)**

| Deliverable | Unlocks |
|-------------|---------|
| **Post-purchase wallet-optional claim flow** end-to-end: checkout / Shop handoff → **email-based embedded wallet** (or external wallet) → **ownership NFT** via CUPR.OS ownership infrastructure | Part 6 **A** spike becomes **production** on a real consumer path |
| **Branded claim pages** (partner subdomain or CMS-generated) consistent with pilot workflow from Phase **B** | Trust + repeatability for multi-tenant rollout |

**Exit criteria:** A consumer can **discover** and **purchase** (or hand off to) network SKUs **through** Shop while supporting **commission** to the right partner. **Additionally:** For eligible UIN SKUs, a buyer can **complete a certificate claim** without downloading a self-custody wallet first.

---

### Phase E — BudBook Pro + BudBeat (close the **Pro** flywheel)

**Goal:** **BudBook Pro** funds **BudBeat** presence and gives **non–full CUPR.OS** entities **network access**; BudBeat **reads** BudBook **only** and **writes Journal**.

| Deliverable | Unlocks |
|-------------|---------|
| BudBook Pro tier (profile, SEO, loyalty, **scoped UIN/POD**) | Glue without full COS |
| BudBeat: BudBook auth gate | Trust boundary |
| Read-only **Classes + Stash** in session | Live telemetry UX |
| Session → Journal sync | **Consumer engagement loop** closes |
| Pro: sponsor slots / trends + **analytics** | Monetization on live |

**Phygital / CUPR.OS ownership (merged Part 6 → Phase E)**

| Deliverable | Unlocks |
|-------------|---------|
| **BudBook Pro ERC-1155 membership passes live** via CUPR.OS ownership infrastructure (implements Token ID design from Phase **A**); perks composable with UIN where documented | Part 6 **A** “architecture” becomes **shippable** |
| **BudBeat Pro** (creator tier): extended recording, AI beat quota, analytics, custom game decks | Creator revenue line |
| **Livestream tipping** (CŪPR Points / fiat credits); platform take where applicable | Live monetization |
| **NFT-gated sessions** — tier check at session entry using **CUPR.OS-issued** pass | Aligns BudBeat access with on-chain Pro story |
| **Beat Marketplace** commission infrastructure (user / AI beats licensed between users) | Part 6 **D** marketplace line lands with live audience |

**Exit criteria:** Live session produces a **Journal artifact**; Pro partner can **measure** BudBeat impact. **Additionally:** At least one **NFT-gated** or **pass-gated** session ships to production; **Pro passes** are mintable/claimable on the agreed **gas strategy** (e.g. Base) per ecosystem doc.

---

### Phase F — Compounding & moat (full doc vision)

**Goal:** Depth across **50-state compliance AI**, **programmatic ads**, **full integration portfolio**, **subscription** consumables, **games** on BudBeat, **exclusive circles**, etc.

| Area | Examples |
|------|------------|
| B2B | More ops integrations (Meadow/Nabis/Flower/Canix-class depth), richer attribution |
| UIN | POD ↔ generic glass merge, subscription SKUs |
| BudBook | Social graph scale, Circles sponsors, recommendations |
| BudBeat | Full media stack (AI beats, Apple Music, YouTube sync), mini-games |

**Phygital / CUPR.OS ownership (merged Part 6 → Phase F)**

| Area | Examples |
|------|----------|
| **Loyalty + royalties** | Multi-brand cross-discounts for Gold-tier (and similar); **PaymentSplitter**-style contracts for brand + collaborator (e.g. glassblower) splits; **white-label ownership** tier for large brands |
| **Ads + data moat** | **Wallet-segment** and **tier-segment** targeting in CUPR.OS Ads; **secondary-market webhooks** into operational dashboards; cross-platform **holder enrichment** |
| **BudBeat depth** | **Ticket-gated** events infrastructure (host-set entry, platform commission) |
| **Utility token (exploratory)** | *Ecosystem Part 6 Phase F only:* CŪPR Points as governance / staking / native rail — **requires legal + SEC-context review**; **no commitment** until Phase **F** exploratory gate is passed |

**Exit criteria:** Loops **reinforce** each other (data moat + revenue density). **Additionally:** On-chain holder cohorts measurably **feed** at least one **CMS or ads** workflow; secondary royalties **reconcile** in reporting; utility token work stays **explicitly optional** and gated.

---

## 4. Phases as a dependency graph (order matters)

This section holds the **canonical** phase dependency diagram for the rollout (including phygital / ownership overlay stubs). The same chart was previously duplicated on the **Architecture diagrams** page; it now lives **only here** so sequencing stays next to the phase tables in §3.

```mermaid
flowchart LR
  A["Phase A foundations + ownership scope"]
  B["Phase B UIN v1 + phygital pilots"]
  C["Phase C BudBook core"]
  D["Phase D Shop My Shops + claim"]
  E["Phase E Pro + BudBeat + passes"]
  F["Phase F compound moat + optional token"]

  A --> B
  A --> C
  B --> D
  C --> D
  D --> E
  E --> F
  A -.-> E
  B -.-> E

  B -.-> Kp["Ownership UIN pilots"]
  D -.-> Cl["Consumer claim flow"]
  E -.-> Pg["Passes gate BudBeat"]
```

**Structured outline (skim / print):**

- **Phase A** — Foundations plus minimal closed B2B loop; ownership infrastructure scoped; token-gating design; ERC-1155 BudBook Pro pass **schema** through CUPR.OS.
- **Phase B** — UIN v1 plus phygital pilots on flagged SKUs; CMS → Thirdweb/Pinata workflow; ownership analytics feeds.
- **Phase C** — BudBook core (identity, Stash, Sessions, scanner); hooks for later passport attach.
- **Phase D** — Shop + My Shops; post-purchase wallet-optional claim; branded claim pages.
- **Phase E** — BudBook Pro + BudBeat; passes live via CUPR.OS ownership infrastructure; BudBeat Pro; tipping; NFT-gated sessions; Beat marketplace.
- **Phase F** — Compounding moat; wallet/tier ads; royalties; white-label ownership; ticket-gated events; **utility token exploratory only**.
- Dashed **A → E** and **B → E** — BudBook Pro and UIN value can start before Shop glue is complete. See **§8** for legacy ecosystem Part 6 letter mapping.

**Note:** Phase **C** can start **in parallel** with **B** once **A** stabilizes (different teams). **D** needs **B + C**. **E** needs **C** (identity), **B** (something to sell / affiliate), and strongly benefits from **D**.

**Phygital overlay:** **A** seeds ownership + gating design; **B** proves UIN ownership **pilots**; **D** adds **consumer claim** post-checkout; **E** ties **Pro + BudBeat** to passes and gated live; **F** compounds **royalties + ads targeting + ticket infra** (and optional **utility token**).

---

## 5. Swimlane: who touches which loop per phase

```mermaid
flowchart TB
  subgraph phaseAB ["Phase A–B: rails, catalogue, ownership scope"]
    COS1["CUPR.OS team"]
    BRAND["CUPR / ops"]
    OWN["CUPR.OS\nownership layer"]
    COS1 --> B2B_LOOP["B2B intelligence loop"]
    COS1 --> UIN1["UIN build"]
    COS1 --> OWN
    OWN --> UIN1
    BRAND --> UIN1
  end

  subgraph phaseCD ["Phase C–D: consumer, Shop, claim"]
    BB_TEAM["BudBook"]
    BB_TEAM --> ENG_LOOP["Consumer engagement loop\n(Stash / Sessions / Shops)"]
    BB_TEAM --> SHOP_LOOP["Shop → UIN"]
    COS1 --> SHOP_LOOP
    OWN --> SHOP_LOOP
  end

  subgraph phaseE ["Phase E: live, Pro, passes"]
    BBT_TEAM["BudBeat"]
    BB_TEAM --> BBT_TEAM
    BBT_TEAM --> ENG_LOOP
    PRO["BudBook Pro"]
    PRO --> UIN1
    PRO --> BBT_TEAM
    OWN --> PRO
  end
```

---

## 6. “Glue” highlights (where cohesion actually happens)

| Glue element | Connects |
|--------------|----------|
| **Operational signals → CMS / ads** | B2B intelligence loop |
| **UIN + hosting + affiliate** | Commerce loop |
| **Shop + BudBook Pro (scoped UIN)** | B2C ↔ B2B without everyone being full COS |
| **BudBeat → Journal** | Live media → personal dataset → retention |
| **Shop checkout → ownership claim** | Commerce loop → **ownership event** without mixing POS payloads |
| **Wallet / tier segments → Ads** | Phygital loop → **B2B intelligence loop** (first-party cohorts) |

---

## 7. How to use this doc

- **Product:** Pick a phase as your **quarterly north star**; only add Phase F depth when **A–E** loops each have a **demoable closed cycle**. Treat **phygital pilots (B)** and **consumer claim (D)** as **hard dependencies** before scaling **pass-gated BudBeat (E)**.
- **Data:** Phase **A** defines **tenant + integration IDs**; Phase **B** adds **SKU + commission** keys **and** optional **phygital_product_id / certificate_id** (or provider refs) for joinable analytics; Phase **C–E** add **user_id** and **session** IDs; Phase **D+** add **wallet / embedded-wallet subject** for claim flows **separate from** cannabis POS transaction IDs.
- **Legal / compliance:** Keep **on-chain ownership** pipelines **separate from POS cannabis sale payloads** (per ecosystem Part 5–7); utility token work stays in **Phase F exploratory** until counsel signs off.

If you want this rolled into a **single roadmap slide**, the table in §3 is the sequence; **§2**, **§4** (dependency + phygital overlay), and **§5** (swimlane) are the **one-slide visuals**.

---

## 8. Reference: ecosystem Part 6 → this map (retired labels)

Use this table only when reading older **“Part 6 Phase A–F”** language in `JCS Business Model Ecosystem.md`.

| Ecosystem Part 6 (legacy) | Rollout phase (this doc) |
|---------------------------|--------------------------|
| Part 6 Phase A (months 1–3): ownership infrastructure scoped, ERC-1155 Pro **design**, wallet claim **spike**, dashboard token-gating | **Phase A** (foundations) |
| Part 6 Phase B (3–6): 3 UIN phygital pilots, CMS→Thirdweb/Pinata drops, ownership analytics, LockBox QR→NFT design | **Phase B** (UIN v1 + pilots) |
| Part 6 — (no separate consumer phase): claim UX production | **Phase D** (Shop + claim) |
| Part 6 Phase C (4–8): BudBeat Pro, sponsorships, tipping, NFT-gated sessions | **Phase E** (Pro + BudBeat) |
| Part 6 Phase D (6–12): cross-brand discounts, PaymentSplitter collabs, white-label ownership, Beat Marketplace | **Phase E** (marketplace) + **Phase F** (loyalty / royalties / white-label depth) |
| Part 6 Phase E (12–18): wallet-segment ads, webhooks, enrichment, ticket-gated infra | **Phase F** |
| Part 6 Phase F: utility token exploratory | **Phase F** (explicit exploratory track) |
