# Executive Reporting & Description Pack: 7-Layer Statutory Rate & OTP Engine

**Portfolio Alignment:** `OP-FIN-010` / `OP-FIN-009` (*Financial Truth*)  
**Interactive Simulator:** `http://localhost:3002/rate-engine` ([StatutoryRateCalculator.tsx](../../src/components/StatutoryRateCalculator.tsx))  
**Calculation Engine:** [statutoryRateEngine.ts](../../src/engines/statutoryRateEngine.ts) · **API:** `POST /api/engines/statutory-rate` ([server.ts](../../server.ts))

---

## 1. Executive Summary

The **7-Layer Statutory Rate & Layer 1 OECD BEPS Action 10 OTP Engine** provides Group CFOs, Heads of Tax, and Corporate Controllers with a single, audit-ready calculation for:
1. **Employment Cost of Sales (CoS) Hourly Rate** over a **1,500 productive hours/year** baseline.
2. **Arm's-Length Intercompany Chargebacks** under **OECD BEPS Action 10**.
3. **4-4-5 Fiscal Calendar Quarterly Accruals** (4-week, 4-week, 5-week) alongside a **12-Period Equal Payroll Schedule** mapped to granular **P&L and Balance Sheet GL codes**.

---

## 2. How to Use the Rate Engine

### Option A: Interactive Executive Simulator (`/rate-engine`)
1. Open `http://localhost:3002/rate-engine` in your browser.
2. Enter the **Role Title**, **Base Gross Salary (€/yr)**, and **FTE (0.1–1.0)**.
3. Adjust **Layer 1 (OTP Global Markup %)**, **Layer 2 (Country Statutory %)**, and **Layer 4 (CLA/CAO Load %)**.
4. Set **Direct Overheads** (Laptop, Study, Licenses, and Company Car—with one-click presets for **€700/mo** or **Director €1,200/mo**).
5. Review the live **CoS Hourly Rate**, **4-4-5 Quarterly Accruals**, and **12-Period Equal Payroll GL Schedule**.

### Option B: API & Programmatic Integration
- **HTTP API:** Send a `POST` request with `RateEngineInput` JSON to `/api/engines/statutory-rate`.
- **TypeScript:** Import `calculateStatutoryRateAndOtp(input)` from `src/engines/statutoryRateEngine.ts`.

---

## 3. Layers & Overheads Included in the Rates

| Layer / Overhead | GL Code | What It Captures |
| :--- | :--- | :--- |
| **Base Gross Salary** | `4010` | Annual gross base compensation before statutory loads |
| **Layer 1: OTP Global (BEPS Action 10)** | `8900` | Arm's-length intercompany cost-plus markup applied to the full cost base |
| **Layer 2: Country Statutory** | `4110` | Employer social security, payroll taxes, and local labor law load |
| **Layer 3: Sector Premium** | `4120` | Industry-specific risk and insurance premiums |
| **Layer 4: CLA / CAO Load** | `4130` | Collective Labor Agreement loads (e.g., 8% statutory holiday allowance) |
| **Layer 5: Entity Overhead** | `4140` | Legal employing entity overhead (`entityId`) |
| **Layer 6: Department Allocation** | `4150` | Cost center allocation (`departmentId`) |
| **Layer 7: Employment Contract** | — | Contract type (`indefinite`, `fixed`, `part-time`) & FTE scaling (`1,500 × FTE`) |
| **Overhead: Laptop / Hardware** | `4210` | Amortized endpoint hardware, peripherals, and MDM/MSP support |
| **Overhead: Study / Training** | `4220` | Annual upskilling, certifications, and mandatory compliance training |
| **Overhead: Licenses (SaaS/M365)** | `4230` | Per-seat M365, Copilot, ERP, and SaaS licenses |
| **Overhead: Company Car / Mobility** | `4240` | Annual mobility/car allowance (e.g., €8,400/yr at €700/mo or €14,400/yr for Director) |

---

## 4. Reporting & Reconciliation Outputs

- **P&L Reconciliation:**
  - `8010` **IC Revenue (Cost Recovery)** = `costBaseAnnual`
  - `8900` **Layer 1 OTP Markup (BEPS 10)** = `otpMarkupAnnual`
  - `4010`–`4240` **Direct Employment, Statutory & Overhead Costs**
- **Balance Sheet Reconciliation:**
  - `1300` **Intercompany Receivable** = `totalChargebackAnnual`
  - `2110` **Accrued Salary Payable** (`4010`)
  - `2120` **Accrued Statutory & CLA (L2–L4)** (`4110` + `4120` + `4130`)
  - `2130` **Accrued Org & Overheads (L5–L6 + OH)** (`4140` + `4150` + `4210`–`4240`)
