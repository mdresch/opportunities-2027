# CBa Consult — Client Data Protection, PII Containment & Fiduciary Governance Protocol

> **Document Type:** Mandatory Engagement Addendum & Client Pre-Assurance Brief  
> **Applicable Practice Areas:** Operations (`OP-OPS-*`), Financial Truth & Accounting (`OP-FIN-*`), Human Resources & People Ops (`OP-HR-*`), and IT Governance (`OP-ITG-*`)  
> **Governing Standards:** GDPR Art. 28 / Dutch AVG, Dutch Wta Art. 24b, Dutch WOR Art. 27 (*Ondernemingsraad*), ISO/IEC 27001 / 42001, and CBa Consult [Rules of Engagement](file:///c:/Users/menno/Projects/oppurtunities-2027/docs/governance/Rules-of-Engagement.md).  
> **Status:** Binding Operating Protocol (Included in all Phase 0 Diagnostics and Master SOWs).

---

## 1. Executive Statement of Purpose

CBa Consult delivers independent pre-assurance, operational diagnostic, and workflow re-engineering services across client **Human Resources, Finance, and Operations** functions. Because these domains routinely intersect with **Personally Identifiable Information (PII)**, statutory payroll registers, compensation models, customer contracts, and Material Non-Public Information (MNPI), CBa Consult enforces an ironclad **Zero-Data-Leakage & Fiduciary Containment Architecture**.

Our non-negotiable operational principle:
> **"We diagnose, re-engineer, and govern the operational workflows, authority matrices, and systemic handoffs—never the individual persons. We inspect data in-tenant and deliver fully anonymized, audit-defensible artifacts."**

---

## 2. Pre-Access Security & Governance Gates (Mandatory Sequence)

No CBa Consult practitioner may access client systems, view closed contracts, or participate in operational walkthroughs until the following three gates are formally satisfied:

```mermaid
flowchart LR
    G1["Gate 1: Legal Secrecy & DPA"] --> G2["Gate 2: Commercial Procurement & Contracting Rail"]
    G2 --> G3["Gate 3: Scoped Access Authorization"]

    subgraph Details_G1["Gate 1 Requirements (Direct or Broker)"]
        A1["Direct Mutual NDA OR RGP/ADP Master Confidentiality Agreement"]
        A2["GDPR Art. 28 DPA (Direct or flow-down via RGP/ADP Master Services Agreement)"]
    end

    subgraph Details_G2["Gate 2 Procurement Rails"]
        B1["Direct Rail: 1-Page LoE (<€5,000 Single-Signatory Wall, SEPA to CBa IBAN)"]
        B2["Broker/Partner Rail: Assignment SOW routed via RGP or ADP Marketplace"]
        B3["No Consumer Credit Cards / No P-Cards"]
    end

    subgraph Details_G3["Gate 3 Requirements"]
        C1["Designated Single Client Gatekeeper"]
        C2["Read-Only / In-Tenant Guided Walkthrough Clearance"]
        C3["Zero Offline Raw Storage Agreement"]
    end

    G1 -.-> Details_G1
    G2 -.-> Details_G2
    G3 -.-> Details_G3
```

---

## 3. Institutional Contracting Rails: Microsoft Marketplace, RGP & ADP Assignment Security

For enterprises with existing master vendor relationships, cloud commitments, or strict procurement mandates that disallow new boutique vendor onboarding, CBa Consult assignments can be contracted and secured through **Microsoft Commercial Marketplace (Azure Marketplace / AppSource)**, **RGP (Resources Global Professionals)**, and/or **ADP Marketplace** institutional rails:

### 3.1 The Microsoft Commercial Marketplace Rail (Azure Marketplace & MACC Drawdown)
* **Pre-Approved Enterprise Cloud Rail:** Enterprise CIOs and CFOs frequently hold multi-million euro **Microsoft Azure Consumption Commitments (MACC)**. Contracting CBa Consult diagnostics (`OP-ITG-014`, `OP-ITG-013`, `OP-FIN-009`, `OP-DTX-005`) through Microsoft Marketplace transacts as an **eligible Marketplace Consulting Offer / SaaS Private Offer**.
* **Pre-Cleared Governance & Security:** Transacting through Microsoft Marketplace automatically inherits Microsoft's enterprise **Standard Contract (EULA), Microsoft Privacy Statement, and Microsoft Customer Agreement (MCA) Data Protection Addendum**.
* **Frictionless Procurement (100% MACC Eligible):** The client pays via their existing unified Microsoft Azure / Enterprise Agreement (EA) invoice. **100% of the engagement value counts toward the client's pre-committed Azure MACC quota**, requiring zero new external vendor approvals or cash budget allocations.

### 3.2 The RGP (Resources Global Professionals) Contracting Rail
* **Pre-Existing Master Governance:** Where a corporate enterprise utilizes RGP as an approved global professional services vendor, the engagement operates under RGP’s existing **Master Services Agreement (MSA), Global NDA, and enterprise-grade GDPR DPA**.
* **Pre-Assurance Alignment:** Menno Drescher’s proprietary 2007–2008 RGP continuous close and payroll-to-GL methodology (`OP-FIN-009`) flows seamlessly through RGP’s established finance & accounting advisory contracting channel.
* **Client Advantage:** Eliminates client procurement onboarding cycles entirely; the client issues a statement of work or purchase order under their existing RGP master contract, with CBa Consult deployed as the specialized SME delivery lead under formal flow-down DPA/NDA terms.

### 3.3 The HR & ERP Partner Ecosystem Rails (Visma, ADP & SAP Activate)
For client engagements touching payroll cutoffs, employee compensation records, or core ERP ledgers (`OP-HR-016`, `OP-FIN-009`, `OP-FIN-010`, `OP-FIN-008`), CBa Consult maintains formal partner certifications and institutional integration alignments across the market's leading three tiers:

1. **Visma Partner Ecosystem (Dutch & Nordic Mid-Market Leader):**
   - **Market Fit:** Dominant platform across Dutch SME and Mid-Market employers (50–500 FTEs) utilizing **Visma Raet, Visma Nmbrs, and Visma Software**.
   - **Governance & Privacy:** Diagnostics operate directly via Visma’s secure partner API connectors or in-app reports under Visma's European DPA framework.
   - **Client Advantage:** Provides frictionless data modeling for the **Quiet Pay-Gap Diagnostic (`OP-HR-016`)** and continuous close accruals without requiring external file transfers or manual data manipulation.

2. **ADP (ADP Marketplace & Partner Ecosystem — Global Payroll Leader):**
   - **Market Fit:** Mid-to-Large multinational enterprises running **ADP Workforce Now, ADP GlobalView, ADP iHCM, or ADP Celergo**.
   - **Governance & Privacy:** Engagement is governed by **ADP’s Partner Security & Data Processing Agreements**, ensuring compliance with ADP’s strict SOC 1 Type II, ISO 27001, and global payroll processing confidentiality rules.
   - **Client Advantage:** Direct alignment with client HR and Payroll directors that data handling complies with certified payroll custody and Dutch Works Council (WOR Art. 27) boundaries.

3. **SAP Activate Partnership (Enterprise Tier 1 ERP & HCM Leader):**
   - **Market Fit:** Global Tier 1 and large enterprise organizations running **SAP S/4HANA Finance, SAP SuccessFactors (Employee Central & Compensation), and SAP BTP**.
   - **Governance & Methodology:** Built on SAP’s official **SAP Activate methodology** (Discover, Prepare, Explore, Realize, Deploy, Run) with standardized Agile/cloud delivery governance.
   - **Client Advantage:** Seamlessly aligns with corporate enterprise architecture, SAP CoEs, and IT steering committees; enables automated ledger reconciliation and financial close bridges without disturbing corporate SAP core security configurations.

### 3.4 Comparative Contracting Mechanics Across All Rails

| Contracting Dimension | Direct Rail (< €5k Sprint) | Direct Rail (> €5k Enterprise) | Microsoft Marketplace Rail | RGP Contracting Rail | Visma / ADP / SAP Partner Rails |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Contract Vehicle** | 1-Page Letter of Engagement (LoE) | Master Services Agreement (MSA) + SOW | Azure Marketplace Private Offer (MCA Contract) | RGP SOW / Task Order under existing MSA | Partner Ecosystem SOW / Marketplace Task Order |
| **DPA & NDA** | CBa Standard GDPR DPA + Mutual NDA | Full GDPR Art. 28 DPA + Bilateral NDA | Microsoft MCA Enterprise DPA & Terms | RGP Enterprise DPA & Global NDA (Flow-down) | Certified Partner DPA (Visma / ADP / SAP Trust Center) |
| **Liability Insurance** | Standard Professional Indemnity | **Elevated €2.5M / €5.0M Professional Indemnity + €1.0M Cyber COI** | Backed by Microsoft Corporate Framework | Backed by RGP Global Corporate Liability Insurance | Backed by Enterprise Partner Ecosystem Frameworks |
| **Invoicing & PO** | Direct B2B invoice (SEPA) to CBa KvK/IBAN | Direct B2B invoice to PO (SEPA Net 30) | Unified monthly **Microsoft Azure EA Invoice** | Invoiced via RGP vendor code against existing PO | Invoiced via certified Partner billing or direct enterprise PO |
| **Budget Mechanism** | Single-signatory approval (<€5k) | Dual-signatory (Budget Owner + CFO/Procurement) | **100% Azure MACC Drawdown** (pre-committed cloud spend) | Draws down against client's existing RGP budget line | Billed under client's existing HRIS/ERP software & advisory lines |
| **Best Used For** | Fast Phase 0 sprints (`OP-OPS-001`, `OP-HR-016` Phase 0) | Tier A/B Full Engagements (`€5k–€75k+` direct) | Tier A Flagships (`PR-ITG-014`, `OP-ITG-013`, `OP-FIN-009`) | Mid/Large corporate finance diagnostics & audit readiness | Visma pay transparency audits, ADP payroll bridges, SAP S/4HANA & SuccessFactors close |

---

## 3. The 5 Core Fiduciary Data Containment Rules

### Rule 1: Zero Offline Raw Data Storage (*No Local Dumps*)
* **Strict Prohibition:** CBa Consult strictly prohibits downloading, copying, or storing unredacted client payroll exports (`.csv`, `.xlsx`), raw HRIS database dumps, bank statements, or full customer contract databases onto local advisory workstations, personal devices, or unmanaged cloud storage.
* **In-Tenant & Guided Inspection:** All workflow mapping, 23rd-to-3rd close reconciliation tracing, and quote-to-delivery deal audits are conducted **in-tenant** (within the client's Microsoft 365, ERP, or CRM environment) or via **facilitated live screen-shares** with authorized client personnel.

### Rule 2: Absolute Masking of Special Category PII
When sample transaction data is required to audit sub-ledger matching or handoff friction:
* The client gatekeeper must apply standard data masking or synthetic substitution prior to review.
* **Directly Redacted Fields:**
  - Citizen Service Numbers (*Burgerservicenummer - BSN*) and National ID numbers.
  - Personal employee IBANs and home addresses.
  - Health, medical, leave, or trade-union related notations (GDPR Special Category Data).
  - Direct employee names (substituted with functional role codes, e.g., `Employee-FIN-01`, `Sales-Rep-03`).

### Rule 3: Single-Signatory Corporate Procurement (< €5,000 Boundary)
In strict alignment with CBa Consult’s commercial policy:
* **No Credit Cards or P-Cards:** Payment is never settled via consumer payment rails or personal expense claims.
* **Corporate Settlement Rail:** Services are procured via a compliant 1-Page Letter of Engagement and settled via **B2B SEPA Bank Transfer** against CBa Consult’s Dutch KvK and business IBAN.
* **Authority Threshold:** Standard Phase 0 diagnostics (e.g., `OP-OPS-001` at €950–€1,500; `OP-FIN-009` Phase 0 at €2,500–€4,500) sit comfortably below the standard **€5,000 institutional procurement wall**, enabling execution under the budget owner’s delegated **single-signatory authority (*enkele handtekening*)**.

### Rule 4: Works Council (*Ondernemingsraad - OR*) Defensibility
In accordance with Dutch **WOR Article 27** (*Wet op de ondernemingsraden*) and European co-determination laws:
* CBa Consult’s diagnostics evaluate **systemic process efficiency, handoff bottlenecks, software integration gaps, and control adherence**.
* CBa Consult deliverables **never rank, score, surveil, or evaluate individual employee performance**.
* Deliverables are structured to be fully shareable with internal Audit Committees and Works Councils without employee privacy exposure.

### Rule 5: Immediate Secure Disposal of Working Artifacts
Upon conclusion of the engagement and client sign-off on final deliverables:
* All temporary notes, anonymized working papers, and session recordings are purged within **30 calendar days**.
* The client retains sole ownership of the final sanitized deliverables (the 1-page Playbook, RACI matrix, Scorecard, and Roadmap).

---

## 4. Ready-to-Include Client SOW Clause (Copy-Paste Text)

Include this standard clause directly in all client Proposals, Letters of Engagement, and Statements of Work:

```markdown
### Section X. Confidentiality, GDPR Compliance & PII Containment

1. **Confidentiality & DPA:** The parties agree that all services rendered under this Statement of Work are governed by the countersigned Mutual Non-Disclosure Agreement (NDA) and the GDPR Article 28 Data Processing Addendum (Verwerkersovereenkomst) executed prior to project kickoff.
2. **PII and Sensitive Data Handling:** CBa Consult shall not receive, request, or store unredacted Special Category PII (including BSNs, personal bank details, or employee medical records). All diagnostic inspections of payroll, HR, and sales data shall occur strictly within the Client’s secure tenant or via guided screen-share sessions.
3. **Anonymization & Aggregation:** All final deliverables, diagnostic scorecards, handoff maps, and executive presentations shall present findings on a role-anonymized and statistically aggregated basis. No individual employee performance scoring shall be conducted.
4. **Commercial Settlement:** Invoicing shall occur via standard B2B invoice referencing Client Purchase Order [PO-NUMBER] and settled via corporate SEPA bank transfer to CBa Consult’s designated IBAN. No credit card or corporate purchasing card transactions shall be utilized.
```

---

## 5. Sign-Off & Acknowledgment Schedule

| Party | Role & Legal Entity | Signatory Name | Signature & Date |
| :--- | :--- | :--- | :--- |
| **Client Sponsor** | Budget Owner / Department Head | *[Name, Title]* | _____________________ |
| **Client Compliance / DPO** | Data Privacy Officer / Legal (*optional/notified*) | *[Name, Title]* | _____________________ |
| **CBa Consult** | Independent Advisory Provider | Menno Drescher, Director | _____________________ |
