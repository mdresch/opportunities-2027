# 7-Layer Statutory Rate Engine & Layer 1 OECD BEPS Action 10 OTP Logic

**Module:** `src/engines/statutoryRateEngine.ts`  
**API Endpoint:** `POST /api/engines/statutory-rate` (wired in `server.ts`)  
**Portfolio Alignment:** `OP-FIN-010` / `OP-FIN-009` (*Financial Truth*) & `OP-ITG-013` (*Digital Labor Unit Economics*)

---

## 1. Purpose
The **7-Layer Statutory Rate Engine** computes an audit-ready **Employment Cost of Sales (CoS) Hourly Rate** and **Operational Transfer Pricing (OTP)** intercompany chargeback for any employee or role. It replaces manual end-of-month spreadsheet reconciliations with a deterministic, real-time calculation aligned to:
- **1,500 productive hours/year** baseline (scaled by FTE)
- **4-4-5 fiscal calendar** quarterly accrual schedule (4-week, 4-week, 5-week quarters)
- **Layer 1 OECD BEPS Action 10** arm's-length cost-plus markup

---

## 2. The 7 Layers & Direct Overheads

1. **Layer 1 — OTP Global (`otpGlobalMarkupRate`):** OECD BEPS Action 10 intercompany cost-plus markup applied to the fully loaded cost base.
2. **Layer 2 — Country (`countryStatutoryRate`):** Statutory employer social security, payroll taxes, and local labor law load.
3. **Layer 3 — Sector (`sectorPremiumRate`):** Industry-specific risk and insurance premiums.
4. **Layer 4 — CLA / CAO (`claLoadRate`):** Collective Labor Agreement wage scales, holiday allowances, and overtime rules.
5. **Layer 5 — Entity (`entityId`, `entityOverheadRate`):** Legal employing entity overhead.
6. **Layer 6 — Department (`departmentId`, `departmentAllocationRate`):** Cost center allocation.
7. **Layer 7 — Employment Contract (`contractType`, `fte`):** `indefinite`, `fixed`, or `part-time`, scaling the 1,500-hour productive baseline.

**Direct Overhead Mark-Ups:**
- `laptopAnnual`: Amortized endpoint hardware, peripherals, and MDM/MSP support.
- `studyAnnual`: Annual upskilling, certifications, and mandatory compliance training.
- `licensesAnnual`: Per-seat SaaS, M365, Copilot, and ERP licenses.

---

## 3. Core Formula

$$\text{Employment CoS Hourly Rate} = \frac{\text{Cost Base} + \text{OTP Global Markup}}{1,500 \times \text{FTE}}$$

Where:
$$\text{Cost Base} = \text{Base Gross Salary} + \text{Layers 2–6 Load} + \text{Direct Overheads}$$

---

## 4. Usage

### Programmatic (TypeScript)
```ts
import { calculateStatutoryRateAndOtp } from './src/engines/statutoryRateEngine';

const result = calculateStatutoryRateAndOtp({
  employeeId: 'EMP-001',
  roleTitle: 'Senior Cloud Architect',
  baseGrossSalaryAnnual: 85000,
  layers: {
    otpGlobalMarkupRate: 0.08,
    countryStatutoryRate: 0.22,
    sectorPremiumRate: 0.02,
    claLoadRate: 0.08,
    entityId: 'NL-BV-01',
    entityOverheadRate: 0.05,
    departmentId: 'CC-IT-100',
    departmentAllocationRate: 0.03,
    contractType: 'indefinite',
    fte: 1.0,
  },
  overheads: {
    laptopAnnual: 1200,
    studyAnnual: 2500,
    licensesAnnual: 1800,
  },
});
```

### HTTP API (`POST /api/engines/statutory-rate`)
Send the same JSON payload to `POST /api/engines/statutory-rate` to receive `costBaseAnnual`, `otpMarkupAnnual`, `totalChargebackAnnual`, `cosHourlyRate`, `quarterly445Accruals`, and the full `breakdown` array.
