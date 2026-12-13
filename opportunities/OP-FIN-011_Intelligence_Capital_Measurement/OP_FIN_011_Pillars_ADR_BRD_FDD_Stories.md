# `OP-FIN-011` — 5 Pillars: ADR, BRD, FDD & User Stories

**Opportunity:** `OP-FIN-011` — Intelligence Capital Measurement Framework (SIDPA)  
**Anchor:** `OP-FIN-010` (`1,500 hrs/yr` CoS Rate Engine) · `OP-ITG-018` (4-Week MIP)

---

## Pillar 1: Audited Rate & Capacity Baseline (`OP-FIN-010` Anchor)

### ADR-001: Use `OP-FIN-010` 1,500-Hr CoS & 50% Margin Sale Price
- **Context:** AI business cases often use arbitrary salary multipliers, causing CFOs to reject ROI claims.
- **Decision:** All `OP-FIN-011` valuations must use the `OP-FIN-010` **1,500 productive hrs/yr CoS Hourly Rate** (internal) and **50% margin External Sale Price** (billable), explicitly separated from IFRS statutory accounting.
- **Consequences:** 100% alignment with Finance/GL (`4010`–`4240`, `8010`, `8900`); zero phantom rate inflation.

### BRD-001: Business Requirements
- **Objective:** Establish a single, CFO-approved hourly rate table per role (Finance, HR, Legal, ICT).
- **Success Criteria:** Every in-scope role maps to an `OP-FIN-010` CoS Hourly Rate and External Sale Price.

### FDD-001: Functional Design
- **Inputs:** Role ID, Base Gross Salary, Layers 1–7, Direct Overheads (`statutoryRateEngine.ts`).
- **Processing:** `CoS = Total Chargeback / (1,500 × FTE)`; `Sale Price = CoS / (1 - 0.50)`.
- **Outputs:** Role Rate Card (`Sample_Rate_Card_2027.xlsx` / `/rate-engine`).

### User Stories (Pillar 1)
- **US-1.1:** *As a Group CFO*, I want AI time savings valued at our audited 1,500-hr CoS Hourly Rate, *so that* AI ROI ties directly to our P&L and GL.
- **US-1.2:** *As a Controller*, I want a clear boundary between management FinOps scoring and IFRS valuation, *so that* statutory audits remain clean.

---

## Pillar 2: The Materialization Rule (Zero Phantom Savings)

### ADR-002: Enforce Tag `A` / `B` / `C` Materialization Filter
- **Context:** "Hours saved" do not hit the P&L if employees spend freed time on idle or non-billable admin.
- **Decision:** Only **Tag `A` (Productive Internal Work)** and **Tag `B` (Billable Project Hours)** count as financial ROI; **Tag `C` (Learning/Admin)** is strictly **`€0`**.
- **Consequences:** Conservative, audit-defensible ROI; eliminates inflated soft-savings decks.

### BRD-002: Business Requirements
- **Objective:** Prevent unmaterialized AI time savings from being reported as financial ROI.
- **Success Criteria:** 100% of reported AI hours carry a mandatory `A`, `B`, or `C` tag.

### FDD-002: Functional Design
- **Inputs:** `grossHoursFreed`, `reinvestmentTag` (`A` | `B` | `C`), `aiMonthlyCost`.
- **Processing:** `GrossROI = (TagA_Hrs × CoS) + (TagB_Hrs × SalePrice) + (TagC_Hrs × 0)`; `NetROI = GrossROI − aiMonthlyCost`.
- **Outputs:** Monthly Materialized AI ROI summary per department.

### User Stories (Pillar 2)
- **US-2.1:** *As a CAIO*, I want Tag `C` hours tracked for adoption but valued at `€0` in ROI, *so that* the CFO trusts our AI business case.

---

## Pillar 3: Dual-Track Verification (Time-Writing vs. Non-Time-Writing)

### ADR-003: Separate Verification for Time-Writing vs. Non-Time-Writing Teams
- **Context:** ICT/Consulting/Legal write timesheets; Finance/HR/Payroll/Admin do not.
- **Decision:** Verify `Tag B` via **timesheets & IC invoices (`1300`)** for time-writing teams, and verify `Tag A` via **deliverable/throughput proofs** (e.g., `23rd → 3rd+` close, flat headcount) for non-time-writing teams.
- **Consequences:** Zero unnecessary timesheet bureaucracy for Finance/HR.

### BRD-003: Business Requirements
- **Objective:** Support both project-based and SLA/deadline-based departments in one framework.
- **Success Criteria:** Both department types complete monthly verification without new time-tracking tools.

### FDD-003: Functional Design
- **Inputs:** Timesheet project code (Time-Writing) OR Deliverable/Close checklist link (Non-Time-Writing).
- **Processing:** Route `Tag B` to timesheet tie-out; route `Tag A` to deliverable/throughput verification.
- **Outputs:** Verified `Tag A` and `Tag B` hour totals per department.

### User Stories (Pillar 3)
- **US-3.1:** *As a Finance Manager*, I want to verify AI savings via completed close deliverables rather than daily timesheets, *so that* my team isn't burdened by time-tracking.
- **US-3.2:** *As an ICT Lead*, I want freed hours linked to billable project codes, *so that* incremental revenue is visible on intercompany invoices.

---

## Pillar 4: Human-in-the-Loop Self-Assessment (`SIDPA → MIP`)

### ADR-004: 5-Minute Monthly Self-Assessment + Manager HITL Gate
- **Context:** Automated telemetry (`SIDPA`) shows AI usage, but only humans know how freed time was reinvested.
- **Decision:** Require a monthly 4-field employee self-assessment before `3rd+` close, with Manager HITL sign-off within 2 business days, feeding the 4-week `OP-ITG-018` MIP review.
- **Consequences:** High accountability with minimal administrative overhead.

### BRD-004: Business Requirements
- **Objective:** Capture and validate reinvestment tags every month before executive reporting.
- **Success Criteria:** ≥90% on-time submission and 100% manager HITL sign-off before MIP review.

### FDD-004: Functional Design
- **Inputs:** `agentId`, `grossHoursFreed`, `reinvestmentTag`, `evidenceUrl`, `managerApproval`.
- **Processing:** Unapproved entries default to `Tag C` (`€0`) at close cut-off.
- **Outputs:** Approved monthly dataset for the 4-week MIP dashboard.

### User Stories (Pillar 4)
- **US-4.1:** *As an Employee*, I want a 5-minute monthly form to log my AI time savings and link my deliverable, *so that* my productivity gains are recognized.
- **US-4.2:** *As a Manager*, I want to approve or reclassify my team's Tag `A`/`B` entries in 2 clicks, *so that* only verified ROI reaches the CFO.

---

## Pillar 5: Zero-Capex Authority & Tier A Conversion (`$0` Working Capital)

### ADR-005: Tier D Monograph + Scorecard Only (No Platform Build in 2027)
- **Context:** Building a custom SIDPA clearinghouse platform violates the `$0` working-capital guardrail.
- **Decision:** Package `OP-FIN-011` as **Option A** (10–15p Monograph + 1-Page CFO Scorecard) in Q3–Q4 2027 to drive inbound Tier A leads (`OP-FIN-010`, `OP-ITG-014`, `OP-ITG-013`, `OP-ITG-018`).
- **Consequences:** `$0` capex risk; immediate thought-leadership authority.

### BRD-005: Business Requirements
- **Objective:** Monetize existing SIDPA IP as a zero-capex executive door-opener.
- **Success Criteria:** Monograph + Scorecard published in Q3–Q4 2027; inbound CFO/CAIO leads routed to Tier A.

### FDD-005: Functional Design
- **Inputs:** Existing SIDPA manuscript + `OP-FIN-010` / `OP-FIN-011` worked examples.
- **Processing:** Editorial packaging into Markdown/PDF/PPTX deliverables.
- **Outputs:** Published Monograph, 1-Page Scorecard, and Kickoff/Phase-Out packs.

### User Stories (Pillar 5)
- **US-5.1:** *As the CBa Consult Director*, I want `OP-FIN-011` packaged with `$0` capex, *so that* it generates Tier A pipeline without engineering overhead.
