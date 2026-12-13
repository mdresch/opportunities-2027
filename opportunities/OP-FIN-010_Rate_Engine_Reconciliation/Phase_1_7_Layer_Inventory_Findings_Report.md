# Phase 1: 7-Layer Inventory & Findings Report

**Engagement:** Financial Truth (`OP-FIN-010` / `OP-FIN-009`) — 7-Layer Statutory Rate & OTP Engine  
**Prepared by:** CBa Consult  
**Audience:** Group CFO, Head of Tax, Corporate Controller  
**Status:** Phase 1 Deliverable (Weeks 1–2 Inventory & Gap Analysis)

---

## 1. Executive Summary

This report documents the **7-Layer Statutory & Organizational Inventory** and **Control Gap Findings** conducted during Phase 1 (Weeks 1–2). It establishes the authoritative data baseline required to configure [statutoryRateEngine.ts](../../src/engines/statutoryRateEngine.ts) and eliminate manual spreadsheet reconciliations ahead of **OECD Pillar Two**, **EU ViDA**, and **real-time tax authority cross-checks**.

---

## 2. 7-Layer & Direct Overhead Inventory

| Layer / Overhead | GL Code | Source System | Current State / Baseline | Target Engine Configuration |
| :--- | :--- | :--- | :--- | :--- |
| **Base Gross Salary** | `4010` | HRIS / Payroll (`23rd`) | Static monthly export | Automated feed into `baseGrossSalaryAnnual` |
| **Layer 1: OTP Global (BEPS 10)** | `8900` | Tax / TP Policy | Year-end manual true-ups | Real-time `otpGlobalMarkupRate` (5%–8%+) |
| **Layer 2: Country Statutory** | `4110` | Payroll / Tax Tables | Country-specific spreadsheets | Parameterized `countryStatutoryRate` (e.g., 22% NL) |
| **Layer 3: Sector Premium** | `4120` | Insurance / Risk | Pooled in general overhead | Explicit `sectorPremiumRate` per entity |
| **Layer 4: CLA / CAO Load** | `4130` | HR / CAO Agreements | Accrued inconsistently | Standardized `claLoadRate` (e.g., 8% holiday allowance) |
| **Layer 5: Entity Overhead** | `4140` | ERP / Legal Entities | Ad-hoc corporate allocation | Mapped per `entityId` (`entityOverheadRate`) |
| **Layer 6: Department Allocation** | `4150` | ERP Cost Centers | Quarterly manual journals | Mapped per `departmentId` (`departmentAllocationRate`) |
| **Layer 7: Employment Contract** | — | HRIS | Mixed FTE/hourly denominators | Standardized **1,500 productive hrs/yr × FTE** |
| **Overhead: Laptop / Hardware** | `4210` | IT / MDM | Expensed at purchase | Amortized `laptopAnnual` |
| **Overhead: Study / Training** | `4220` | HR / L&D | Unallocated to CoS | Explicit `studyAnnual` |
| **Overhead: Licenses (SaaS/M365)** | `4230` | IT / Procurement | Pooled IT cost | Per-seat `licensesAnnual` |
| **Overhead: Company Car / Mobility** | `4240` | Fleet / Payroll | Flat or unlinked to TP | `companyCarAnnual` (€700/mo standard · €1,200/mo Director) |

---

## 3. Key Findings & Control Gaps

1. **Year-End Transfer Pricing True-Up Exposure:**
   Intercompany markups (`8900`) are currently reconciled annually rather than per period, creating audit exposure under **OECD BEPS Action 10** and **Pillar Two** quarterly ETR reporting.
2. **Payroll (`23rd`) vs. Close (`3rd+`) Timing Mismatch:**
   Payroll runs in **12 equal monthly payments**, while operational delivery and cost-of-sales accruals lack a synchronized **12-period GL schedule** (`8010`, `1300`, `2110`–`2130`).
3. **Unallocated Direct Overheads:**
   Per-seat SaaS/M365 licenses (`4230`), study budgets (`4220`), and company car allowances (`4240`) are omitted from intercompany cost bases, understating true **Employment CoS Hourly Rates**.
4. **Inconsistent Productive-Hour Denominators:**
   Different entities use 1,600–2,080 hours instead of a unified **1,500 productive hours/year** baseline, distorting cross-border CoS comparisons.

---

## 4. Phase 1 Remediation Plan (Weeks 3–8)

- **Weeks 3–4:** Lock Layers 1–7 and direct overhead parameters per legal entity dossier in `statutoryRateEngine.ts`.
- **Weeks 5–6:** Connect `23rd` payroll and ERP feeds to generate automated **12-period equal payroll GL schedules** and **4-4-5 quarterly accruals**.
- **Weeks 7–8:** Execute parallel close run, validate P&L (`8010`, `8900`, `4010`–`4240`) and Balance Sheet (`1300`, `2110`–`2130`) reconciliations, and hand over to **MIP (`OP-ITG-018`)** for ongoing 4-week governance.
