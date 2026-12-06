---
pmbok_edition: "PMBOK 8"
pmbok_process_group: "Initiating"
pmbok_process: "Benefits & Commercial Viability (Preliminary Stage 3 Business Case)"
lifecycle_stage: "Stage 1b/2 -> Preliminary Stage 3 (Conditional on Stage 2 Validation)"
opportunity_id: "OP-ITG-015"
execution_track: "Tier A - Flagship (Pillar 17 Priority #5)"
requires_human_approval: "true"
approval_status: "PENDING_STAGE2_VALIDATION_AND_DIRECTOR_SIGNOFF"
linked_hypotheses: "Pending Stage 2 CISO/Risk Committee Validation (3–5 interviews)"
primary_source: "Tier_A_Executive_Summary_2027.md, inventory-of-ideas.md & OP-ITG-030 (0 ADPA .docx assigned)"
date: "2026-12-06"
owner: "Menno Drescher (Director, CBa Consult)"
---

# Business Case — OP-ITG-015: Cryptographic Sovereignty & Trust Architecture Assessment

> **Governance & SSOT:** Governed under [Tailored-Hybrid-SIDPA-Governance.md](../../docs/governance/Tailored-Hybrid-SIDPA-Governance.md) (PMBOK 8 Initiating). Tier A Flagship Priority #5 alignment is anchored in [Tier_A_Executive_Summary_2027.md](../../Tier_A_Executive_Summary_2027.md) and [inventory-of-ideas.md](../../inventory-of-ideas.md); sibling files are [Ideation-Document.md](./Ideation-Document.md), [Ideation-Spark.md](./Ideation-Spark.md), and [Source-Documents.md](./Source-Documents.md).

## 1. Executive Summary

| Dimension | Commercial Baseline |
| --- | --- |
| **Target Buyer & Segment** | CIOs, CISOs & Risk Committees in DORA-regulated Financial Services, Critical SaaS/Infra, and Government / Defense / Health Boards (Medium & Large) |
| **Offer Type & Toolkit** | Platform-Backed Assessment backed by Risk Management toolkit & 8-Domain Trust Topology Rubric |
| **Engagement Horizon & Effort** | **Tier 1 Diagnostic:** 3–4 weeks (24–32 hrs Director capacity)<br>**Tier 2 Full Blueprint:** 6–10 weeks (48–80 hrs Director capacity; Q3–Q4 2027) |
| **Working Capital & Fee Band** | $0 initial working capital; **€4,500–€7,500** (Tier 1 Scan) / **€9,500–€15,000+** (Tier 2 Multi-Artifact Blueprint) |
| **Primary Strategic Value** | Tier A Flagship #5 (Sovereign Information); anchors `OP-ITG-010`, `OP-ITG-014`, `OP-ITG-017`, and `OP-RSK-006` |

## 2. Business Need & Cost of Inaction

Under DORA, NIS2, EU tech-sovereignty mandates, and CLOUD Act extraterritorial jurisdiction risks, boards of regulated European enterprises, critical infrastructure operators, defense suppliers, and healthcare institutions face severe legal, operational, and reputational exposure if a single hyperscaler, KMS/HSM operator, privileged administrator, or compelled disclosure/seizure via foreign subpoena can unilaterally reconstruct sensitive data.

Standard cloud compliance audits only verify physical storage region (*"where data sits"*), leaving reconstruction vulnerability and reassembly chokepoints unmeasured. Because `OP-ITG-015` has 0 assigned ADPA `.docx` files and is currently completing Stage 2 market validation, no fabricated financial loss or breach-probability ROI percentages are asserted here; commercial value is grounded in board-level reconstruction risk reduction, post-quantum crypto-agility readiness, and regulatory defensibility.

## 3. Strategic Options Analysis (PMBOK 8 Initiating & BABOK v3 Solution Evaluation)

| Option | Description | Estimated Effort & Risk | Strategic Fit | Recommendation |
| --- | --- | --- | --- | --- |
| **Option A: Standard Cloud Compliance Review** | Audit EU data-residency settings and single-vendor BYOK/HYOK policies | Moderate effort; fails to address single-provider control-plane or subpoena reconstruction | Weak: indistinguishable from Big Four compliance checklists | Reject |
| **Option B: Tiered 8-Domain Sovereignty Assessment** | **Tier 1 (3–4 wk)** Rapid Scan (€4.5k–€7.5k) or **Tier 2 (6–10 wk)** Full Trust Topology + AONT-RS/Threshold-MPC Blueprint (€9.5k–€15k+) | Calibrated solo capacity (24–80 hrs); $0 working capital; protects Director effective hourly rate | Exceptional: Tier A Priority #5 moat asset | **Select** |
| **Option C: Build Proprietary MPC SaaS First** | Develop custom multi-cloud threshold software prior to client pilots | High R&D cost; violates $0 working-capital and Q3–Q4 speed | Poor: premature productization before paid validation | Reject |

## 4. Commercial Packaging, $0 Working-Capital Model & Compounding Path

* **Calibrated Tiered Packaging ($0 Working Capital):**
  * **Tier 1 — Rapid Trust Topology Scan (3–4 weeks | 24–32 hrs | €4,500–€7,500):** Single crown-jewel artifact class, 8-domain reconstruction scoring, and executive threat-boundary brief.
  * **Tier 2 — Full Cryptographic Sovereignty Blueprint (6–10 weeks | 48–80 hrs | €9,500–€15,000+):** Multi-artifact classification, full 8-domain Bayesian evidence scoring, AONT-RS dispersal + threshold key custody (DKG/MPC) architecture, and board remediation roadmap.
  * **Billing Structure:** 50% at SOW kickoff / 50% upon Board Trust Topology Dossier delivery; $0 hardware, HSM, or cloud working capital.
* **Compounding Value Chain & Explicit Handoffs:**
  * `OP-ITG-015` Assessment $\rightarrow$ Architecture Blueprint $\rightarrow$ Reference Implementation $\rightarrow$ Continuous Trust Monitoring.
  * **Handoff to `OP-ITG-010`:** Delivers dispersal & threshold custody specifications for 12-year WORM/arbitration retention archives.
  * **Handoff to `OP-ITG-014`:** Provides content-addressed Merkle DAG lineage and cryptographic policy-pinning controls for Knowledge/Context Governance.
  * **Handoff to `OP-ITG-017` & `OP-RSK-006`:** Feeds sovereign compute boundary placement (`OP-ITG-017`) and DORA/NIS2 ICT exit & concentration risk registers (`OP-RSK-006`).
* **Moat Protection:** Combines 8-domain Bayesian evidence-seeking with strict separation of data dispersal (`AONT-RS`) and threshold key custody (`DKG`/MPC), backed by an explicit negative threat model that vendor-locked cloud providers cannot credibly offer.

## 5. Risk Register & Compensating Controls

| Risk ID | Risk Description | Likelihood / Impact | Compensating Control |
| --- | --- | --- | --- |
| **R-ITG-01** | Client assumes cryptographic partitioning protects compromised endpoints | Medium / High | Embed standalone Negative Threat Model Disclosure in SOW (explicitly excludes endpoint/credential theft, malicious authorized users & threshold collusion) |
| **R-ITG-02** | Buyer conflates advisory blueprint with formal statutory legal opinion | Medium / High | Include non-legal advisory disclaimer; coordinate jurisdictional boundary assumptions with client General Counsel |
| **R-ITG-03** | High technical depth strains Q3–Q4 solo Director capacity | Medium / Medium | Gate on Tier 1 Rapid Scan entry offer (24–32 hrs) and sequence behind Q1–Q2 Tier A pilots per `Tier_A_Executive_Summary_2027.md` |
| **R-ITG-04** | Greenfield IP requires client-ready 8-domain scoring instrument | Low / Medium | Codify 8-domain rubric (v1.0 baseline in `Ideation-Document.md`) and test during Stage 2 validation interviews |
| **R-ITG-05** | Long public-sector procurement cycles delay Q3–Q4 pilot start | Medium / Medium | Target DORA-regulated financial institutions and critical SaaS/infrastructure operators for Pilot #1 ahead of Defense/Health boards |

## 6. Stage-Gate Progression & Director Adjudication

| Gate Criterion | Current Status | Required Pre-Pilot Action | Decision Owner |
| --- | --- | --- | --- |
| **Stage 1b Ideation & IP Baseline** | Complete (`2026-12-06`) | Maintain alignment with `OP-ITG-030` monograph and 8-domain rubric | Menno Drescher (Director) |
| **Stage 2 Market Validation** | In Progress | Conduct 3–5 CISO/Risk Committee validation calls (prioritizing DORA/critical-infra buyers) | Menno Drescher (Director) |
| **Stage 3 Commercial Sign-Off** | Conditional Draft | Ratify Tier 1 (€4.5k–€7.5k) & Tier 2 (€9.5k–€15k+) pricing after Stage 2 interviews | Menno Drescher (Director) |
| **Stage 4 (G4) Pre-Pilot Gate** | `PENDING_STAGE2_VALIDATION` | Approve Q3–Q4 2027 Tier A Priority #5 pilot slot and SOW threat-model schedule | Menno Drescher (Director) |