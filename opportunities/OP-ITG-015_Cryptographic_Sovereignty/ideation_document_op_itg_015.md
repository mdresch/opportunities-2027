---
pmbok_edition: "PMBOK 8"
pmbok_process_group: "Initiating"
pmbok_process: "Opportunity Framing & Competitive/IP Research (Stage 1b -> Stage 2)"
lifecycle_stage: "Stage 1b Complete / Entering Stage 2 Market Validation"
opportunity_id: "OP-ITG-015"
execution_track: "Tier A - Flagship (Pillar 17 Priority #5)"
linked_hypotheses: "Stage 2 Validation Active (Target: 3–5 Regulated CISO/Risk Lead Interviews)"
primary_source: "Tier_A_Executive_Summary_2027.md, inventory-of-ideas.md & OP-ITG-030 (0 ADPA .docx assigned)"
date: "2026-12-06"
owner: "Menno Drescher (Director, CBa Consult)"
---

# Ideation Document — OP-ITG-015: Cryptographic Sovereignty & Trust Architecture Assessment

> **Governance & SSOT:** Governed under [Tailored-Hybrid-SIDPA-Governance.md](../../docs/governance/Tailored-Hybrid-SIDPA-Governance.md) (PMBOK 8 Initiating, Stage 1b $\rightarrow$ Stage 2). Tier A Priority #5 positioning is anchored in [Tier_A_Executive_Summary_2027.md](../../Tier_A_Executive_Summary_2027.md) and [inventory-of-ideas.md](../../inventory-of-ideas.md); sibling files are [Business-Case.md](./Business-Case.md), [Ideation-Spark.md](./Ideation-Spark.md), and [Source-Documents.md](./Source-Documents.md).

## 1. Problem Context & 2027 Market Trigger

Regulated European enterprises, financial institutions under DORA, critical infrastructure operators under NIS2, healthcare institutions, and defense suppliers face an acute architectural blind spot heading into 2027: cloud compliance programs still ask *"Where is my data stored?"* rather than **"Can anyone, anywhere, reconstruct my data?"**

With frontier AI advances and U.S./EU government advisories compressing post-quantum cryptography (PQC) migration timelines into 2027–2030, alongside ongoing CLOUD Act extraterritorial subpoena exposure, storing encrypted data in an EU region with a single hyperscaler or single KMS/HSM operator fails true reconstruction resistance. CIOs, CISOs, and Risk Committees need an independent, mathematically grounded assessment that tests whether any single cloud provider, jurisdiction, legal authority, identity domain, or privileged insider can unilaterally reconstruct crown-jewel artifacts—and where reassembly chokepoints undermine sovereign controls.

## 2. Solution Architecture & Delivery Workflow

Backed by CBa Consult's **Risk Management** signature toolkit, `OP-ITG-015` is structured into two modular engagement tiers with $0 working capital:

* **Tier 1 — Rapid Trust Topology Scan (3–4 Weeks | 24–32 hrs | €4,500–€7,500):** Evaluates one critical artifact class across the 8 sovereignty domains, identifies single-point reconstruction & reassembly chokepoints, and delivers a Board Executive Brief.
* **Tier 2 — Full Cryptographic Sovereignty Blueprint (6–10 Weeks | 48–80 hrs | €9,500–€15,000+):**
  1. **Crown-Jewel Asset & Adversary Scope (Weeks 1–2):** Classify high-sensitivity artifacts (IP, defense/health records, financial/arbitration WORM archives) and bind explicit threat-model boundaries.
  2. **8-Domain Bayesian Trust Topology Scoring (Weeks 3–5):** Execute active evidence-seeking across all eight sovereignty domains to locate single points of reconstruction control.
  3. **Dispersal & Threshold Key Architecture Design (Weeks 6–8):** Separate **data dispersal** (All-Or-Nothing Transform + Reed-Solomon $k$-of-$n$ erasure coding so no node holds recoverable ciphertext) from **threshold key custody** (Dealerless Distributed Key Generation + PQC-ready threshold KEM/MPC so no single KMS/HSM or legal order can authorize decapsulation), paired with attested client-side assembly and georedundancy policy gates.
  4. **Board Readout & Reference Blueprint (Weeks 9–10):** Deliver scored Trust Topology dossier, remediation roadmap, and downstream integration hooks for `OP-ITG-010`, `OP-ITG-014`, `OP-ITG-017`, and `OP-RSK-006`.

## 3. 8-Domain Trust Topology Scoring Rubric (v1.0 Baseline)

Each target artifact class is scored from **1 (Single-Point Reconstruction Exposure)** to **5 (Verified Multi-Party Reconstruction Resistance)** using documentary and architectural evidence:

| # | Sovereignty Domain | Primary Reconstruction Chokepoint Tested | Score 1 (Exposed) vs. Score 5 (Sovereign Baseline) |
| --- | --- | --- | --- |
| **1** | **Jurisdiction** | Extraterritorial compulsion (e.g., CLOUD Act / FISA) or single-court seizure | **1:** Single legal regime compels full payload + key<br>**5:** Quorum ($k$-of-$n$) spans mutually independent legal jurisdictions |
| **2** | **Ownership** | Ultimate corporate parent control across storage & key providers | **1:** Single corporate parent or affiliated group controls storage & KMS<br>**5:** Distinct, non-affiliated legal entities hold shards and key shares |
| **3** | **Infrastructure** | Physical/cloud substrate & geo-redundancy separation | **1:** Single cloud/DC provider or sub-200 km regional clustering<br>**5:** Heterogeneous providers & compliant physical separation ($n-k$ fault tolerance) |
| **4** | **Identity** | Root IAM, IdP, and break-glass administrative privilege | **1:** Single IdP/tenant admin can assume roles across storage & KMS<br>**5:** Split cryptographic authorization; no single human or service principal holds quorum |
| **5** | **Cryptography** | Ciphertext dispersal, key custody, and PQC agility | **1:** Monolithic ciphertext + single HSM/BYOK key; non-PQC primitives<br>**5:** `AONT-RS` dispersal + dealerless threshold key custody (`DKG`/MPC) + PQC-hybrid |
| **6** | **Operations** | Control-plane APIs, firmware updates, and incident response | **1:** Single MSP/vendor ops team manages both storage & key infrastructure<br>**5:** Independent operational planes with multi-party signed control/update gates |
| **7** | **Network** | Transit paths, DNS/BGP routing, and reassembly chokepoints | **1:** Centralized proxy/gateway sees all shards or plaintext in transit<br>**5:** End-to-end encrypted multi-path shard retrieval directly to attested client |
| **8** | **Financial** | Billing, contract suspension, and vendor lock-in leverage | **1:** Single master billing account can freeze/revoke all replicas simultaneously<br>**5:** Independent commercial contracts & exit guarantees preventing unilateral lockout |

## 4. Market Comparables & CBa Consult Differentiation

| Comparable / Alternative | Typical Positioning | Structural Limitation | CBa Consult Differentiation |
| --- | --- | --- | --- |
| Hyperscaler "Sovereign Cloud" Controls | Regional hosting + customer-managed keys (BYOK/HYOK) | Still vulnerable to single-vendor control-plane, corporate parent jurisdiction, or root-IAM correlation | Evaluates full 8-domain reconstruction paths across ownership, jurisdiction, and threshold quorums |
| Big Four Cyber / DORA Advisory | Policy gap checklists & compliance workshops | Focuses on paper compliance (*"where data sits"*), lacks cryptographic reconstruction topology scoring | Conflict-free mathematical reconstruction scoring + actionable `AONT-RS` / threshold-MPC blueprint |
| HSM / KMS Hardware Vendors | Key vault appliances or cloud HSMs | Single-vendor hardware/firmware trust anchor; does not partition shards across legal jurisdictions | Vendor-neutral multi-jurisdiction dispersal + threshold custody with attested client assembly |
| Open-Source MPC / Dispersal Libraries | Raw cryptographic primitives | Unusable by CIO/CISO boards without governance, threat-model clarity, and evidence scoring | Executive-ready Trust Topology model bridging board risk governance and crypto engineering |

## 5. Internal IP & Source Provenance Crosswalk

| Source / Asset | Status in Workspace | Relevance to OP-ITG-015 | Required Adaptation for 2027 Pilot |
| --- | --- | --- | --- |
| [Tier_A_Executive_Summary_2027.md](../../Tier_A_Executive_Summary_2027.md) | Active Executive SSOT | Designates OP-ITG-015 as Tier A Priority #5 (Pillar 17, Strategic Asset #5: Sovereign Information) | Align Q3–Q4 2027 pilot rollout with Pillar 17 flagship sequence |
| [inventory-of-ideas.md](../../inventory-of-ideas.md) | Active SSOT | Documents 8-domain model, Shamir/MPC stack, and capital band | Maintain synchronized Tier 1 (€4.5k–€7.5k) & Tier 2 (€9.5k–€15k+) pricing |
| [Ideation-Spark.md](./Ideation-Spark.md) | Active Sibling | Defines explicit threat model and cross-links to `OP-ITG-010`, `OP-ITG-014`, `OP-ITG-017` & `OP-RSK-006` | Package standalone Threat-Model Boundary Disclosure for client SOWs |
| [Source-Documents.md](./Source-Documents.md) | Active (0 ADPA `.docx`) | Confirms greenfield Sovereign Information IP with no legacy `.docx` dependency | Finalize client-facing Trust Topology Assessment template pack |
| [Thought Leadership Monograph (`OP-ITG-030`)](../../docs/research/Thought-Leadership-Sovereign-Cloud-Cryptographic-Dispersal-and-Geo-Redundancy-2027.md) & [5-Page Executive Brief](../../docs/reports/Thought_Leadership_Sovereign_Cloud_and_Geo_Redundancy_2027.html) | Published (`2026-12-01`) | Establishes executive authority on Sovereign Cloud vs. `AONT-RS`/Shamir dispersal, 5 limits (Reassembly Chokepoint), and the Netherlands ~300 km vs. ≥200–483 km geo-redundancy paradox | Use as CISO/CIO pre-read & Stage 2 validation door-opener |

## 6. Explicit Negative Scope Boundaries & Stage 2 Entry

* **Explicit Threat-Model Boundaries (Does NOT Protect Against):**
  1. Endpoint or client-device compromise where reassembly occurs.
  2. Credential or session theft of an authorized user.
  3. Malicious actions or exfiltration by a legitimate authorized user.
  4. Collusion among custodians/jurisdictions exceeding the configured cryptographic threshold ($t$ or $k$).
* **Service Scope Exclusion:** Assessment and architecture blueprint only in Stage 1; does not include writing production cryptography libraries, operating managed HSM hardware, or providing formal statutory legal opinions.
* **Stage Gate Status:** Stage 1b framing complete (`2026-12-06`). Entering **Stage 2 Market Validation** (3–5 CISO/Risk Committee interviews) prior to final Stage 3 commercial ratification and Stage 4 (G4) pilot promotion.