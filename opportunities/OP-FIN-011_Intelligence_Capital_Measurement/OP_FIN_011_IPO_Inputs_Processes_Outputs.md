# `OP-FIN-011`: Inputs, Processes & Output Deliverables (IPO)

**Offering:** AI Intelligence Capital Measurement (SIDPA)  
**Companion Anchors:** `OP-FIN-010` (`1,500 hrs/yr` CoS Rate Engine) · `OP-ITG-018` (4-Week MIP)

---

## 1. Inputs

| Input Category | Source | Frequency | Key Fields |
| :--- | :--- | :--- | :--- |
| **Audited Role Rates** | `OP-FIN-010` (`statutoryRateEngine.ts` / `Sample_Rate_Card_2027.xlsx`) | Annual / On-change | `cosHourlyRate` (`1,500 hrs/yr`), `externalSalePriceHourly` (50% margin) |
| **AI / Agent Telemetry** | `SIDPA` / Agent 365 / Entra Agent ID | Continuous / Monthly | `agentId`, token/API/governance cost (`aiMonthlyCost`), task completions |
| **Employee SI Self-Assessment** | 4-Field Monthly Form (`Employee_SI_Self_Assessment_Instructions.md`) | Monthly (by `3rd+` close) | `agentId`, `grossHoursFreed`, `reinvestmentTag` (`A` \| `B` \| `C`), `evidenceUrl` |
| **Verification & Timesheets** | ERP Timesheets (Time-Writing) or Close/Deliverable Checklists (Non-Time-Writing) | Monthly (`3rd+` + 2 days) | Project/IC code (`1300`) or completed deliverable link + **Manager HITL Sign-Off** |

---

## 2. Processes

1. **Rate & Baseline Mapping (Phase 0):**
   Map each in-scope role (Finance, HR, Legal, ICT) to its `OP-FIN-010` **1,500-hr CoS Hourly Rate** and **External Sale Price**.
2. **Collection & Manager HITL Gate (Monthly):**
   Collect 4-field employee SI self-assessments before the `3rd+` monthly close; managers approve `Tag A` (Productive) and `Tag B` (Billable) within 2 business days. Unapproved entries automatically default to `Tag C` (`€0`).
3. **Materialization & ROI Calculation (`calculateMaterializedAiRoi`):**
   - `Tag A Value = TagA_Hrs × cosHourlyRate` (Cost Avoidance)
   - `Tag B Value = TagB_Hrs × externalSalePriceHourly` (Revenue Expansion)
   - `Tag C Value = €0` (Excluded from financial ROI)
   - `Net Materialized ROI = (Tag A Value + Tag B Value) − aiMonthlyCost`
4. **4-Week MIP Governance (`OP-ITG-018`):**
   CFO & CAIO review materialized vs. unmaterialized capacity every 4 weeks, scaling high-ROI workflows and retiring low-ROI agents.

---

## 3. Output Deliverables

| Deliverable | Format | Audience | File |
| :--- | :--- | :--- | :--- |
| **Executive One-Pager** | Markdown | CFO, CAIO, Board | [One_Pager_OP_FIN_011_Intelligence_Capital_ROI.md](One_Pager_OP_FIN_011_Intelligence_Capital_ROI.md) |
| **ROI Methodology & DoD** | Markdown | CFO, Controller, CAIO | [Intelligence_Capital_ROI_Methodology.md](Intelligence_Capital_ROI_Methodology.md) |
| **Full Measurement Cycle** | Markdown | PMO, Finance, ICT | [Full_Cycle_Intelligence_Capital_Measurement.md](Full_Cycle_Intelligence_Capital_Measurement.md) |
| **Employee & Manager Guide** | Markdown | All Staff & Managers | [Employee_SI_Self_Assessment_Instructions.md](Employee_SI_Self_Assessment_Instructions.md) |
| **5-Pillar ADR/BRD/FDD/Stories** | Markdown | Architecture & Delivery | [OP_FIN_011_Pillars_ADR_BRD_FDD_Stories.md](OP_FIN_011_Pillars_ADR_BRD_FDD_Stories.md) |
| **Executive Kickoff Deck** | PowerPoint (`.pptx`) | CFO, CIO, CAIO | [Intelligence_Capital_Kickoff_2027.pptx](Intelligence_Capital_Kickoff_2027.pptx) |
| **Formula-Driven ROI Model** | Excel (`.xlsx`) | CFO, Controller, PMO | [OP_FIN_011_Intelligence_Capital_ROI_Model.xlsx](OP_FIN_011_Intelligence_Capital_ROI_Model.xlsx) |
| **Live ROI Simulator** | Web UI (`/rate-engine`) | CFO, CAIO, Managers | [StatutoryRateCalculator.tsx](../../src/components/StatutoryRateCalculator.tsx) |
