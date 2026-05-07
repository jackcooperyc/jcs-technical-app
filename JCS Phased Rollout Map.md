# JCS Ecosystem — Phased Rollout Map

This map orders delivery so each phase **unlocks the next**: shared foundations first, then the **B2B intelligence loop**, then the **commerce loop** (Unified Inventory Network + consumer surface), then the **consumer engagement loop** (BudBook → BudBeat → Journal), and finally **glue** (BudBook Pro / Shop) and compounding features.

**Revision:** 2026-05-06

---

## 1. The three loops (reference)

These are the same three cycles described in your ecosystem model; phases below are designed to **close each loop** in order without building dead ends.

| Loop | What must exist for the loop to “close” |
|------|----------------------------------------|
| **B2B intelligence** | Channel + site context **and** at least one **operational** signal path into a **single dashboard** that can drive **CMS + attribution**. |
| **Commerce (UIN)** | **Catalogue + rules** (wholesale / host / affiliate) **and** a **consumer or partner path** that can **browse and complete** a transaction or commission event. |
| **Consumer engagement** | **BudBook** as SoR for **identity, Stash, Sessions**; **BudBeat** with **read-only** handoff and **Journal** writeback; **BudBook Pro** to fund **BudBeat** and **UIN** access without full CUPR.OS. |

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

**Exit criteria:** Marketing actions can be **attributed** to at least **one** operational metric (even if narrow).

---

### Phase B — **UIN v1** (catalogue + partner economics)

**Goal:** **Commerce loop** exists: same catalogue logic for **wholesale**, **site-hosted sales**, and **discovery**—even if consumer UI is still thin.

| Deliverable | Unlocks |
|-------------|---------|
| Generic smokeware catalogue (SKU master, fulfillment states) | CUPR manufacturing/network story |
| Partner inventory onboarding + visibility rules | Cross-store assortment |
| Hosting / affiliate rules (who can show whose SKUs, commission split) | **Commerce loop** semantics |
| POD path (subset of categories) | Merch + future branded glass |

**Exit criteria:** Two partners can complete a realistic scenario (e.g. **host** partner SKUs + **record** commission).

---

### Phase C — BudBook **core** (identity + journal spine)

**Goal:** **Consumer engagement loop** has a **system of record**: Stash → Session telemetry; Cannadex links optional but valuable.

| Deliverable | Unlocks |
|-------------|---------|
| BudBook accounts | BudBeat dependency |
| My Stash: Products, Accessories, Dispensaries | Session context |
| Session / Journal entity (full schema from data dictionary) | Insights + social later |
| Scanner / COA capture (your Montana origin story) | Differentiated onboarding |

**Exit criteria:** User can run **meaningful** session logs tied to stash objects.

---

### Phase D — **Shop + My Shops** (consumer ↔ commerce glue)

**Goal:** Wire **BudBook** to **UIN** and **live retail** signals (menus, deals, loyalty) as described.

| Deliverable | Unlocks |
|-------------|---------|
| My Shops: loyalty attach, live menu/deals (as feeds exist) | Local retention |
| **Shop** as gateway to **UIN** (browse, cart, checkout handoff) | **Commerce loop** visible to consumers |
| Map **favorite shops** to **partner_ids** where applicable | Clean attribution B2C ↔ B2B |

**Exit criteria:** A consumer can **discover** and **purchase** (or hand off to) network SKUs **through** Shop while supporting **commission** to the right partner.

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

**Exit criteria:** Live session produces a **Journal artifact**; Pro partner can **measure** BudBeat impact.

---

### Phase F — Compounding & moat (full doc vision)

**Goal:** Depth across **50-state compliance AI**, **programmatic ads**, **full integration portfolio**, **subscription** consumables, **games** on BudBeat, **exclusive circles**, etc.

| Area | Examples |
|------|------------|
| B2B | More ops integrations (Meadow/Nabis/Flower/Canix-class depth), richer attribution |
| UIN | POD ↔ generic glass merge, subscription SKUs |
| BudBook | Social graph scale, Circles sponsors, recommendations |
| BudBeat | Full media stack (AI beats, Apple Music, YouTube sync), mini-games |

**Exit criteria:** Loops **reinforce** each other (data moat + revenue density).

---

## 4. Phases as a dependency graph (order matters)

```mermaid
flowchart LR
  A["Phase A\nB2B minimal closed loop"]
  B["Phase B\nUIN v1"]
  C["Phase C\nBudBook core"]
  D["Phase D\nShop + My Shops"]
  E["Phase E\nPro + BudBeat"]
  F["Phase F\nCompound moat"]

  A --> B
  A --> C
  B --> D
  C --> D
  D --> E
  E --> F
  A -.-> E
  B -.-> E
```

**Note:** Phase **C** can start **in parallel** with **B** once **A** stabilizes (different teams). **D** needs **B + C**. **E** needs **C** (identity), **B** (something to sell / affiliate), and strongly benefits from **D**.

---

## 5. Swimlane: who touches which loop per phase

```mermaid
flowchart TB
  subgraph P["Phase A–B ( rails + catalogue )"]
    COS1["CUPR.OS team"]
    BRAND["CUPR / ops"]
    COS1 --> B2B_LOOP["B2B intelligence loop"]
    COS1 --> UIN1["UIN build"]
    BRAND --> UIN1
  end

  subgraph Q["Phase C–D ( consumer + glue )"]
    BB_TEAM["BudBook"]
    BB_TEAM --> ENG_LOOP["Consumer engagement loop\n(Stash / Sessions / Shops)"]
    BB_TEAM --> SHOP_LOOP["Shop → UIN"]
    COS1 --> SHOP_LOOP
  end

  subgraph R["Phase E ( live + Pro )"]
    BBT_TEAM["BudBeat"]
    BB_TEAM --> BBT_TEAM
    BBT_TEAM --> ENG_LOOP
    PRO["BudBook Pro"]
    PRO --> UIN1
    PRO --> BBT_TEAM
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

---

## 7. How to use this doc

- **Product:** Pick a phase as your **quarterly north star**; only add Phase F depth when **A–E** loops each have a **demoable closed cycle**.
- **Data:** Phase **A** defines **tenant + integration IDs**; Phase **B** adds **SKU + commission** keys; Phase **C–E** add **user_id** and **session** IDs so attribution stories stay joinable later.

If you want this rolled into a **single roadmap slide**, the table in §3 is the sequence; §2 and §4 are the **one-slide visuals**.
