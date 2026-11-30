# IP readiness audit — `OP-ITG-014` (honest baseline)

**Date:** 2026-11-26  
**Rule:** No fabricated repo maturity scores or client metrics.

---

## 1. Terminology (client-safe)

| Acronym | Expansion | Use in engagements |
| --- | --- | --- |
| **ADPA** | Advanced Data Processing Automation (`mdresch/adpa` PoC) | Document/knowledge pipeline patterns, template extraction, classification metaphors |
| **ECS** | **Evidence Chain & Context Scoring** | Provenance, citation trust, human vs. AI-generated evidence (align with `OP-RSK-005` narrative) |
| **SoT** | System / Source of Truth | Per domain library or system designation |
| **Split-Clock** | GDPR erasure clock vs. WORM audit clock | Lifecycle pillar; legal review on client side |

---

## 2. Asset inventory

| Asset | Location | Reuse for `OP-ITG-014` | Gap |
| --- | --- | --- | --- |
| Questionnaire (25 controls) | [Knowledge-Context-Governance-Questionnaire.md](Knowledge-Context-Governance-Questionnaire.md) | Day-1 diagnostic | Add client workshop evidence checklist |
| Source register schema | [Context-Source-Inventory-Register.md](Context-Source-Inventory-Register.md) | Parallel to ITG-013 agent register | Populate per client |
| ADPA cluster (10 DOCX) | Assigned paths — [Source-Documents.md](Source-Documents.md) | Charter/plan templates for taxonomy & MDM sections | Not in git; Director machine |
| One-pager | [One_Pager_OP-ITG-014_Knowledge_Context_Governance.md](One_Pager_OP-ITG-014_Knowledge_Context_Governance.md) | GTM attach | Optional `.docx` export |
| Delivery playbook | [Delivery-Playbook-and-SOW.md](Delivery-Playbook-and-SOW.md) | SOW shell | Legal review per client |
| `mdresch/adpa` | GitHub PoC | Reference for ontology automation story | **Not** production multi-tenant platform |
| ADPA & ECS Methodology Brief | [CBa_Consult_ADPA_and_ECS_Methodology_Brief.md](CBa_Consult_ADPA_and_ECS_Methodology_Brief.md) ([.pdf](CBa_Consult_ADPA_and_ECS_Methodology_Brief.pdf)) | Partner/executive overview of 6-layer stack | Not published on public website |

---

## 3. What Pilot #1 is (and is not)

| In scope | Out of scope |
| --- | --- |
| Sampled site/library audit, permission & label review | Full tenant file migration |
| Taxonomy/ontology **blueprint** | Building custom graph database |
| RAG golden-set **design** + baseline run (client runs queries) | Hosting production vector index |
| 30/60/90 remediation backlog | MSP execution of every remediation item |

---

## 4. Build backlog (internal ≤15 hrs target — `HYP-2027-019`)

| # | Task | Est. hrs | Status |
| --- | --- | --- | --- |
| 1 | Tier-2 market research + IP audit | 4 | Done (2026-11-26) |
| 2 | GTM pack (tracker, LinkedIn, readout, workshop) | 4 | Done (2026-11-26) |
| 3 | Tier cut sheet + combined wedge | 2 | Done (2026-11-26) |
| 4 | Pilot charter §2 planning names | 1 | Done (2026-11-26) |
| 5 | Optional: context portal / shared intake with ITG-013 | 4+ | Deferred |

Log cumulative hours in CRM when starting client work; update hypothesis register when ≥15 hrs or Pilot #1 completes.

---

## 5. ECS Architectural Evolution Roadmap (`ADPA → ECS → SIDPA → Intelligence Capital`)

Based on the November 2026 ECS architectural review (evaluating the [CBa Consult × AxMirror Partner Brief](Draft_Internal_CBa_AxMirror_Partnership_and_CoSell_Brief.md)), document-level RAG governance (`Govern → Validate → Publish → Monitor → Retire`) achieves **`10/10` Governance & Auditability**, while moving ECS from a **methodology** into an **enterprise intelligence architecture** requires closing five next-frontier layers:

> **Maturity Progression:** `Document Governance (AxMirror Gate)` → `Knowledge Governance (Entities & Graphs)` → `Intelligence Governance (ECS & SIDPA)` → `Agent Governance (Decision Assurance)`

### 5.1 Current Baseline vs. Target Capability Scorecard *(Reference Review: `8.4 / 10`)*

| Architecture Dimension | Baseline Score | Current State | Target Next-Frontier Evolution |
| :--- | :---: | :--- | :--- |
| **Governance & Auditability** | `10 / 10` | Teams SME approvals, grounding simulations, ISO/EU AI Act/DORA alignment | Automated closed-loop audit evidence export |
| **Compliance Readiness & Lifecycle** | `9 / 10` | Publish/retire index control & Split-Clock rules | Policy-to-regulation automated mapping |
| **Ontology Foundation** | `8 / 10` | Canonical entity blueprint in `OP-ITG-014` | Live Knowledge & Evidence Graph linkage |
| **Intelligence Layer** | `7 / 10` | Manual SME conflict resolution & chunk scoring | Ranked authority/recency/jurisdiction conflict recommendations |
| **Context Capital, Agent Assurance & Graph** | `6 / 10` | Activity & lifecycle telemetry only | Context Capital ROI KPIs + Decision-level Agent Assurance |

### 5.2 Five Next-Frontier ECS Architecture Layers

1. **Layer 1 — Knowledge State & Evidence Graph Modeling (`Graph Upgrade`):**  
   Move from `SharePoint → Gate → Search → Copilot` to **`Documents → Entities → Knowledge Graph → Evidence Graph → Reasoning Layer → Search / Copilot`** — governing entities, concepts, relationships, claims, evidence, and decisions so agents synthesize authoritative cross-corpus answers (e.g., across conflicting SOPs, contracts, and legal policies).
2. **Layer 2 — Structured Contradiction Resolution Engine (`Intelligence Layer`):**  
   Upgrade conflict handling from `Conflict Detected → Manual SME` to **`Conflict Detected → Authority Hierarchy Analysis → Recency Analysis → Jurisdiction Analysis → Confidence Scoring → Recommended Resolution → SME Approval`**.
3. **Layer 3 — Context Capital & Intelligence Accounting (`SIDPA` / `OP-FIN-011` Bridge):**  
   Extend operational metrics beyond lifecycle status to decision utility and economic value via five executive metrics: **Context Quality Score** *(e.g. `/100`)*, **Contradiction Rate %**, **Evidence Freshness %**, **Agent Trust Score**, and **Context Capital Value (`€`)**.
4. **Layer 4 — Semantic & Baseline Drift Intelligence (`ADPA` Extension):**  
   Expand drift monitoring beyond *Index Drift* (vector index differs from SharePoint file) to **Meaning Drift vs. Baseline** — detecting *policy drift*, *procedure drift*, *regulatory drift*, *competency drift*, and *operating-model drift*.
5. **Layer 5 — End-to-End Agent Decision Assurance (`OP-ITG-013` / `OP-RSK-005`):**  
   Governing not only content, but decisions executed from content:  
   **`Document Assurance + Grounding & Semantic Assurance + Decision Assurance = Agent Assurance`** — measuring source quality used, policy compliance, authority hierarchy adherence, explanation completeness, and hallucination risk.