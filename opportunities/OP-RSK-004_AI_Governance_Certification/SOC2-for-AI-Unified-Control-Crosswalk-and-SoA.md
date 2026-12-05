---
pmbok_edition: "PMBOK 8"
pmbok_process_group: "Planning & Executing"
opportunity_id: "OP-RSK-004"
artifact_type: "Unified Control Cross-Walk, AIMS Clause 4-10 Mapping & 38-Control Statement of Applicability (SoA) Engine"
date: "2026-12-05"
owner: "Menno Drescher (Director, CBa Consult)"
---

# "SOC 2 for AI" — Unified Control Cross-Walk & ISO/IEC 42001 SoA Matrix (`OP-RSK-004`)

> **Governance & Scope Notice:** Built for CBa Consult's pre-certification readiness delivery under [Delivery-Playbook-and-SOW.md](Delivery-Playbook-and-SOW.md), [AI-Certification-Readiness-Questionnaire.md](AI-Certification-Readiness-Questionnaire.md), and [Rules-of-Engagement.md](../../docs/governance/Rules-of-Engagement.md). CBa Consult delivers conflict-free management-system architecture and control engineering (**\$0 new GRC software required**); formal ISO/IEC 42001 certification is issued exclusively by an independent accredited registrar, and binding statutory legal opinions remain with Client's General Counsel.

---

## 1. Architectural Spine: "Map Once, Evidence Many"

Enterprises approaching **December 2, 2027** rarely fail because they lack high-level principles; they fail because CISOs, CROs, Legal, and HR build disconnected compliance spreadsheets for **ISO/IEC 42001:2023**, **NIST AI RMF 1.0**, the **EU AI Act**, **ISO/IEC 27001**, **GDPR**, and **DORA / NIS2**. `OP-RSK-004` collapses that duplication into a single three-layer architecture:

1. **Structural Skeleton — ISO/IEC 42001:2023 (AIMS):** Provides the certifiable management system (`Clauses 4–10`) and the **38 reference controls** (`Annex A.2–A.10`) audited by accredited Stage 1/2 registrars, inheriting Harmonized Structure (HLS) clauses directly from any existing ISO 27001 ISMS.
2. **Risk & Testing Methodology — NIST AI RMF 1.0 & Playbook:** Supplies the operational lifecycle vocabulary (`GOVERN`, `MAP`, `MEASURE`, `MANAGE`) used in enterprise B2B security questionnaires and technical risk reviews.
3. **Statutory Legal Overlay — EU AI Act (Regulation (EU) 2024/1689 as amended by Regulation (EU) 2026/1744):** Enforces hard European statutory obligations and dates:
   - **In Force (Feb 2, 2025):** **Article 4** (AI Literacy across staff and deployers) and **Article 5** (Prohibited AI Practices — penalties up to **€35M or 7% of global turnover** per Art. 99(3)).
   - **In Force (Aug 2, 2025):** **Articles 51–56** (General-Purpose AI / GPAI model obligations for upstream providers).
   - **In Force (Aug 2, 2026):** **Article 50** (Transparency obligations for chatbots, emotion/biometric notice, and synthetic content labeling).
   - **Hard Target Enforcement (Dec 2, 2027):** **Article 6(2) & Annex III** standalone high-risk AI systems under Regulation (EU) 2026/1744 (*Digital Omnibus on AI*, entered into force July 27, 2026, amending Art. 113; non-compliance fines up to **€15M or 3% of global turnover** per Art. 99(4)).
   - **Regulated Product Enforcement (Aug 2, 2028):** **Article 6(1) & Annex I** high-risk AI safety components embedded in regulated products (medical devices, machinery, radio equipment).

```mermaid
flowchart LR
    R["14-Field Unified AI System Register<br/>(Internal, SaaS & Agentic AI)"] --> C["Single Evidence Repository<br/>(AIMS-BL-vX.Y.Z + WORM Decision Logs)"]
    P["AI Purpose Clause & 12 Negative Exclusions<br/>(APC-1..6 & NEG-AI-01..12)"] --> C
    C --> ISO["ISO/IEC 42001 Stage 1/2<br/>Clauses 4–10 & 38-Control SoA"]
    C --> EU["EU AI Act Conformity<br/>Annex IV / Art. 26 / Art. 27 FRIA"]
    C --> NIST["NIST AI RMF 1.0<br/>GOVERN · MAP · MEASURE · MANAGE"]
    C --> REUSE["Existing ISMS / Privacy / Resilience<br/>ISO 27001 · GDPR · DORA/NIS2 · WOR Art. 27"]
```

---

## 2. Canonical 14-Field Unified AI System Register & Role Escalation Rules

Every system identified during Weeks 1–2 ([AI-Certification-Readiness-Questionnaire.md](AI-Certification-Readiness-Questionnaire.md) Pillar 1) receives one canonical record before any SoA scoping begins.

### 2.1 The 14-Field Register Schema

| # | Field Name | Allowed Values / Format | Regulatory & Audit Purpose |
| :-: | :--- | :--- | :--- |
| **1** | `AI-SYS-ID` | `AI-YYYY-NNN` (immutable key) | Links register entry to SoA, DPIA, FRIA, and WORM log folder. |
| **2** | `System / Agent Name & Version` | Product name + SemVer / model ID | Proves exact model/agent version under audit (`A.4.2`, `A.6.2.7`). |
| **3** | `Business Function & Process` | HR, Credit, Finance, Customer Ops, IT, Legal | Maps business criticality and Annex III domain exposure. |
| **4** | `Architecture Mode` | `Internal Build` · `SaaS-Embedded` · `Autonomous Agent` · `GPAI API` | Aligns `OP-RSK-004` inventory with `OP-ITG-013` agent register. |
| **5** | `EU AI Act Legal Role` | `Provider (Art. 16)` · `Deployer (Art. 26)` · `Importer/Distributor` · `Hybrid` | Determines whether Annex IV/QMS or Art. 26 deployer duties apply. |
| **6** | `Art. 25(1) Substantial Modification Screen` | `Pass (Unmodified)` · `Escalated → Provider Obligations` | Flags rebranding, Annex III repurposing, or material fine-tuning. |
| **7** | `Art. 5 Prohibited Practice Screen` | `Cleared (No Art. 5)` · `BLOCKED — Immediate Decommission` | Enforces zero-tolerance screening against `NEG-AI-01`–`06`. |
| **8** | `EU AI Act Risk Classification` | `Annex III High-Risk` · `Annex I Regulated` · `Art. 50 Transparency` · `Minimal` | Drives mandatory control depth and Dec 2, 2027 remediation priority. |
| **9** | `Annex III Domain (1–8)` | `1. Biometrics` · `2. Critical Infra` · `3. Education` · `4. Employment/HR` · `5. Essential Public/Credit` · `6. Law Enforcement` · `7. Migration` · `8. Justice/Democracy` · `N/A` | Pinpoints statutory classification basis (`Art. 6(2)` & `Art. 6(3)` derogation check). |
| **10** | `Upstream GPAI / Model Lineage` | Base model provider, GPAI systemic-risk flag, vendor DPA/AI addendum ref | Satisfies `A.7.5` provenance and `A.10.3` supplier traceability. |
| **11** | `GDPR Art. 22 / Special PII / WOR Art. 27` | `DPIA Required (Ref)` · `WOR Consent Required` · `Standard GDPR` | Links EU AI Act obligations to GDPR Art. 22 ADMT and Dutch Works Council. |
| **12** | `Named Human Oversight Owner & Mode` | Named role/person + `HITL` (pre-action) or `HOTL` (monitor + kill-switch) | Proves `Art. 14` / `Art. 26(2)` human oversight competence and authority. |
| **13** | `Bound Purpose Clause & Negative Exclusions` | `APC-1..6` ref + excluded uses (`NEG-AI-01..12`) | Ties system scope to [AI-Purpose-Clause-and-Negative-Exclusions-Pack.md](AI-Purpose-Clause-and-Negative-Exclusions-Pack.md). |
| **14** | `WORM Log Path & Retention` | Immutable log URI + retention period (`≥6 months` statutory floor for Deployers) | Verifies `Art. 12`, `Art. 26(6)`, and ISO 42001 `A.6.2.8` log integrity. |

### 2.2 The `Article 25(1)` Provider-Conversion Trap (Mandatory Week 1–2 Check)

Enterprise buyers frequently assume *"we only buy SaaS AI, so we are just a Deployer."* Under **EU AI Act Article 25(1)**, an organization legally converts into a **High-Risk Provider** (inheriting Arts. 8–15, Art. 17 Quality Management System, Annex IV Technical Documentation, Art. 43 Conformity Assessment, CE marking, and Art. 49 EU database registration) if **any** of the following triggers:
1. Putting the client's name or trademark on a high-risk AI system already placed on the market;
2. Modifying the **intended purpose** of a non-high-risk system (or GPAI model/Copilot) so that it becomes an **Annex III High-Risk** system (e.g., configuring a general-purpose LLM into an automated candidate-scoring or credit-decision workflow); or
3. Performing a **substantial modification** (retraining weights, altering decision thresholds outside vendor boundaries, or replacing RAG/guardrail logic in a way that alters compliance risk).

> **Control Rule (`RSK-AI-02`):** Every `Art. 25(1)` positive match must be signed off by Legal/CISO in Week 2 and switches the system's SoA profile from `Deployer` to `Provider`.

---

## 3. ISO/IEC 42001:2023 Clauses 4–10 Management System Cross-Walk

Accredited ISO/IEC 42001 registrars audit **Clauses 4–10** as rigorously as Annex A. Where a client already operates ISO/IEC 27001:2022, CBa Consult extends existing HLS processes rather than creating parallel governance committees.

| ISO/IEC 42001 Clause | Requirement Focus | NIST AI RMF 1.0 | EU AI Act Equivalent | ISO 27001 / GDPR / DORA Reuse | Mandatory Stage 1 Registrar Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **4.1–4.2** Context & Stakeholders | Internal/external AI issues, legal/regulatory duties, AI role (Provider/Deployer/User) | `GOVERN 1.1`, `MAP 1.1` | Arts. 2, 16, 26 (Scope & legal role) | ISO 27001 Cl. 4.1–4.2; GDPR RoPA | AIMS Context Register & Stakeholder/Role Matrix |
| **4.3–4.4** AIMS Scope & System | Boundaries of the AIMS (business units, AI systems, jurisdictions) | `GOVERN 1.2`, `MAP 1.2` | Art. 6 & Annex I/III applicability | ISO 27001 Cl. 4.3 ISMS Scope | Signed **AIMS Scope Statement** cross-linked to Register |
| **5.1–5.3** Leadership, Policy & Roles | Top management commitment, AI Policy, RACI & escalation authority | `GOVERN 1.3`, `GOVERN 2.1–2.3` | Art. 17 QMS governance; Art. 26(2) | ISO 27001 Cl. 5.1–5.3; DORA Art. 5 | Board-approved AI Policy & Purpose Clause; AI RACI |
| **6.1.1–6.1.2** AI Risk Assessment | Criteria & methodology for AI risks (bias, drift, safety, security, privacy) | `MAP 4–5`, `MEASURE 1–2` | Art. 9 (Risk Management System) | ISO 27001 Cl. 6.1.2; DORA ICT Risk | AI Risk Assessment Methodology & scored Risk Register |
| **6.1.3** AI Risk Treatment & **SoA** | Selecting Annex A controls, justifying exclusions, producing the SoA | `MANAGE 1.1–1.4` | Art. 9(5) residual-risk mitigation | ISO 27001 Cl. 6.1.3 SoA pattern | **38-Control Statement of Applicability (SoA)** & Treatment Plan |
| **6.1.4** AI System Impact Assessment | Assessing consequences on individuals, groups, and society | `MAP 1.5`, `MAP 5.1–5.2` | **Art. 27 FRIA** (Deployers) & GDPR Art. 35 DPIA | GDPR DPIA (`Art. 35`); Dutch `WOR Art. 27` | Unified **AIIA + FRIA + DPIA** assessment templates & completed logs |
| **6.2–6.3** Objectives & Change Planning | Measurable AIMS objectives and controlled AIMS changes | `GOVERN 1.4`, `GOVERN 1.7` | Art. 17(1)(b)–(d); Art. 25(1) change check | ISO 27001 Cl. 6.2–6.3 | Quarterly AI Governance KPIs & Change-Control Gate log |
| **7.1–7.5** Resources, Competence & Docs | People, compute/data, **AI literacy**, awareness, documented info control | `GOVERN 2.2`, `GOVERN 3.1` | **Art. 4 AI Literacy**; Art. 14(4) oversight skill | ISO 27001 Cl. 7.1–7.5; `sidpa-template` SemVer | Art. 4 Literacy Curriculum & Completion Log; Document Register |
| **8.1–8.4** Operational Control | Executing AI risk assessments, impact assessments, and lifecycle gates | `MAP`, `MEASURE`, `MANAGE` | Arts. 10–15, 26 operational duties | ISO 27001 Cl. 8.1–8.3; Change/Release SOP | Pre-deployment Go/No-Go Gate records & completed AIIA runs |
| **9.1** Monitoring & Measurement | Evaluating AIMS control performance, model drift, and compliance KPIs | `MEASURE 2.4`, `MANAGE 4.1` | Art. 72 Post-Market Monitoring; Art. 26(5) | ISO 27001 Cl. 9.1; DORA monitoring | AIMS Monitoring Dashboard & Drift/Incident Metrics |
| **9.2** Internal Audit | Independent internal audit of AIMS & Annex A before registrar Stage 1 | `GOVERN 1.5`, `MEASURE 1.3` | Art. 17(1)(i) internal compliance checks | ISO 27001 Cl. 9.2 Internal Audit | **Pre-Registrar Internal Audit Report** & finding log |
| **9.3** Management Review | Top management quarterly/annual review of AIMS adequacy & risks | `GOVERN 1.5`, `GOVERN 4.1` | Art. 17 management accountability | ISO 27001 Cl. 9.3; Board Pack | Signed **Management Review Minutes** & action decisions |
| **10.1–10.2** Improvement & CAPA | Non-conformity root cause, corrective action, continual improvement | `MANAGE 4.2–4.3` | Art. 20 Corrective Actions; Art. 73 | ISO 27001 Cl. 10.1–10.2 | CAPA & Pre-Dec 2027 Remediation Tracker |

---

## 4. Complete 38-Control ISO/IEC 42001:2023 Annex A Statement of Applicability (SoA) & Multi-Framework Matrix

> **Normative Structure Rule:** In ISO/IEC 42001:2023 Annex A, the `.1` subheading in each domain (`A.2.1`–`A.10.1`) states the **Control Objective**; the **38 auditable reference controls** start at `.2` across domains `A.2` through `A.10` (`3 + 2 + 5 + 4 + 9 + 5 + 4 + 3 + 3 = 38`). Never mark an Annex A control "Excluded" without a documented risk-based justification tied to your EU AI Act role (`Provider` vs. `Deployer`).

### 4.1 Domain A.2 — Policies Related to AI (3 Controls)

| ISO 42001 Control | Control Title | NIST AI RMF | EU AI Act Ref | ISO 27001 / GDPR / DORA Reuse | SoA Default (`Provider` / `Deployer`) | Audit Evidence & Questionnaire Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`A.2.2`** | **AI policy** | `GV 1.1`, `GV 1.2` | Art. 17(1)(a), Art. 4 | ISO 27001 `A.5.1` | Applicable (Both) | Signed Corporate AI Policy & Purpose Clause (`APC-1..6`) · **Q 3.1, 3.2** |
| **`A.2.3`** | **Alignment with other organizational policies** | `GV 1.1`, `GV 1.3` | Art. 2(7) (GDPR), Art. 9 | ISO 27001 `A.5.1`, GDPR Policy, DORA ICT Policy | Applicable (Both) | Policy Cross-Reference Table (InfoSec, Privacy, HR, Procurement) · **Q 2.3** |
| **`A.2.4`** | **Review of the AI policy** | `GV 1.5`, `GV 1.7` | Art. 17(1)(m) | ISO 27001 `A.5.1` (annual review) | Applicable (Both) | Versioned Policy Review Log (`≥annual` or on Reg change) · **Q 5.4** |

### 4.2 Domain A.3 — Internal Organization (2 Controls)

| ISO 42001 Control | Control Title | NIST AI RMF | EU AI Act Ref | ISO 27001 / GDPR / DORA Reuse | SoA Default (`Provider` / `Deployer`) | Audit Evidence & Questionnaire Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`A.3.2`** | **AI roles and responsibilities** | `GV 2.1`, `GV 2.3` | Art. 14, Art. 16, Art. 26(2) | ISO 27001 `A.5.2`, `A.5.3` (SoD) | Applicable (Both) | AI Governance RACI + named Human Oversight Owners per system · **Q 1.5, 4.1** |
| **`A.3.3`** | **Reporting of concerns** | `GV 4.2`, `MG 4.2` | Art. 87 (Whistleblower Dir. link) | EU Whistleblowing Dir. channel; ISO 27001 `A.5.24` | Applicable (Both) | Protected AI Concern / Bias / Shadow-AI Escalation Channel & SLA · **Q 3.2, 5.3** |

### 4.3 Domain A.4 — Resources for AI Systems (5 Controls)

| ISO 42001 Control | Control Title | NIST AI RMF | EU AI Act Ref | ISO 27001 / GDPR / DORA Reuse | SoA Default (`Provider` / `Deployer`) | Audit Evidence & Questionnaire Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`A.4.2`** | **Resource documentation** | `GV 1.6`, `MP 1.2` | Annex IV §1–2, Art. 11 | ISO 27001 `A.5.9` Asset Inventory | Applicable (Both) | 14-Field Unified AI System Register linking data/compute/human assets · **Q 1.1** |
| **`A.4.3`** | **Data resources** | `MP 2.3`, `MS 2.7` | Art. 10, Art. 26(4) (input data) | GDPR RoPA; ISO 27001 `A.5.12` | Applicable (Provider); Partial/Input-Data (Deployer) | Dataset Inventory, Classification & Lawful-Basis/Training Rights Log · **Q 3.3, 4.2** |
| **`A.4.4`** | **Tooling resources** | `GV 1.6`, `MS 1.1` | Art. 11, Annex IV §2(b) | ISO 27001 `A.8.9`, `A.8.25` | Applicable (Provider); SaaS/Agent Scope (Deployer) | Approved Model, Framework, Evaluation & Agent-Runtime Catalog (`OP-ITG-013`) · **Q 1.1, 4.2** |
| **`A.4.5`** | **System and computing resources** | `GV 1.6`, `MG 2.1` | Art. 15(1)–(5), Annex IV §2(c) | ISO 27001 `A.8.6`; DORA resilience; `OP-ITG-017` | Applicable (Both — Cloud/On-Prem Hosting) | Compute, Hosting Residency, Sandbox Isolation & Capacity Specs · **Q 4.4, 4.5** |
| **`A.4.6`** | **Human resources** | `GV 2.2`, `GV 3.1` | **Art. 4 (AI Literacy)**, Art. 14(4), Art. 26(2) | ISO 27001 `A.6.3`; HR Training LMS | Applicable (Both) | Role-Based Art. 4 AI Literacy & HITL Oversight Competence Records · **Q 3.5, 4.1** |

### 4.4 Domain A.5 — Assessing Impacts of AI Systems (4 Controls)

| ISO 42001 Control | Control Title | NIST AI RMF | EU AI Act Ref | ISO 27001 / GDPR / DORA Reuse | SoA Default (`Provider` / `Deployer`) | Audit Evidence & Questionnaire Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`A.5.2`** | **AI system impact assessment process** | `MP 1.5`, `MP 5.1` | Art. 9, **Art. 27 (FRIA)** | GDPR Art. 35 DPIA Process | Applicable (Both) | Standard AIIA + FRIA + DPIA Gate Procedure integrated into intake · **Q 2.3, 3.4** |
| **`A.5.3`** | **Documentation of AI system impact assessments** | `MP 5.2`, `GV 1.4` | Art. 27(1)–(5), Annex IV | GDPR DPIA Archive; `sidpa-template` | Applicable (Both) | Signed Impact Assessment Reports versioned per high-risk system · **Q 2.3, 5.1** |
| **`A.5.4`** | **Assessing AI system impact on individuals and groups** | `MP 5.1`, `MS 2.11` | Art. 10(2)(f) bias, Art. 27(1)(d), Annex III | GDPR Art. 22 ADMT; Dutch `WOR Art. 27` | Applicable (Both) | Individual/Group Fairness, Fundamental Rights & HR §8.2 Impact Sign-off · **Q 3.4, 4.3** |
| **`A.5.5`** | **Assessing societal impacts of AI systems** | `MP 5.1`, `MP 5.2` | Recitals, Annex III systemic/critical infra | ESG / CSRD (`OP-SUS-001`) double materiality | Applicable (Both — Scaled by Risk Tier) | Environmental/Compute, Democracy & Societal-Harm Screening Memo · **Q 1.3, 2.3** |

### 4.5 Domain A.6 — AI System Life Cycle (9 Controls)

| ISO 42001 Control | Control Title | NIST AI RMF | EU AI Act Ref | ISO 27001 / GDPR / DORA Reuse | SoA Default (`Provider` / `Deployer`) | Audit Evidence & Questionnaire Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`A.6.1.2`** | **Objectives for responsible development of AI systems** | `GV 1.2`, `MP 1.1` | Arts. 8–15, Annex IV §1 | ISO 27001 `A.8.25` Secure SDLC | Applicable (Provider); *Exclude w/ Supplier Check* (Pure Deployer) | Responsible AI Design Charter & Acceptance Thresholds · **Q 4.3** |
| **`A.6.1.3`** | **Processes for responsible design and development** | `MP 2.1`, `MG 1.1` | Art. 17 QMS, Art. 11 | ISO 27001 `A.8.25`, `A.8.27` | Applicable (Provider); *RAG/Prompt Scope* (Deployer) | AI SDLC / Prompt & Agent Engineering Gate Checklist · **Q 4.2, 4.4** |
| **`A.6.2.2`** | **AI system requirements and specification** | `MP 1.1`, `MP 2.2` | Art. 15, Annex IV §2(a) | ISO 27001 `A.8.26` | Applicable (Provider); *Config/Procurement Spec* (Deployer) | Functional, Accuracy, Robustness & Safety Spec Sheet · **Q 4.3, 5.1** |
| **`A.6.2.3`** | **Documentation of AI system design and development** | `MP 2.3`, `MS 1.2` | Art. 11, **Annex IV §2–3** | `sidpa-template` Architecture Docs / ADRs | Applicable (Provider); *Vendor Docs + Config Log* (Deployer) | Model Architecture, RAG Pipeline & Guardrail Design Pack · **Q 4.2, 5.1** |
| **`A.6.2.4`** | **AI system verification and validation** | `MS 2.1–2.10` | Art. 9(6)–(8), Art. 15, Art. 43 | ISO 27001 `A.8.29`; DORA TLPT/Red-Team | Applicable (Both — Pre-Deployment Acceptance Test) | Bias, Accuracy, Robustness & AI Security Red-Team Test Reports · **Q 4.3, 4.4** |
| **`A.6.2.5`** | **AI system deployment** | `MG 1.3`, `MG 2.2` | Art. 14, Art. 26(1)–(2), Art. 48–49 | ISO 27001 `A.8.32` Change Mgmt | Applicable (Both) | Production Release Sign-off, EU DB Registration (if Provider) & HITL Live Check · **Q 4.1, 5.1** |
| **`A.6.2.6`** | **AI system operation and monitoring** | `MS 2.4`, `MG 4.1` | **Art. 72** Post-Market Monitoring, Art. 26(5) | ISO 27001 `A.8.16`; DORA Ops Monitoring | Applicable (Both — Mandatory) | Production Drift, Hallucination, Latency & Alert Runbooks · **Q 5.2** |
| **`A.6.2.7`** | **AI system technical documentation** | `MP 2.3`, `GV 1.4` | **Art. 11 & Annex IV**; Art. 13 Instructions | ISO 27001 Doc Control | Applicable (Provider); *Art. 13 Vendor Pack + Config* (Deployer) | Maintained Annex IV Technical File / Deployer Configuration Binder · **Q 5.1** |
| **`A.6.2.8`** | **AI system recording of event logs** | `MS 2.4`, `MG 4.1` | **Art. 12 (Logging)**, **Art. 26(6) (`≥6 mos`)** | ISO 27001 `A.8.15` WORM Logging | Applicable (Both — Mandatory) | Immutable WORM Decision, Prompt/Model Version & Override Event Logs · **Q 4.2, 4.5** |

### 4.6 Domain A.7 — Data for AI Systems (5 Controls)

| ISO 42001 Control | Control Title | NIST AI RMF | EU AI Act Ref | ISO 27001 / GDPR / DORA Reuse | SoA Default (`Provider` / `Deployer`) | Audit Evidence & Questionnaire Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`A.7.2`** | **Data for development and enhancement of AI systems** | `MP 2.3`, `MS 2.7` | **Art. 10(2)** | GDPR Art. 5 & 6 Lawful Basis | Applicable (Provider / Fine-Tuner); *RAG/Prompt Scope* (Deployer) | Training/RAG Data Governance Policy & Zero-Unauthorized-Training Rule · **Q 3.2, 3.3** |
| **`A.7.3`** | **Acquisition of data** | `MP 2.3`, `GV 6.1` | Art. 10(2)(a)–(b), Art. 53 Copyright | GDPR Art. 13–14; IP/Copyright Clearance | Applicable (Both — Input/RAG/Training) | Data Licensing, Consent, Copyright & Scraped-Data Clearance Log · **Q 3.3** |
| **`A.7.4`** | **Quality of data for AI systems** | `MS 2.7`, `MS 2.11` | **Art. 10(3)–(4)**, **Art. 26(4) (input data relevance)** | `OP-ITG-014` Info Quality Index | Applicable (Both — Mandatory per Art. 26(4)) | Data Completeness, Currency, Representativeness & Bias-Check Metrics · **Q 4.2, 4.3** |
| **`A.7.5`** | **Data provenance** | `MP 2.3`, `MS 2.7` | Art. 10(2)(b), Annex IV §2(d) | `sidpa-template` Lineage; `OP-RSK-005` | Applicable (Both) | End-to-End Source Lineage (`design_time` vs. `execution` tagging) · **Q 4.2** |
| **`A.7.6`** | **Data preparation** | `MS 2.7`, `MP 4.1` | Art. 10(2)(c) labeling/cleaning | ISO 27001 `A.8.11` Data Masking | Applicable (Provider); *PII Masking/Chunking* (Deployer) | Preprocessing, PII Redaction & Labeling Protocol Record · **Q 3.2, 4.2** |

### 4.7 Domain A.8 — Information for Interested Parties (4 Controls)

| ISO 42001 Control | Control Title | NIST AI RMF | EU AI Act Ref | ISO 27001 / GDPR / DORA Reuse | SoA Default (`Provider` / `Deployer`) | Audit Evidence & Questionnaire Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`A.8.2`** | **System documentation and information for users** | `MP 1.2`, `GV 4.1` | **Art. 13** Instructions for Use; **Art. 50** | GDPR Art. 12–14 Transparency | Applicable (Both) | User Disclosures, Art. 50 Watermarking/Chat Notices & System Cards · **Q 1.4, 3.4** |
| **`A.8.3`** | **External reporting** | `GV 4.3`, `MG 4.2` | **Art. 73** Authority Notification; Art. 26(5) | DORA/NIS2 Authority Portals (`OP-RSK-007`) | Applicable (Both) | External Regulator & Market-Surveillance Reporting SOP · **Q 5.3** |
| **`A.8.4`** | **Communication of incidents** | `MG 4.2`, `MG 4.3` | **Art. 73**, Art. 26(5) (inform provider/users) | GDPR Art. 33–34 (`72h`); ISO 27001 `A.5.24–26` | Applicable (Both) | Harmonized AI Incident Playbook (`Art. 73` / `GDPR` / `DORA` clocks) · **Q 5.3** |
| **`A.8.5`** | **Information for interested parties** | `GV 5.1`, `GV 5.2` | **Art. 26(7)** Worker Notice; Art. 86 Right to Explanation | Dutch `WOR Art. 27`; CSRD/ESG Disclosures | Applicable (Both) | Worker/Candidate Notices, Affected-Person Explanation & OR Dossiers · **Q 1.4, 3.4** |

### 4.8 Domain A.9 — Use of AI Systems (3 Controls)

| ISO 42001 Control | Control Title | NIST AI RMF | EU AI Act Ref | ISO 27001 / GDPR / DORA Reuse | SoA Default (`Provider` / `Deployer`) | Audit Evidence & Questionnaire Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`A.9.2`** | **Processes for responsible use of AI systems** | `MG 2.2`, `MG 2.4` | **Art. 26(1)–(2)**, **Art. 14** | ISO 27001 `A.5.10` Acceptable Use | Applicable (Both — Mandatory) | Operational Use SOPs, HITL Override Workflows & Kill-Switch Runbooks · **Q 3.2, 4.1** |
| **`A.9.3`** | **Objectives for responsible use of AI systems** | `GV 1.2`, `MP 1.1` | Art. 14(2), Art. 26 | `APC-1..2` Purpose Clause Objectives | Applicable (Both) | Defined Operational Objectives, Safety Bounds & Prohibited-Use Checks · **Q 3.1, 3.2** |
| **`A.9.4`** | **Intended use of the AI system** | `MP 1.1`, `MG 2.3` | **Art. 26(1)** (follow Art. 13 instructions), **Art. 25(1)** | SaaS Acceptable-Use Guardrails | Applicable (Both — Mandatory) | Intended-Use Boundary Lock & Anti-Repurposing Change Gate · **Q 1.5, 3.1** |

### 4.9 Domain A.10 — Third-Party and Customer Relationships (3 Controls)

| ISO 42001 Control | Control Title | NIST AI RMF | EU AI Act Ref | ISO 27001 / GDPR / DORA Reuse | SoA Default (`Provider` / `Deployer`) | Audit Evidence & Questionnaire Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`A.10.2`** | **Allocation of responsibilities** | `GV 6.1`, `GV 6.2` | **Art. 25**, Art. 26, Art. 28 | GDPR Art. 26/28; DORA Art. 30 | Applicable (Both — Mandatory) | Shared Responsibility Matrix & Signed `Clause VPA-AI` Vendor Addenda · **Q 1.5, 3.3** |
| **`A.10.3`** | **Suppliers** | `GV 6.1`, `MG 3.1` | Art. 25(4) value-chain cooperation | ISO 27001 `A.5.19–22`; DORA RoI (`OP-RSK-006`) | Applicable (Both — Mandatory) | Vendor AI Risk Assessments, Zero-Training Assurances & Sub-Processor Logs · **Q 3.3** |
| **`A.10.4`** | **Customers** | `GV 5.1`, `MP 1.2` | Art. 13, Art. 50, Art. 86 | Customer MSA/DPA AI Transparency Terms | Applicable (Provider / B2B AI Vendor); *Internal Customer/End-User Scope* (Deployer) | Customer AI Transparency Pack, Intended-Use Terms & Feedback Loop · **Q 1.4, 3.3** |

### 4.10 SoA Exclusion & Tailoring Rules for Auditors
1. **Strict Justification Standard:** Under ISO/IEC 42001 Clause `6.1.3(d)`, any excluded control (`Applicable = No`) requires an auditable rationale in the SoA. Pure **Deployers** of commercial SaaS AI who perform zero model training or weight modification may justify partial exclusion of `A.6.1.2` and `A.7.2` *only if* (a) `Art. 25(1)` screening confirms zero substantial modification, and (b) supplier equivalents are enforced via `A.10.2` and `A.10.3`.
2. **Never-Exclude Baseline:** Domains `A.2`, `A.3`, `A.4.2`, `A.4.6`, `A.5`, `A.6.2.5–A.6.2.8`, `A.8`, `A.9`, and `A.10.2–A.10.3` are **never** excluded for any enterprise using AI in production.

---

## 5. Audit-Ready Evidence Binder & `sidpa-template` Traceability Architecture

To ensure an accredited registrar (Stage 1 & Stage 2) or EU national market-surveillance inspector can verify every claim in minutes, `OP-RSK-004` structures the client's existing SharePoint / Confluence / Git repository into **9 immutable folders** (`\$0` new GRC software) using `sidpa-template` SemVer baselines (`AIMS-BL-v1.0.0`):

| Folder | Contents Mapped | Primary Frameworks Satisfied |
| :--- | :--- | :--- |
| **`01-AIMS-Scope-Policy-SoA/`** | Signed AIMS Scope, Corporate AI Policy & Purpose Clause (`APC-1..6`), 12 Negative Exclusions, 38-Control SoA | ISO 42001 Cl. 4.3, 5.2, 6.1.3 · `A.2.2–A.2.4` · `GV 1.1` |
| **`02-AI-System-Register-and-Risk-Map/`** | 14-Field Unified AI Register, Art. 5 negative screenings, Annex III & Art. 50 classifications, Art. 25(1) checks | EU AI Act Arts. 5, 6, 25, 50 · ISO 42001 `A.4.2` · `MP 1–2` |
| **`03-Risk-Impact-FRIA-DPIA/`** | AI Risk Methodology, Risk Register, AIIA, EU AI Act Art. 27 FRIA, GDPR Art. 35 DPIA, Dutch `WOR Art. 27` dossiers | ISO 42001 Cl. 6.1.2, 6.1.4 · `A.5.2–A.5.5` · `MP 5` |
| **`04-Literacy-Roles-and-Oversight/`** | AI RACI, Named HITL/HOTL Owners, Art. 4 AI Literacy curriculum & completion logs, Concern Reporting SOP | EU AI Act Art. 4, 14, 26(2) · ISO 42001 Cl. 5.3, 7.2 · `A.3.2–3.3`, `A.4.6` |
| **`05-Vendor-Supply-Chain-VPA-AI/`** | Signed `Clause VPA-AI` addenda, vendor Art. 13 Instructions for Use, GPAI lineage, DPA/sub-processor register | EU AI Act Arts. 25–26 · ISO 42001 `A.10.2–10.4` · DORA RoI |
| **`06-Annex-IV-Technical-and-Data/`** | System architecture, RAG lineage, data quality/provenance logs (`design_time` vs. `execution`), bias & red-team reports | EU AI Act Arts. 10–11, 15, Annex IV · `A.6.1.2–6.2.4`, `A.7.2–7.6` |
| **`07-WORM-Logs-and-Monitoring/`** | WORM decision/override logs (`≥6 months` retention), drift dashboards, kill-switch drills | EU AI Act Arts. 12, 26(5)–(6), 72 · `A.6.2.6`, `A.6.2.8` |
| **`08-Incident-and-Art73-Runbooks/`** | Harmonized Incident Playbook (`Art. 73` / `GDPR 72h` / `NIS2 24h` / `DORA 4h`), tabletop evidence | EU AI Act Art. 73 · ISO 42001 `A.8.3–8.4` · `MG 4.2` |
| **`09-Internal-Audit-and-Mgmt-Review/`** | Pre-Registrar Internal Audit Report (Cl. 9.2), CAPA Register (Cl. 10.2), Management Review Minutes (Cl. 9.3), `AIMS-BL-v1.0.0` freeze tag | ISO 42001 Cl. 9.2, 9.3, 10.2 · Stage 1 Registrar Entry Gate |
