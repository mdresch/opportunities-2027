# Rate Engine to GL Reconciliation Report

**Engagement:** Financial Truth (`OP-FIN-010` / `OP-FIN-009`) — 7-Layer Statutory Rate & OTP Engine  
**Source Engine:** [statutoryRateEngine.ts](../../src/engines/statutoryRateEngine.ts) · **Simulator:** `/rate-engine` ([StatutoryRateCalculator.tsx](../../src/components/StatutoryRateCalculator.tsx))  
**Audience:** Corporate Controller, Group CFO, Head of Tax, External Audit Liaison

---

## 1. Purpose & Reconciliation Control Objective

This report establishes the **1-to-1 mathematical reconciliation** between the **7-Layer Statutory Rate & OTP Engine** outputs and the **General Ledger (GL)** across:
- **P&L Accounts** (`8010`, `8900`, `4010`–`4240`)
- **Balance Sheet Accounts** (`1300`, `2110`–`2130`)
- **12-Period Equal Payroll Schedule** (`Annual / 12` per period `P01`–`P12`)
- **4-4-5 Quarterly Accruals** (`4w / 4w / 5w` per quarter)

---

## 2. GL Sub-Ledger Mapping & Tie-Out Rules

### A. P&L Reconciliation (Employing Entity)
| GL Code | Account / Line Item | Engine Field / Formula | Tie-Out Rule |
| :--- | :--- | :--- | :--- |
| **`8010`** | IC Revenue (Cost Recovery) | `costBaseAnnual` | Equals sum of `4010`–`4240` |
| **`8900`** | Layer 1 OTP Markup (BEPS 10) | `otpMarkupAnnual` | `costBaseAnnual × otpGlobalMarkupRate` |
| **`4010`** | Base Gross Salary | `baseGrossSalaryAnnual` | Ties to `23rd` Payroll Gross Register |
| **`4110`** | L2 Country Statutory | `baseGrossSalaryAnnual × countryStatutoryRate` | Ties to Employer Social Security / Tax Return |
| **`4120`** | L3 Sector Premium | `baseGrossSalaryAnnual × sectorPremiumRate` | Ties to Sector Risk / Insurance Policy |
| **`4130`** | L4 CLA / CAO Load | `baseGrossSalaryAnnual × claLoadRate` | Ties to Holiday Allowance / CAO Provision |
| **`4140`** | L5 Entity Overhead | `baseGrossSalaryAnnual × entityOverheadRate` | Ties to Legal Entity Overhead Pool |
| **`4150`** | L6 Dept Allocation | `baseGrossSalaryAnnual × departmentAllocationRate` | Ties to Cost Center Allocation |
| **`4210`** | OH Laptop / Hardware | `laptopAnnual` | Ties to IT/MDM Amortization Schedule |
| **`4220`** | OH Study / Training | `studyAnnual` | Ties to L&D Budget / Accrual |
| **`4230`** | OH Licenses (SaaS/M365) | `licensesAnnual` | Ties to Per-Seat SaaS Procurement |
| **`4240`** | OH Company Car / Mobility | `companyCarAnnual` | Ties to Fleet/Allowance (€700/mo or €1,200/mo) |

### B. Balance Sheet Reconciliation
| GL Code | Account / Line Item | Engine Field / Formula | Tie-Out Rule |
| :--- | :--- | :--- | :--- |
| **`1300`** | Intercompany Receivable | `totalChargebackAnnual` | `8010 + 8900` (eliminates against Subsidiary IC Payable) |
| **`2110`** | Accrued Salary Payable | `4010` | Cleared on `23rd` payroll run |
| **`2120`** | Accrued Statutory & CLA (L2–L4) | `4110 + 4120 + 4130` | Cleared on statutory tax/holiday payouts |
| **`2130`** | Accrued Org & Overheads (L5–L6 + OH) | `4140 + 4150 + 4210 + 4220 + 4230 + 4240` | Cleared on monthly overhead/intercompany settlements |

---

## 3. Worked Tie-Out Example (Default `NL-BV-01` Profile)

* **Inputs:** Base Salary `€85,000`, `1.0 FTE`, Country `22%`, Sector `2%`, CLA `8%`, Entity `5%`, Dept `3%`, Overheads (`€1,200` + `€2,500` + `€1,800` + `€8,400` Car) = `€13,900`, Layer 1 OTP `8%`.
* **Cost Base (`8010`):** `€85,000 + €34,000 (L2–L6) + €13,900 (OH)` = **`€132,900.00`**
* **Layer 1 OTP Markup (`8900`):** `€132,900 × 8%` = **`€10,632.00`**
* **Total IC Receivable (`1300`):** **`€143,532.00`** (`€95.69 / hr` over `1,500 hrs`)
* **12-Period Equal Payroll (`P01`–`P12`):** `€143,532 / 12` = **`€11,961.00 / period`**
* **Balance Sheet Proof:** `2110 (€85,000) + 2120 (€27,200) + 2130 (€20,700)` = **`€132,900.00`** = **`8010`** (Zero Variance).

---

## 4. Actual Hours Worked on Projects → Intercompany Invoices

To convert **CoS Hourly Rates** into **actual intercompany invoices** for subsidiaries:

$$\text{Intercompany Invoice Amount} = \text{Actual Billable Project Hours} \times \text{CoS Hourly Rate}$$

> **Non-Billable Hours Rule:** Holiday hours, study leave, sickness, and general company administration are **never** processed as actual billable hours on intercompany invoices. Those ~580 non-productive hours/year are already absorbed by the **1,500 productive hours/year** denominator (out of 2,080 gross calendar hours) used to calculate `cosHourlyRate`.

### Worked Project Billing & Variance Example (`NL-BV-01` @ `€95.69 / hr`)
Assume in **Period `P01`**, the employee works **130.00 actual hours** across two subsidiary projects:

| Project / Subsidiary | Actual Hours | CoS Hourly Rate | IC Invoice (`1300`) | Cost Recovery (`8010`) | Layer 1 OTP (`8900`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`PRJ-DE-01` (`DE-GmbH-02`)** | `80.00 hrs` | `€95.69` | **`€7,655.20`** | `€7,088.15` | `€567.05` |
| **`PRJ-UK-02` (`UK-Ltd-03`)** | `50.00 hrs` | `€95.69` | **`€4,784.50`** | `€4,430.09` | `€354.41` |
| **Total Billed (`P01`)** | **`130.00 hrs`** | **`€95.69`** | **`€12,439.70`** | **`€11,518.24`** | **`€921.46`** |

- **Payroll vs. Project Billing Variance:** `P01` equal payroll cost is `€11,075.00` (`€132,900 / 12`), while `130.00` actual project hours billed `€11,518.24` in cost recovery—leaving a **`+€443.24` over-recovery** in `NL-BV-01` (or an under-recovery if actual project hours fall below `125 hrs/period`), keeping subsidiary intercompany invoices strictly tied to **actual hours worked**.

---

## 5. Actual Billable Hours vs. Projected 1,500 Hours Reconciliation

At year-end (and cumulatively each period), **Actual Billable Project Hours** are reconciled against the **1,500-hour productive baseline**:

| Reconciliation Step | Hours | Financial Equivalent (@ `€95.69/hr`) | Accounting Treatment |
| :--- | :--- | :--- | :--- |
| **Gross Calendar Hours (40 hrs/wk × 52 wks)** | `2,080.00 hrs` | — | Total contracted capacity |
| *Less:* Non-Billable (Holiday, Study, Sickness, Admin) | `−580.00 hrs` | — | Absorbed in `1,500`-hr denominator (never billed) |
| **Projected Productive Baseline (`1.0 FTE`)** | **`1,500.00 hrs`** | **`€143,532.00`** | Target full-recovery IC revenue (`1300`) |
| **Actual Billable Project Hours (Example)** | `1,560.00 hrs` | `€149,276.40` | Billed to subsidiaries on actual timesheets |
| **Utilization Variance (`Actual − 1,500`)** | **`+60.00 hrs`** | **`+€5,744.40`** | Retained in Employing Entity (`NL-BV-01`) P&L as **Over-Recovery** *(or Under-Recovery if `< 1,500 hrs`)* |

---

## 6. Defensive Position: Annual Rates & Reconciliations (Tax & Audit)

This architecture provides a **defensible, audit-ready position** under **OECD BEPS Action 10**, **OECD Pillar Two**, **EU ViDA**, and automated tax authority cross-checks (Belastingdienst, HMRC, IRS):

1. **Ex-Ante Arm's-Length Rate Setting (No Retroactive True-Ups):**
   Annual `cosHourlyRate` is established ex-ante from objective statutory/CLA tables (`4010`–`4240`) and a fixed **1,500 productive hours/year** denominator, eliminating retroactive year-end transfer pricing adjustments.
2. **Strict Benefit Test & Non-Billable Exclusion:**
   Receiving subsidiaries are billed *only* for **actual billable project hours**; non-productive hours (holiday, study, sickness, general admin) are excluded, directly satisfying OECD BEPS Action 10 benefit-test requirements.
3. **100% GL Tie-Out & Variance Isolation:**
   Every intercompany invoice (`1300`) reconciles 1-to-1 with `8010 + 8900` and `2110–2130`, while any utilization variance (`Actual − 1,500`) is transparently isolated in the employing entity's P&L.

---

## 7. Independent Advisory Positioning

| Advisory Scope | Role | Conflict-Free Status |
| :--- | :--- | :--- |
| **Statutory Auditor** | Historical Financials Review (`GL-to-Report`) | **Independent** – `OP-FIN-010` already approved by statutory auditor; historical books already reviewed/audited |
| **External Tax Advisor** | CoS Rate Methodology & BEPS Risk | **Independent** – CBa Consult designs TP methodology but **does not** perform statutory audit or historical financial statement audit |
| **Internal Controller** | Day-to-Day Operational Execution | **Independent** – Controller executes `OP-FIN-010` logic; not precluded from providing strategic input |

**Key Controls:** CBa Consult does not audit historical financial statements or provide statutory audit services, ensuring strict compliance with Dutch Wta (Art. 24b) and EU Regulation 537/2014 regarding auditor independence.
