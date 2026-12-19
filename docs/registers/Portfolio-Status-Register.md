---
pmbok_edition: "PMBOK 8"
pmbok_process_group: "Cross-Cutting (All Process Groups)"
pmbok_process: "4.3 Direct & Manage Portfolio Work (Orientation Snapshot)"
lifecycle_stage: "Live — tracks active portfolio funnel position"
governance_policy: "none (orientation snapshot, not a governed approval artifact)"
artifact_id: "portfolio-status-register"
version: "1.0 (live — overwritten in place whenever orientation changes)"
owner: "Menno Drescher (Director, CBa Consult)"
last_updated: "2026-12-17"
---

# Portfolio Status Register — Opportunities 2027

> **Purpose:** The single live snapshot answering, in under a minute, *"where is the 2027 portfolio right now, what just finished, what is next, and what baseline defects are open?"*
>
> **Not a governed approval artifact** — overwritten in place at natural pauses and milestone shifts (SIDPA `sequence-and-lessons.md` Rules #23–24). Authoritative per-idea data stays in [inventory-of-ideas.md](../../inventory-of-ideas.md).

## 1. Current Orientation (Read This First)

| Field | Value |
| --- | --- |
| **Current Portfolio Phase** | Q1 2027 Evidence Phase — one active project (`PR-FIN-010`, pre-pilot) ratified 2026-12-17 |
| **Active Capacity Cap** | 10–15 hrs/week · \$0 initial working capital |
| **Portfolio Coverage** | Inventory reality at 2026-12-17: **168 status-bearing rows — 161 `Idea`, 7 `Parked`, 0 `Pilot`** (plus duplicate/cross-listed rows without status). **5 Core Tier A flagships (6 IDs; `OP-FIN-010`/`009` paired Priority 1 wedge)**. Earlier "131/131" coverage claim superseded — see BFI-005. |
| **Active Projects / Pilots** | **1 active project:** `PR-FIN-010` (ratified 2026-12-17, pre-pilot evidence phase, 8–10 hrs/week, `OP-FIN-009` workstream). **0 pilots** (`Status = Pilot` withheld until G4 buyer-evidence threshold). `PR-ITG-014` dormant (0 hrs/week) until Q2 reactivation gate. Second project slot vacant until earned by evidence. |
| **Authoritative Execution Sequence** | [Tier_A_Executive_Summary_2027.md](../../Tier_A_Executive_Summary_2027.md) §3: Core 5 Tier A flagships (`OP-FIN-010`/`OP-FIN-009` Priority 1 wedge, `OP-ITG-014`, `OP-RSK-004`, `OP-ITG-013`, `OP-ITG-018` MIP) + Q1 wedge `OP-OPS-001 → OP-CX-001` |
| **Last Milestone Completed** | Curated **136 / 136** opportunity workspaces (**272 / 272** `Ideation-Document.md` & `Business-Case.md` files) with `0` defects; validated **`HYP-2027-007`** (RGP Continuous Close internal IP in 4.5/15 hrs); published [Flagship-Client-Journey-and-Execution-Playbook.md](Flagship-Client-Journey-and-Execution-Playbook.md) mapping the 5-phase client lifecycle from diagnostic wedge to pilot, Tier A, and MIP retainer (2026-11-29) |
| **Next Priority Unit of Work** | **Wave-1 evidence acquisition for `PR-FIN-010`:** Batch A warm outreach (Director-approved text + personal hooks) → 10 CFO/Controller discovery interviews (`HYP-2027-002`/`026`) → gate review at ≥2 scoped proposal requests or named pilot client. Falsification: 10 conversations, neither outcome → re-sequence to `OP-OPS-001` track. |
| **Graduated Standalone SIDPA Repos** | **`OP-ITG-017`** → [`mdresch/mxc`](https://github.com/mdresch/mxc) (Stage 10, `Phase 1 Complete (6/6 Epics · 17/17 stories) + Phase 2 Epics 007-009 Complete (271/271 tests + Win11 Lean Agent VM verified)` — see §2b below) *(other existing proprietary assets: `ICT-Governance-Framework-Application` for `OP-ITG-002`/`013`, `sidpa-template` for governance reference)* |

## 2. Q1–Q4 2027 Priority Wave Status

| Wave | Target Window | Lead Opportunity ID(s) | Current SIDPA Stage | Next Gate | Engagement Track |
| --- | --- | --- | --- | --- | --- |
| **Wave 1 (Fastest Proof)** | Q1 2027 | `OP-OPS-001 → OP-CX-001` | Stage 2–3 (`HYP-2027-001` **Testing**; [Pilot-Charter](../../opportunities/OP-OPS-001_Quote_to_delivery_handoff_map/Pilot-Charter.md) draft) | **15 outreach conversations** → paid pilot or sponsor → **`G4` sign-off** | Lightweight Advisory (Track A) |
| **Wave 1 (Financial Truth) — ACTIVE PROJECT** | Q1 2027 | `PR-FIN-010` + `OP-FIN-009` workstream | Project pre-pilot, evidence phase (ratified 2026-12-17; `HYP-2027-007` **Validated**, `HYP-2027-002`/`026`/`027` open at 0 conversations) | **10 CFO/Controller interviews** → ≥2 scoped proposal requests or named client → **`Pilot` G4 sign-off** | Lightweight Advisory (Track A) |
| **Wave 2 (AI & Compliance)** | Q2 2027 | `OP-ITG-014` *(dormant until Q2 reactivation gate)*, `OP-RSK-004`, `OP-ITG-013` | Stage 3-4 Pre-Pilot Packaged (Market Research + Questionnaires + Pilot Charters + Delivery Playbooks) | Tier 2 Research → Stage 3–4 Pre-Pilot Gate | Hybrid / Platform-Backed |
| **Wave 3 (Scale & Retainer)** | Q2–Q4 2027 | `OP-ITG-017`, `OP-ITG-018` (MIP), `OP-ITG-015`, `OP-STR-004`/`005`, `OP-ITG-016` | `OP-ITG-017` Track B Stage 10 (see §2b); others Stage 1a | Deferred until Wave 1–2 pilot signal (`OP-ITG-017` awaiting Phase 1 completion / commercial pilot) | Platform-Backed / Retainer |

### 2b. Graduated Track B Repositories *(Non-Duplicating Rollup)*

*Generated via `python scripts/export_portfolio_rollup.py` in each graduated `sidpa-template` repo. All ADRs, stories, subsidiary plans, gate JSONs, and execution queues stay exclusively in the graduated repository; refresh only at macro gate crossings (Stage 8, Phase/Epic completion / Stage 11 Audit, Stage 12/18 close).*

| Opportunity ID | Graduated Track B Repo (SSOT) | Macro Stage & Baseline | Coarse Delivery Progress | Commercial / Pilot Status | As Of |
| --- | --- | --- | --- | --- | --- |
| `OP-ITG-017` | [`https://github.com/mdresch/mxc`](https://github.com/mdresch/mxc) (`feat/hyperv-v2-rebased`) → `docs/registers/Project-Status-Register.md` | **Stage 18** Program complete (`PMP-BL-v4.0.0`; Phases 1–4; ready for commercial pilots per repo register) | Engineering SSOT in repo; portfolio [OP-ITG-017 commercial pack](../../opportunities/OP-ITG-017_MXC_HyperV_JIT_Scale_to_Zero/Ideation-Spark.md) (Tier 2 research 2026-11-26) | Track B **build done**; portfolio inventory **`Idea`** until client Pilot #1 & `G4` | 2026-11-26 |
| `OP-ITG-013` *(Portal)* | [`https://github.com/mdresch/agent-governance-onboarding`](https://github.com/mdresch/agent-governance-onboarding) (`main` @ `c8ba282`) → `docs/registers/Project-Status-Register.md` | Stage 1 (Initiating — `sidpa-template` initialized; pre-Stage-8 prototype in `prototype/index.html`) | 0 epics (Initiating) | **`Idea`** — **PR preparation mode** ([PR-ITG-013-Preparation-Checklist.md](../../opportunities/OP-ITG-013_Enterprise_AI_Agent_Governance/PR-ITG-013-Preparation-Checklist.md)); `G4` not signed; `HYP-2027-013`/`014` = `Formulated` until Wave 0 invites | 2026-11-26 |

## 3. Pending Design-Time Baseline Feedback (`BFI-NNN`)

*Per SIDPA `chain-coverage.md` §3.1, document/ranking inconsistencies found before execution are logged here (`evidence_basis: design_time`) — never mixed into [Lessons-Learned-Register.md](Lessons-Learned-Register.md).*

| ID | Affected Artifacts | Finding | Resolution | Status |
| --- | --- | --- | --- | --- |
| `BFI-001` | [inventory-of-ideas.md](../../inventory-of-ideas.md) §17 vs. [Tier_A_Executive_Summary_2027.md](../../Tier_A_Executive_Summary_2027.md) §3 | `OP-ITG-013` is #1 in strategic-value Priority Index vs. #5 in delivery execution sequence (documented in [op-itg-tracker.md](op-itg-tracker.md) §2). | Confirmed by Director (2026-11-20): keep Executive Summary #5 as authoritative delivery order; inventory #1 remains strategic-value ranking. | **Closed** (2026-11-20) |
| `BFI-002` | [inventory-of-ideas.md](../../inventory-of-ideas.md) §6 vs. [Tier_A_Executive_Summary_2027.md](../../Tier_A_Executive_Summary_2027.md) §3 | `OP-ITG-015` tagged `Q2 2027` in inventory row vs. `Q3–Q4 2027` in Executive Summary. | Confirmed by Director (2026-11-20): aligned `OP-ITG-015` in `inventory-of-ideas.md` and `op-itg-tracker.md` to `Q3–Q4 2027`. | **Closed** (2026-11-20) |
| `BFI-003` | [inventory-of-ideas.md](../../inventory-of-ideas.md) §6, [op-itg-tracker.md](op-itg-tracker.md) §3 | Scope flags on `OP-ITG-008` (Spatial/AR Content Design) and `OP-ITG-009` (Global Data Centers in Space) — likely not IT consulting items. | Confirmed by Director (2026-11-20): keep both in place as-is (`OP-ITG-009` remains Parked / Tier D). | **Closed** (2026-11-20) |
| `BFI-004` | [inventory-of-ideas.md](../../inventory-of-ideas.md) §7 (`OP-OPS-001`, `OP-OPS-002`, `OP-OPS-003` rows), [market-analysis-2027.md](../../market-analysis-2027.md) §5, §7, [Tier_A_Executive_Summary_2027.md](../../Tier_A_Executive_Summary_2027.md) §2–3, [Opportunities_2027_Priority_Report.html](../reports/Opportunities_2027_Priority_Report.html) §02 | **Quote-to-Cash carries a stronger evidence badge than its evidence chain supports.** (a) `OP-OPS-003`'s "🟢🟢 Best-evidenced idea in the entire inventory" cites market-analysis §5, which is the *Sales* section: SyncGTM (78% of 1,200+ B2B firms run a dedicated RevOps function) and ISG (>50% of revenue leaders embed RevOps in strategic planning by 2027). Both establish that RevOps is permanent *infrastructure*; neither evidences demand or willingness-to-pay for a Q2C handoff **diagnostic**. (b) `OP-OPS-001`'s badge reads "Fastest, most concrete pilot candidate — see `OP-OPS-003`", so the two rows cite each other as support; three rows appear to corroborate but resolve to two third-party statistics and a cross-reference. (c) market-analysis §7 marks the whole cluster 🟡 "still no hard universal $-leakage figure for handoff friction" — the largest gap in a CFO/COO business case. (d) No supply-side or competitive analysis exists anywhere (client's own RevOps team, CPQ/CRM vendors, Big Four process mining), so differentiation is unevidenced. (e) Placement differs by view: Tier A flagship in the Executive Summary §2 but "A — Unranked" in Priority Report §02 strategic-value index, and `OP-OPS-003` holds no proprietary IP anchor (cf. `OP-FIN-009`/`010` RGP provenance, `OP-ITG-013`/`014` ADPA/ECS/MXC), making it the least defensible flagship long-term. *Not a ranking error:* the high placement is defensible as an **entry-and-proof vehicle** (cheapest Tier A build at 8–12 wks / €1,500–€6,000+, reachable COO/CRO/CFO buyer below procurement threshold, €0 new software spend, rides Wave 1 `OP-OPS-001` fieldwork) and overstated as a **market-evidenced flagship**. | Logged 2026-11-23 (Director). Proposed resolution, not yet approved: (1) downgrade `OP-OPS-003`'s note from "best-evidenced idea in the entire inventory" to "best-evidenced *entry wedge*; flagship status rests on scaling leverage, not market proof"; (2) remove the circular `OP-OPS-001 → OP-OPS-003` badge reference and cite §7 instead; (3) relabel the Priority Report entry as "A – Unranked (entry/proof vehicle)" with that rationale; (4) add a competitive/supply-side paragraph before the Tier 3 Pre-Pilot Gate; (5) treat the D3 leakage register benchmark (≥5 traced deal sets) as the compensating control that closes gap (c). | **Open** (2026-11-23) |

| `BFI-005` | [inventory-of-ideas.md](../../inventory-of-ideas.md), this register §1–§2, `OP-FIN-010`/`OP-ITG-014` graduation gates | **Promotion-vs-register discrepancy.** Two paper promotions (`PR-ITG-014` 2026-11-28, `PR-FIN-010` 2026-12-06) were recorded in opportunity folders on packaging alone (no named client, no met hypothesis threshold; FIN-010 had no registered hypothesis), while this register still claimed 131 items / 0 pilots and ITG-014 claimed portfolio sync "SYNCED". Inventory actually held 168 status-bearing rows (161 `Idea`, 6 `Parked`, 1 `Pilot`). FIN-010 pricing also carried four conflicting anchors. | **Resolved by Director decision 2026-12-17:** ratify `PR-FIN-010` as the one active Q1 project (pre-pilot, evidence phase; `OP-FIN-009` workstream; inventory status stays `Idea`, `Pilot` withheld until G4 buyer-evidence threshold); park `PR-ITG-014` dormant (0 hrs/week, inventory `Parked`) until Q2 reactivation gate; pricing confirmed Diagnostic €3,500–€5,000 · Engine €8,500–€18,000 and synced; `HYP-2027-026`/`027` registered; counts in §1 corrected (161 `Idea`, 7 `Parked`, 0 `Pilot`). Sibling-repo claim for `PR-FIN-010` flagged unverified/to confirm. | **Closed** (2026-12-17) |

## 4. Maintenance Cadence

- Update §1 and §2 whenever an opportunity advances a tier (`Spark` → `Tier 2` → `Tier 3 Gate` → `Pilot`), graduates to a standalone `sidpa-template` repo, or closes a quarterly review.
- Log new cross-document discrepancies in §3 (`BFI-NNN`) and close them when reconciled.
- Do not duplicate per-idea inventory fields here; cite [inventory-of-ideas.md](../../inventory-of-ideas.md) and pillar trackers like [op-itg-tracker.md](op-itg-tracker.md).
