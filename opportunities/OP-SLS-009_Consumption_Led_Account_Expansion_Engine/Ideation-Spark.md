# Ideation Spark — `OP-SLS-009`: Consumption-Led Account Expansion Engine (Fabric IQ + CRM)

**Status:** 🔥 Spark — sourced from Microsoft *The Frontier Sales Leader* Use Case 03  
**Tier:** Tier B — Growth *(B2B SaaS / consumption expansion analytics)*  
**Strategic Asset:** 2. Organizational Intelligence *(bridges 1. Financial Truth)*  
**Functional Area:** 5. Sales · **Signature Toolkit:** Digital Transformation / Corporate Strategy  
**Category:** Analytics / Diagnostic Pack · **Size:** Medium & Large  
**Source:** [inventory-of-ideas.md §5](../../inventory-of-ideas.md) · [Microsoft-Frontier-Sales-Leader-eBook-Sales-Map.md](../../docs/crosswalk/Microsoft-Frontier-Sales-Leader-eBook-Sales-Map.md)

---

## Positioning

> For **Chief Customer Officers (CCOs), VPs of Customer Success, and Account Expansion Leads in B2B SaaS and cloud models** who struggle to **identify early cross-sell and up-sell growth signals spread across disparate product usage databases**, the **Consumption-Led Account Expansion Engine** connects **Microsoft Fabric IQ telemetry with CRM deal history** to automatically identify accounts matching high-growth customer patterns and generate **1-page targeted expansion playbooks on the first of every month**.

---

## What it is

A productized intelligence workflow that operationalizes product-led expansion by mining enterprise telemetry:
1. **Fabric IQ Telemetry Pattern Matching:** Reads year-over-year product consumption curves, API call volume, active user growth, and license utilization in Microsoft Fabric IQ.
2. **Expansion Account Identification (Use Case 03):** Matches current client usage curves against the historical signatures of accounts that doubled their spend in previous cycles.
3. **Automated Expansion Playbooks:** Generates ranked candidate accounts with clear rationales, identifying target expansion modules, key customer stakeholders, and recommended introductory outreach plays.

---

## 7 Pivotal Questions

1. **Buyer & 2027 Trigger** — CCOs, VPs of Customer Success, VP Sales, Heads of Account Management. In 2027, net retention rate (NRR) and efficient expansion within existing accounts are 3–5x cheaper than acquiring net-new logos.
2. **The Wedge (Pain)** — Product usage data sits trapped in data lakes/Fabric, while sellers look only at CRM renewal dates—missing predictable expansion windows until months after product adoption surges.
3. **Deliverable & Existing IP** — Fabric IQ consumption query patterns, CRM account matching logic, automated 1-page Expansion Brief template in Word/PDF, and monthly scheduled execution flow. Primary skills: *Fabric IQ / KQL, data modeling, B2B SaaS expansion strategy, prompt automation*.
4. **Sweat-Equity Feasibility** — 6–8 wks (8–10 hrs/wk), Medium effort, \$0 initial working capital. Expected capital/fee range: €3,500–€9,500.
5. **Outcome & Proof** — Uncovers 20–30% more qualified expansion pipeline from existing customer accounts; cuts expansion research time from days to minutes per account.
6. **Boundaries & Risk** — Base pattern matching strictly on hard consumption telemetry and CRM history (eBook constraint); never hallucinate buying intent from company size or industry alone.
7. **Compounding / Scale Path** — Bridges `OP-DTX-005` (Fabric IQ / FinOps) into commercial revenue operations and `OP-FIN-010` (Contract Rate Engine).

---

## Effort, Capital & Timeline

| Time Horizon | Effort | Expected Capital | Target Qtr |
| :--- | :--- | :--- | :--- |
| 6–8 wks (8–10 hrs/wk) | Medium | €3,500–€9,500 | Q2–Q3 2027 |

---

## Market Validation & Source Notes

🟢 Directly operationalizes Microsoft *The Frontier Sales Leader* Use Case 03: "Use verified consumption and CRM data to identify expansion opportunities and explain why each account should be prioritized" (p. 15).

---

## Related Opportunities

`OP-DTX-005` (Microsoft IQ & Copilot Studio FinOps) · `OP-SLS-002` (Sales operations framework) · `OP-OPS-003` (Quote-to-Cash Diagnostic) · `OP-FIN-010` (Rate Engine Reconciliation)

---

## Next Steps (Tier 2 → Pilot Gate)

- [ ] Define the Fabric IQ consumption metric schema (MAU velocity, capacity threshold triggers, consumption inflection points).
- [ ] Build the 1-page Expansion Brief Word/PDF layout template (spend signals, expansion play, stakeholders, first move).
- [ ] Connect with `OP-DTX-005` to bundle platform FinOps setup with commercial expansion scoping.
