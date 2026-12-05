---
pmbok_edition: "PMBOK 8"
pmbok_process_group: "Planning & Executing"
opportunity_id: "OP-RSK-004"
artifact_type: "Codified AI Purpose Clause, 12 Negative Exclusions, HR §8.2 & Vendor AI Addendum Pack"
primary_source: "AI Purpose Clause.docx / HR Transformation Toolkit version 2027.docx §8.2"
date: "2026-12-05"
owner: "Menno Drescher (Director, CBa Consult)"
---

# AI Purpose Clause, Negative Exclusions & HR/Vendor Guardrails Pack (`OP-RSK-004`)

> [!IMPORTANT]
> **Non-Legal-Counsel Scope Boundary:** CBa Consult delivers operational AI governance policy baselines, technical-control bindings, and pre-certification readiness checklists grounded in `AI Purpose Clause.docx` and `HR Transformation Toolkit 2027 §8.2`. CBa Consult does **not** render formal legal counsel or binding statutory opinions. Client's **General Counsel / external legal counsel** and (where applicable) **Works Council (*Ondernemingsraad*)** must review and sign off on final corporate policy adoption.

---

## 1. Master Corporate AI Purpose Clause (`APC-1` through `APC-6`)

Tailored in **Weeks 6–7** of [Delivery-Playbook-and-SOW.md](Delivery-Playbook-and-SOW.md) and cross-walked directly to [SOC2-for-AI-Unified-Control-Crosswalk-and-SoA.md](SOC2-for-AI-Unified-Control-Crosswalk-and-SoA.md), these six binding clauses bridge executive intent directly to verifiable technical controls.

### `APC-1` — Mission Alignment & Bounded Optimization Purpose
> *"Artificial Intelligence, machine learning, and autonomous agent systems operated by or on behalf of [Client Legal Entity] shall be authorized strictly for bounded, documented business purposes recorded in the Unified AI System Register (`AI-SYS-ID`). No AI system may optimize for speed, cost reduction, or engagement metrics in a manner that overrides statutory law, individual fundamental rights, safety, or fiduciary data integrity."*

- **Governance Mapping:** ISO/IEC 42001 `A.2.2`, `A.9.3`, `A.9.4` · NIST `GOVERN 1.1–1.2`, `MAP 1.1` · EU AI Act `Art. 14(2)`, `Art. 26(1)`.

### `APC-2` — High-Risk Objective Function & Named Human Accountability
> *"For every AI system classified as Annex III High-Risk, GDPR Article 22 Automated Decision-Making, or material financial/legal risk, AI outputs shall serve strictly as decision-support inputs. A named, competent Human Oversight Owner shall retain active authority and operational tooling to inspect underlying evidence, challenge, override, or immediately halt (`kill-switch`) any automated recommendation before legal, financial, or employment effect."*

- **Governance Mapping:** ISO/IEC 42001 `A.3.2`, `A.9.2` · NIST `GOVERN 2.1`, `MANAGE 2.2` · EU AI Act `Art. 14`, `Art. 26(2)` · GDPR `Art. 22`.

### `APC-3` — Epistemic Provenance, Watermarking & `design_time | execution` Separation
> *"AI-generated syntheses, forecasts, and draft analyses constitute non-authoritative `design_time` working material until independently verified against authoritative primary records. Unverified generative outputs shall never be committed directly to statutory financial ledgers, regulatory filings, audit opinions, or binding external communications, and all external synthetic outputs shall carry machine-readable and visible provenance notices per EU AI Act Article 50."*

- **Governance Mapping:** ISO/IEC 42001 `A.6.2.8`, `A.7.5`, `A.8.2` · NIST `MAP 2.3`, `MEASURE 2.7` · EU AI Act `Art. 12`, `Art. 50` · `OP-RSK-005` / `OP-FIN-009`.

### `APC-4` — Confidentiality, PII Minimization & Zero External Model-Training Lock
> *"Employees, contractors, and automated agents shall not input Client confidential information, Material Non-Public Information (MNPI), trade secrets, source code, or unredacted Personally Identifiable Information (including BSNs, personal IBANs, or GDPR Special Category data) into any public, consumer, or unapproved AI service. All approved enterprise AI tenants shall be contractually and technically locked to zero vendor training retention (`zero-data-retention` / private tenant boundary)."*

- **Governance Mapping:** ISO/IEC 42001 `A.4.3`, `A.7.2`, `A.7.6`, `A.10.3` · NIST `MANAGE 2.1` · GDPR `Arts. 5, 28, 32` · CBa [Client-Data-Protection-and-PII-Protocol.md](../../docs/governance/Client-Data-Protection-and-PII-Protocol.md).

### `APC-5` — Intended-Purpose Lock & `Article 25(1)` Substantial-Modification Gate
> *"No business unit or engineering team may rebrand an external AI tool, repurpose a minimal-risk or general-purpose AI model into an Annex III High-Risk use case, or substantially modify model weights, scoring thresholds, or RAG guardrails without passing a documented Risk, Impact (`AIIA/FRIA/DPIA`), and Legal Provider-Conversion review under EU AI Act Article 25(1)."*

- **Governance Mapping:** ISO/IEC 42001 `Cl. 6.3`, `A.5.2`, `A.9.4` · NIST `GOVERN 1.7` · EU AI Act `Art. 25(1)`.

### `APC-6` — Role-Based AI Literacy & Protected Concern Reporting
> *"Personnel operating, procuring, or supervising AI systems shall complete role-calibrated AI Literacy training prior to production access (`EU AI Act Art. 4`), and every worker may report suspected bias, unsafe automation, shadow AI, or prohibited practices via the protected Concern Reporting Channel without retaliation (`ISO 42001 A.3.3`)."*

- **Governance Mapping:** ISO/IEC 42001 `Cl. 7.2`, `A.3.3`, `A.4.6` · NIST `GOVERN 2.2`, `GOVERN 4.2` · EU AI Act `Art. 4`, `Art. 87`.

---

## 2. The 12 Binding Negative Exclusions (`NEG-AI-01` through `NEG-AI-12`)

Every policy must state **what is strictly forbidden** and **which technical control blocks it**. `NEG-AI-01`–`06` enforce **EU AI Act Article 5** statutory bans (penalties up to **€35M or 7% of global turnover**); `NEG-AI-07`–`12` enforce enterprise fiduciary, HR, cyber, and transparency red lines.

| Exclusion ID | Prohibited Practice / Negative Boundary | Statutory / Standard Trigger | Technical Preventive Control (DLP / Entra / CASB / CI) | Audit Verification Evidence |
| :--- | :--- | :--- | :--- | :--- |
| **`NEG-AI-01`** | **Subliminal, manipulative, or deceptive AI** materially distorting human choice and causing significant harm | EU AI Act `Art. 5(1)(a)` | Mandatory pre-deployment UX/marketing review + `Art. 5` negative-screening gate | Signed Art. 5 screening sign-off in `02-AI-System-Register/` |
| **`NEG-AI-02`** | **Exploitation of vulnerabilities** (age, disability, or socio-economic situation) causing significant harm | EU AI Act `Art. 5(1)(b)` | Blocked in customer-pricing, credit & vulnerability-targeted ad workflows | Art. 5 register attestation + pricing/credit rule audit |
| **`NEG-AI-03`** | **Social scoring** of natural persons leading to detrimental treatment in unrelated contexts | EU AI Act `Art. 5(1)(c)` | Prohibit cross-context behavioral citizen/worker scoring pipelines | Architecture review + Art. 5 exclusion confirmation |
| **`NEG-AI-04`** | **Biometric categorization** inferring race, political opinions, trade-union membership, religion, or sexual orientation | EU AI Act `Art. 5(1)(g)` · GDPR `Art. 9` | Block biometric attribute inference APIs at API Gateway / proxy | Network/CASB block list + DPIA prohibition rule |
| **`NEG-AI-05`** | **Untargeted scraping of facial images** from internet or CCTV to build or expand facial recognition databases | EU AI Act `Art. 5(1)(e)` | Block scraping/biometric ingestion connectors; physical security vendor lock | Supplier `VPA-AI` warranty + CCTV vendor audit |
| **`NEG-AI-06`** | **Emotion inference in workplace or educational institutions** (except strictly documented medical/safety reasons) | EU AI Act `Art. 5(1)(f)` · Dutch `WOR Art. 27` | Disable webcam/voice sentiment & emotion-scoring plugins in M365/Zoom/ATS | Disabled tenant feature screenshot + HR §8.2 check |
| **`NEG-AI-07`** | **Autonomous legal commitments or side-letter execution** without authorized human legal/finance signature | `APC-2`, `APC-3` · `OP-LEG-001`, `OP-FIN-012` | No agentic write/sign access on CLM, ERP contracts, or e-signature APIs | Entra Agent RBAC / Read-Write SoD matrix (`OP-ITG-013`) |
| **`NEG-AI-08`** | **Unreviewed HR hiring, promotion, pay, task-allocation, or termination decisions** executed solely by AI | EU AI Act `Annex III #4` · GDPR `Art. 22` · `HR §8.2` | Disable auto-reject/auto-rank actions in ATS/HRIS; enforce two-step HITL sign-off | ATS workflow config + HITL override logs (`07-WORM-Logs/`) |
| **`NEG-AI-09`** | **Covert employee surveillance or individual keystroke/productivity scoring** bypassing Works Council consent | Dutch `WOR Art. 27(1)(l)` · GDPR `Arts. 5–6` | Block Copilot/Viva/analytics individual-ranking exports; aggregate to team/system only | `WOR Art. 27` OR dossier + BI aggregation schema |
| **`NEG-AI-10`** | **Paste or ingestion of unredacted Special-Category PII, BSNs, customer contracts, or MNPI** into public/unapproved LLMs | `APC-4` · GDPR `Arts. 28, 32` · ISO 42001 `A.7.6` | Endpoint/Browser DLP (Purview/CASB) blocking consumer AI domains + regex PII/BSN rules | DLP policy export + blocked-event telemetry |
| **`NEG-AI-11`** | **Ungoverned shadow AI agents** operating with standing admin/write credentials or unattributed FinOps spend | `OP-ITG-013` · ISO 42001 `A.3.2`, `A.4.4`, `A.9.2` | Entra Agent ID / Conditional Access blocking unregistered service principals + spend caps | Entra non-human identity inventory + kill-switch test |
| **`NEG-AI-12`** | **Undisclosed AI customer chatbots or unlabeled synthetic media / deepfakes** exposed to staff or customers | EU AI Act `Art. 50` (in force Aug 2, 2026) | Mandatory chatbot disclosure banner + C2PA/metadata watermarking in generative pipelines | Live UI screenshot + `Art. 50` Transparency Matrix |

---

## 3. HR & Workforce Responsible AI Module (`§8.2` Operational Guardrails)

Employment, worker management, and access to self-employment constitute **EU AI Act Annex III Domain #4** (hard enforcement **December 2, 2027**) and sit directly under the **EDPB 2027 Coordinated Enforcement on Recruitment AI (GDPR Art. 22)** and **Dutch Works Council (*Ondernemingsraad*) `WOR Art. 27`**. Whenever any system in the Register touches HR, apply these four mandatory operational controls:

1. **Two-Step Anti-Automation-Bias HITL Rule:**
   - Recruiters and HR managers must review anonymized/structured candidate or employee qualifications **before or alongside** viewing any AI match score; bulk "auto-reject below X%" rules are disabled (`NEG-AI-08`).
   - Every AI-assisted shortlist or performance synthesis requires a logged human rationale and accessible override button (`A.6.2.8`, `A.9.2`).
2. **Candidate & Worker Transparency Notice (`EU AI Act Art. 26(7)` + `GDPR Arts. 13–14 & 22`):**
   - Inform candidates and employees **before** deployment that an AI system is used in recruitment, scheduling, or evaluation, stating: *(i)* intended purpose and role in the decision, *(ii)* categories of data processed, *(iii)* named Human Oversight Owner, and *(iv)* how to request human review or contest an outcome (`Art. 86`).
3. **Dutch `WOR Art. 27(1)(l)` & European Works Council Consultation Pack:**
   - Under the Dutch Works Councils Act (*Wet op de ondernemingsraden*), systems capable of monitoring employee behavior or performance require prior Works Council consent (*instemmingsrecht*). `OP-RSK-004` prepares a clean **OR Consultation Dossier** proving systemic process boundaries and zero covert individual surveillance (`NEG-AI-09`).
4. **Pre-Deployment & Semi-Annual Demographic Fairness Audit (`ISO 42001 A.5.4`, `A.6.2.4`):**
   - Before go-live and every 6 months thereafter, test high-risk HR models/ATS features for disparate impact across protected cohorts (gender, age band, language/origin proxies), logging results in `06-Annex-IV-Technical-and-Data/`.

---

## 4. Third-Party Vendor & SaaS AI Addendum (`Clause VPA-AI` Baseline)

Most mid-market Annex III exposure enters invisibly through **SaaS AI add-ons** (ATS, CRM, ERP copilots, credit APIs). Incorporate these five operational requirements (for Counsel finalization) into new AI procurements and SaaS renewals (`ISO 42001 A.10.2–A.10.3`, `EU AI Act Arts. 25–26`):

1. **Zero-Training & Tenant Isolation Lock (`VPA-AI-1`):** Vendor warrants that Client prompts, uploaded documents, RAG indexes, and outputs are **never** used to train, fine-tune, or improve Vendor's or third-party foundation models without explicit written executive opt-in.
2. **Model Lineage & Sub-Processor Change Notice (`VPA-AI-2`):** Vendor maintains a live list of upstream foundation models and AI sub-processors and provides **at least 30 calendar days' prior written notice** before switching base models or enabling autonomous AI features by default.
3. **EU AI Act Instructions for Use & Conformity Pack (`VPA-AI-3`):** For any system in scope of EU AI Act Annex III or Art. 50, Vendor supplies current **Article 13 Instructions for Use**, intended-purpose boundaries, known accuracy/bias limitations, and EU Declaration of Conformity / Annex IV summary.
4. **Exportable WORM Audit Logs (`VPA-AI-4`):** Vendor provides exportable, timestamped decision, prompt/model-version, and human-override logs supporting Client's **minimum 6-month statutory retention** under **Article 26(6)**.
5. **24-Hour Serious Incident & Supply-Chain Alert (`VPA-AI-5`):** Vendor notifies Client within **24 hours** of any `Article 73` AI serious incident, safety malfunction, security breach, or `DORA/NIS2` ICT disruption affecting Client's AI workloads (`OP-RSK-006` / `OP-RSK-007` bridge).

---

## 5. Line-by-Line Assessment & Tailoring Checklist (Weeks 6–7)

Use this checklist during **Weeks 6–7** of the readiness sprint to verify every codified policy rule is mapped to technical evidence and signed off by an executive owner:

| Pack Artifact / Clause | ISO 42001 Mapping | NIST AI RMF | EU AI Act / Statutory Ref | Week 6–7 Tailoring Deliverable | Required Sign-Off Owner |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`APC-1` Mission & Bounded Purpose** | `A.2.2`, `A.9.3`, `A.9.4` | `GV 1.1`, `MP 1.1` | `Art. 14(2)`, `Art. 26(1)` | Corporate AI Policy Preamble | CISO / CRO / CEO |
| **`APC-2` High-Risk Human Accountability** | `A.3.2`, `A.9.2` | `GV 2.1`, `MG 2.2` | `Art. 14`, `Art. 26(2)`, `GDPR 22` | HITL Authority Matrix & Override SOP | CRO / Business Owners |
| **`APC-3` Epistemic Provenance & Watermarking** | `A.6.2.8`, `A.7.5`, `A.8.2` | `MP 2.3`, `MS 2.7` | `Art. 12`, `Art. 50` | `Art. 50` Transparency & Watermark Spec | CISO / Marketing / CFO |
| **`APC-4` Confidentiality & Zero-Training** | `A.4.3`, `A.7.2`, `A.7.6` | `MG 2.1` | `GDPR Arts. 5, 28, 32` | Approved Tenant List & DLP Lock | CISO / DPO |
| **`APC-5` Intended-Use & `Art. 25(1)` Gate** | `Cl. 6.3`, `A.5.2`, `A.9.4` | `GV 1.7` | `Art. 25(1)` | AI Change-Control & Provider Screen | General Counsel / Architect |
| **`APC-6` AI Literacy & Concern Reporting** | `Cl. 7.2`, `A.3.3`, `A.4.6` | `GV 2.2`, `GV 4.2` | `Art. 4`, `Art. 87` | Art. 4 Training Deck & Reporting Channel | HR / Compliance |
| **`NEG-AI-01..06` Statutory Art. 5 Bans** | `A.5.4`, `A.9.4` | `GV 1.3`, `MP 5.1` | `Art. 5(1)` (€35M / 7%) | Signed Art. 5 Negative Screening Log | General Counsel / CRO |
| **`NEG-AI-07..12` Enterprise Red Lines** | `A.3.2`, `A.7.6`, `A.8.2` | `GV 2.1`, `MG 2.4` | `Art. 50`, `Annex III`, `WOR 27` | DLP / Entra / ATS Enforcement Proof | CISO / DPO / IT Admin |
| **`HR-§8.2` Workforce AI Guardrails** | `A.5.4`, `A.6.2.4`, `A.8.5` | `MS 2.11`, `GV 5.1` | `Annex III #4`, `Art. 26(7)` | Worker Notice, Fairness Log & OR Dossier | CHRO / DPO / OR |
| **`VPA-AI-1..5` Vendor AI Addendum** | `A.10.2`, `A.10.3`, `A.10.4` | `GV 6.1–6.2`, `MG 3.1` | `Arts. 25–26`, `Art. 73` | Procurement Vendor AI Rider & Checklist | Legal / Procurement |
