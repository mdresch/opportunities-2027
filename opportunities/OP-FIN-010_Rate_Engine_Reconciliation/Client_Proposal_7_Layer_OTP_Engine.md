# Executive Proposal & Implementation Plan: 7-Layer Statutory Rate & Operational Transfer Pricing (OTP) Engine

**Prepared for:** Group CFO, Head of Tax, Corporate Controller  
**Prepared by:** CBa Consult (`OP-FIN-010` / `OP-FIN-009` — *Financial Truth*)  
**Engagement Model:** Independent, Conflict-Free Pre-Assurance & Operating System Partner

---

## 1. Executive Summary: Why Act Before Q1–Q2 2027

Multinational finance and tax teams face a **2027 Regulatory Triad**:
1. **OECD Pillar Two:** Quarterly 15% GloBE Effective Tax Rate (ETR) calculations.
2. **EU ViDA:** Continuous e-invoicing and digital reporting.
3. **Real-Time Tax Authority Cross-Checks:** Automated audit algorithms (Belastingdienst, HMRC, IRS) that flag year-end transfer pricing true-ups and spreadsheet-based allocations.

Meanwhile, statutory audit firms are legally restricted from designing and operating these controls due to **auditor-independence firewalls** (EU Reg 537/2014, Dutch Wta Art. 24b, PCAOB/AICPA).

CBa Consult's **7-Layer Statutory Rate & Layer 1 OECD BEPS Action 10 OTP Engine** embeds statutory rate logic, direct overheads, and arm's-length intercompany markups directly into your operational workflow—replacing manual month-end reconciliations with real-time, audit-ready **Financial Truth**.

---

## 2. What You Get: The 7-Layer Model & 4-4-5 Continuous Close

Every employee or role is priced in real time over a **1,500 productive hours/year** baseline aligned to a **4-4-5 fiscal calendar**:

- **Layer 1 — OTP Global:** OECD BEPS Action 10 arm's-length intercompany cost-plus markup.
- **Layer 2 — Country:** Statutory employer social security & payroll taxes.
- **Layer 3 — Sector:** Industry-specific risk & insurance premiums.
- **Layer 4 — CLA / CAO:** Collective Labor Agreement wage scales, holiday allowances, and overtime rules.
- **Layer 5 — Entity:** Legal employing entity overhead.
- **Layer 6 — Department:** Cost center allocation.
- **Layer 7 — Employment Contract:** FTE scaling (`indefinite`, `fixed`, `part-time`).
- **Direct Overheads:** Amortized Laptop/Hardware, Study/Training, and SaaS/M365/Copilot Licenses.

---

## 3. Phased Implementation Plan

### Phase 0: Diagnostic & Rate Baseline (2–3 Weeks · €3,500–€5,000)
- **Week 1:** Inventory legal entities, countries, CLA/CAO tables, and intercompany OTP policies.
- **Week 2:** Map payroll (`23rd`) → monthly close (`3rd+`) data flows and 4-4-5 fiscal calendar accruals.
- **Week 3:** Deliver executive diagnostic readout + live CoS Hourly Rate & OTP benchmark across sample roles.

### Phase 1: Engine Build & Continuous Close Integration (6–8 Weeks · €8,500–€18,000)
- **Weeks 1–2:** Configure all 7 statutory/organizational layers and direct overhead markups.
- **Weeks 3–4:** Embed Layer 1 OECD BEPS Action 10 OTP chargeback rules and Pillar Two ETR mapping.
- **Weeks 5–6:** Integrate with ERP/HRIS/Payroll feeds and validate 4-4-5 quarterly accrual outputs.
- **Weeks 7–8:** Parallel close run, auditor-ready evidence pack sign-off, and handover (or transition to **MIP `OP-ITG-018`** for ongoing 4-week governance).

---

## 4. Worked Example: Multi-Dossier Intercompany Invoicing to Subsidiaries

To illustrate how the engine (`src/engines/statutoryRateEngine.ts`, interactive simulator in `src/components/StatutoryRateCalculator.tsx`) handles multi-entity groups, consider **Employing Entity `NL-BV-01`** invoicing two different foreign subsidiaries under **Layer 1 OECD BEPS Action 10** rules:

| Dossier Dimension | Dossier A: `NL-BV-01` → `DE-GmbH-02` (Routine IT) | Dossier B: `NL-BV-01` → `UK-Ltd-03` (Specialized AI/Tax) |
| :--- | :--- | :--- |
| **Role / FTE** | Cloud Architect (`fte: 1.0`, `1,500 hrs/yr`) | Principal AI/Tax Lead (`fte: 0.8`, `1,200 hrs/yr`) |
| **Base Gross Salary** | €85,000 | €110,000 |
| **Layers 2–6 Load** | Country 22% + Sector 2% + CLA 8% + Entity 5% + Dept 3% = **€34,000** | Country 22% + Sector 2% + CLA 8% + Entity 5% + Dept 3% = **€44,000** |
| **Direct Overheads** | Laptop €1,200 + Study €2,500 + Licenses €1,800 = **€5,500** | Laptop €1,200 + Study €4,000 + Licenses €2,400 = **€7,600** |
| **`costBaseAnnual`** | **€124,500.00** | **€161,600.00** |
| **Layer 1 (`otpGlobalMarkupRate`)** | **5%** (routine shared service) → **€6,225.00** | **8%** (high-value specialized IP) → **€12,928.00** |
| **`totalChargebackAnnual`** | **€130,725.00** | **€174,528.00** |
| **`cosHourlyRate`** | **€87.15 / hr** | **€145.44 / hr** |
| **4-4-5 Monthly Invoices (Q1)** | M1: **€10,055.77** · M2: **€10,055.77** · M3: **€12,569.71** | M1: **€13,425.23** · M2: **€13,425.23** · M3: **€16,781.54** |

Both the employing entity and receiving subsidiaries accrue the exact same **4-4-5** amounts in real time, backed by a line-by-line audit trail (`breakdown`) for **OECD Pillar Two** and **EU ViDA** tax authority cross-checks.
