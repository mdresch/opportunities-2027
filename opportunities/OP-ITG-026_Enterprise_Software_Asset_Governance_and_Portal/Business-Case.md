---
pmbok_edition: "PMBOK 8"
pmbok_process_group: "Initiating"
pmbok_process: "Benefits & Commercial Viability (Stage 3 Business Case)"
lifecycle_stage: "Stage 3 (Commercial Viability & Options Analysis)"
opportunity_id: "OP-ITG-026"
execution_track: "Track B — Platform-Backed Advisory & Governance Solution"
requires_human_approval: "true"
approval_status: "PENDING_DIRECTOR_SIGNOFF"
linked_hypotheses: "HYP-2027-026A (Formulated), HYP-2027-026B (Formulated)"
primary_source: "Portfolio Inventory & Market Analysis 2027"
date: "2026-11-29"
owner: "Menno Drescher (Director, CBa Consult)"
---

# Stage 3 Business Case — `OP-ITG-026`: Enterprise Software Asset Governance & Self-Service Portal

> **Governance SSOT:** Governed by [Tailored-Hybrid-SIDPA-Governance.md](../../docs/governance/Tailored-Hybrid-SIDPA-Governance.md) and aligned to [inventory-of-ideas.md](../../inventory-of-ideas.md).  
> **Companion Solution SSOT:** Sits as the solution-oriented counterpart to [OP-ITG-002 (CASB/SIEM Monitoring)](../OP-ITG-002_ICT_Governance_Maturity_Assessment_Multi/Ideation-Document.md) and connects with [OP-SCM-003 (Procurement Readiness)](../OP-SCM-003_Procurement_Readiness_Assessment_Portal/Ideation-Document.md).

---

## 1. Executive Summary

| Dimension | Portfolio & Commercial Baseline |
| :--- | :--- |
| **Opportunity ID & Title** | `OP-ITG-026` — Enterprise Software Asset Governance & Employee Self-Service Portal |
| **Pillar & Category** | 6. IT and Technology · Platform-Backed Architecture / Advisory · Medium & Large |
| **Signature Toolkit** | Management Consulting & Digital Transformation |
| **Time Horizon & Effort** | 6–10 wks (6–8 hrs/wk) · Medium–High Effort (3–4 wks Tier 1; 6–8 wks Tier 2) |
| **Expected Capital Envelope** | €6,000–€16,000+ (Tier 1 €2,500–€5,000; Tier 2 €6,000–€16,000+; `$0` CBa cash outlay) |
| **Target Quarter & Status** | Q2–Q3 2027 · `Idea` (`Active Pilots = 0`; solution architecture drafted, pilot pending) |

---

## 2. Business Need & Cost of Inaction

Over 60% of enterprise software is shadow IT—initiated by professionals on company credit cards or personal accounts under petty-cash expense limits:

- **Cost of Inaction:**
  1. *Unmanaged Licensing Spend:* 15%–30% wasted SaaS expenditure on duplicate, retail-priced, and abandoned seats.
  2. *Security & Compliance Violations:* Unvetted SaaS agreements breach GDPR, DORA Article 28, and SOC 2 data protection controls.
  3. *Employee Offboarding Data Leaks:* Exiting employees retain access to rogue web applications unmanaged by corporate SSO.
- **Commercial Value Proposition:** Rather than punitive blocking (which employees circumvent), `OP-ITG-026` provides the constructive alternative: an internal Employee Self-Service Portal with a 3-tier pre-approved catalog, automated corporate procurement, and a rapid 5-day compliance intake gate for new software requests.

---

## 3. Strategic Options Analysis (BABOK v3 Aligned)

| Option | Description | Capital & Effort | Pros | Cons / Risks | Recommendation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Option 1: Punitive IT Blocking Only** | Deploy CASB (`OP-ITG-002`) and block rogue URLs without providing a portal. | `$0` / Low | Fast initial block. | High employee friction; encourages mobile tethering & shadow IT workarounds. | **Reject** |
| **Option 2: Solution-Oriented Self-Service Portal** | Deploy employee self-service portal, catalog taxonomy, procurement billing, and new software intake gate. | `$0` CBa cash / 6–8 hrs/wk | Eliminates root cause of shadow IT; saves 15–28% SaaS spend; aligns with DORA/GDPR. | Requires cross-functional alignment between IT, Procurement, and Security. | **Recommended** |
| **Option 3: Resell Proprietary ITAM SaaS** | Resell third-party ITAM/SaaS management software (Zylo, Torii, BetterCloud). | High partner fees / High | Vendor software platform. | Violates CBa Consult's vendor-neutral advisory independence; high license overhead. | **Reject** |

---

## 4. Commercial Packaging, $0 Working-Capital Model & Compounding Path

- **Working-Capital Discipline:** `$0` third-party software outlay. Built inside the client’s existing M365 (SharePoint/Power Apps) or ITSM infrastructure (ServiceNow, Jira Service Management).
- **Two-Tier Commercial Packaging:**
  - **Tier 1 (Phase 0 Pilot Wedge — €2,500–€5,000 · 3–4 wks):** Shadow IT Expense & Account Audit, 3-Tier Catalog Taxonomy, and Portal Architecture Blueprint.
  - **Tier 2 (Full Implementation — €6,000–€16,000+ · 6–10 wks):** Production Self-Service Portal Rollout, 3-Lane Governance Gate, and Concur/Expensify expense policy lock.
- **Compounding Path:**
  - Pairs with `OP-ITG-002` (CASB/SIEM telemetry) to verify shadow IT reduction.
  - Feeds into `OP-ITG-018` (Managed Intelligence Provider) for ongoing monthly SaaS seat reclamation and vendor risk reviews (**€2,500–€5,500/month**).

---

## 5. Risk Register & Compensating Controls

| Risk ID | Risk Description | Likelihood / Impact | Compensating Control |
| :--- | :--- | :--- | :--- |
| **R-01** | Line-of-business employees resist using the portal and continue expensing SaaS on credit cards. | Medium / High | Enforce hard credit-card expense policy locks in Concur/Expensify requiring a Portal Request ID for software reimbursement. |
| **R-02** | New software intake reviews stall due to slow Legal or Privacy response. | High / Medium | Implement hard 5-business-day review SLAs with automated escalation triggers across IT, Privacy, and Procurement lanes. |
| **R-03** | Client requests 24/7 IT helpdesk support under advisory scope. | Medium / Medium | Explicit negative scope boundary: CBa Consult designs the architecture, workflows, and catalog taxonomy; client IT staff operates the daily portal desk. |

---

## 6. Stage 4 (G4) Pre-Pilot Gate & Director Adjudication

| Gate Criterion | Required Evidence for G4 Approval | Current Status |
| :--- | :--- | :--- |
| **Stage 1b Capability Locked** | [Ideation-Document.md](Ideation-Document.md) complete with 3-tier catalog and intake workflow | Complete |
| **Stage 2 Hypotheses Registered** | Formulate `HYP-2027-026A/B` in [Hypothesis-Register.md](../../docs/registers/Hypothesis-Register.md) | `PENDING` |
| **First Paid Pilot SOW** | Qualified CIO/CPO sponsor commitment for €2,500–€5,000 Phase 0 sprint | `PENDING` |
| **Director Adjudication (`G4`)** | Formal sign-off by Menno Drescher to promote `OP-ITG-026` from `Idea` to `Pilot` | `PENDING_DIRECTOR_SIGNOFF` |
