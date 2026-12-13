# `OP-FIN-011`: Full Cycle of Intelligence Capital Measurement (Collect → Process → Report → Phase-Out)

**Portfolio Anchor:** `OP-FIN-011` (Intelligence Capital Measurement via **SIDPA**)  
**Rate & GL Anchor:** `OP-FIN-010` (`1,500 hrs/yr` CoS Hourly Rate) · **Governance Cadence:** `OP-ITG-018` (4-Week MIP)

---

## End-to-End Cycle Overview

```
[1. COLLECTION]              [2. PROCESSING]              [3. REPORTING]              [4. PHASE-OUT & MIP]
SIDPA Telemetry +     --->   OP-FIN-010 Rate Engine  ---> Monthly CFO/CAIO     --->   Phase-Out Readout &
4-Field Self-Assess          (Tag A/B/C + AI Costs)       ROI Dashboard               4-Week MIP Action Log
```

---

## 1. Collection (Day 25 → Close `3rd+` + 2 Business Days)
- **Automated Telemetry (`SIDPA`):** Captures AI/Copilot/agent usage, token/compute spend, and task completions per **Entra Agent ID** / **Agent 365** profile.
- **Employee 4-Field Self-Assessment:** Submitted before the `3rd+` monthly close:
  1. Workflow / Agent ID
  2. Gross Hours Freed (on core role tasks only)
  3. Mandatory Reinvestment Tag (`A` Productive Internal, `B` Billable Project, `C` Learning/Admin)
  4. Evidence Link (deliverable, PR, or timesheet entry)
- **Manager / Human Sponsor HITL Gate:** Within 2 business days of close, managers verify Tag `A` against internal deliverables and Tag `B` against approved project timesheets, reclassifying unverified entries to Tag `C`.

---

## 2. Processing (`OP-FIN-010` Rate Engine & GL Reconciliation)
- **Materialization Filter:**
  - **Tag `A` (Productive Internal):** `Approved Hours × OP-FIN-010 CoS Hourly Rate` (Cost Avoidance).
  - **Tag `B` (Billable Project):** `Approved Hours × External Sale Price / IC Chargeback` (Revenue Expansion).
  - **Tag `C` (Learning/Admin):** Strictly **`€0`** financial ROI (retained for adoption metrics only).
- **Net ROI Calculation:** Deducts monthly AI/agent token, API, and governance costs (`SIDPA` / FinOps).
- **GL Tie-Out:** Reconciles directly against `OP-FIN-010` GL codes (`4010`–`4240` Cost Base, `8010` Cost Recovery, `8900` Layer 1 OTP) and the `1,500 productive hrs/yr` capacity ceiling.

---

## 3. Reporting (Monthly CFO & CAIO Pack)
- **Materialized AI ROI Summary:** Net P&L impact by department (Finance, HR, Legal, ICT), separating **Cost Avoidance (`Tag A`)** from **Revenue Expansion (`Tag B`)**.
- **Capacity & Utilization View:** Shows how freed hours were reinvested into 2027 priorities (Continuous Close, Pillar Two, EU ViDA, EU AI Act Annex III) or converted into billable client/subsidiary hours.
- **Adoption vs. Materialization Ratio:** Highlights teams with high Tag `C` (unreinvested) ratios for targeted coaching.

---

## 4. Phase-Out Presentations & Ongoing MIP (`OP-ITG-018`)
- **To Phase-Out Presentations (Phase 0 → Phase 1 Exit):**
  - The Phase 0 diagnostic readout (`Week 3`) feeds the baseline `1,500-hr` CoS rates and initial AI usage into SIDPA.
  - The Phase 1 phase-out presentation (`Week 9`) delivers the first **audited, GL-reconciled Materialized AI ROI** report, proving zero phantom savings and signing off the **Definition of Done (DoD)**.
- **From Phase-Out Presentations (Ongoing 4-Week MIP Cadence):**
  - Every phase-out decision—scaling high-ROI workflows, reallocating freed capacity, or retiring low-ROI agents—flows directly into the **4-week `OP-ITG-018` MIP** backlog for continuous truth production.

---

## 5. Time-Writing vs. Non-Time-Writing Departments

| Dimension | Time-Writing Departments *(ICT, Consulting, Legal)* | Non-Time-Writing Departments *(Finance, HR, Payroll, Admin)* |
| :--- | :--- | :--- |
| **Existing Baseline** | Already log hours against project/client/subsidiary codes. | Operate on **deadlines, SLAs, and fixed headcount** (no timesheets). |
| **Primary ROI Type** | **`Tag B` (Revenue Expansion)** & **`Tag A` (Project Cost Avoidance)**. | **`Tag A` (Cost Avoidance & Headcount Scaling)**. |
| **How Freed Time Is Verified** | **Timesheet & Invoice Tie-Out:** Freed hours show up as incremental billable hours on client or intercompany subsidiary invoices (`1300`). | **Throughput & Headcount Proof:** Freed hours show up as absorbed 2027 workloads (e.g., `23rd → 3rd+` Continuous Close, Pillar Two, EU ViDA) **without adding FTEs or temp contractors**. |
| **Evidence in Self-Assessment** | Project code + approved timesheet entry. | Link to completed deliverable, close checklist, or retired manual bottleneck. |
| **Rate Applied** | **External Sale Price** (e.g., `€191.38/hr`) or **IC Chargeback Rate**. | **`OP-FIN-010` CoS Hourly Rate** (e.g., `€95.69/hr`). |
