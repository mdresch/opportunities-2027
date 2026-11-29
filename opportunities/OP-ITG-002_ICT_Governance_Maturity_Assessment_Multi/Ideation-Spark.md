# Ideation Spark — `OP-ITG-002`: CASB, SIEM & Shadow IT Runtime Monitoring Assessment

**Status:** 🔥 Spark — Workspace updated · Stage 1b CASB & SIEM Runtime Monitoring Specification Complete  
**Tier:** B — Core & Specialty Backlog *(Technical Monitoring counterpart to `OP-ITG-026` Self-Service Portal)*  
**Strategic Asset:** 4. Evidence & Governance · 3. Digital Labor  
**Functional Area:** 6. IT and Technology · **Signature Toolkit:** Management Consulting & SecOps Architecture  
**Category:** Platform-Backed Assessment · **Size:** Medium & Large  
**Source:** [inventory-of-ideas.md](../../inventory-of-ideas.md) · [market-analysis-2027.md](../../market-analysis-2027.md) · [`ICT-Governance-Framework-Application`](https://github.com/CBA-Consult/ICT-Governance-Framework-Application) · Counterpart to [`OP-ITG-026`](../OP-ITG-026_Enterprise_Software_Asset_Governance_and_Portal/Ideation-Spark.md)

---

## 1. Positioning

> For **CISOs, CIOs, and Heads of SecOps** facing **unmonitored shadow IT, data leakage, and unapproved web app sprawl**, **`OP-ITG-002`** is a **platform-backed runtime activity assessment**. It implements and tunes **Cloud Access Security Broker (CASB)**, **SIEM (Microsoft Sentinel / Splunk)**, and network/account telemetry to detect, quantify, and govern operational activities across enterprise networks, company accounts (Entra ID / Okta), and managed endpoints—surfacing the 60%+ shadow IT reality and feeding directly into the **`OP-ITG-026` Employee Self-Service Software Portal** for constructive resolution.

---

## 2. Distinction Between `OP-ITG-002` and `OP-ITG-026`

- **`OP-ITG-002` (Detection & Technical Telemetry SSOT):** Implements CASB (Defender for Cloud Apps, Netskope, Zscaler) and SIEM rules (Sentinel, Splunk) across network logs, corporate accounts, and endpoints to detect runtime shadow IT, anomalous SaaS logins, unauthorized data egress, and unvetted OAuth application grants.
- **`OP-ITG-026` (The Constructive Solution & Portal SSOT):** The employee-facing self-service software portal, pre-approved software catalog, automated procurement billing, ICT patching governance, and rapid intake review gate that eliminates shadow IT.

---

## 3. The 7 Pivotal Questions

1. **Buyer & 2027 Trigger:**  
   - *Primary Buyers:* CISO, CIO, Head of SecOps / IT Infrastructure.  
   - *2027 Triggers:* DORA Article 28 / NIS2 third-party ICT auditability, EU AI Act data exfiltration risk, unmonitored SaaS sprawl, and corporate account takeover risks.
2. **The Wedge (Pain):**  
   - Over 60% of corporate software is unmanaged shadow IT. Organizations have zero real-time visibility into which third-party cloud apps employees paste data into, which OAuth apps hold persistent account tokens, or where corporate credit cards are incurring SaaS liability.
3. **Deliverable & Existing IP:**  
   - CASB policy configuration & proxy/firewall log discovery pipeline.
   - SIEM threat detection rules & hunting workbooks (Microsoft Sentinel / Splunk).
   - Shadow IT Reality Baseline Report (quantifying distinct apps, active users, data risk scores).
   - High-Risk OAuth Application Grant Audit.
   - Remediation blueprint mapped to the `OP-ITG-026` Software Portal.
4. **Sweat-Equity Feasibility:**  
   - 3–4 weeks for Phase 0 Baseline (€3,500–€6,500); 8–12 weeks for Full Implementation (€8,000–€18,000+).  
   - Delivered using the client’s existing E5 / CASB / SIEM licensing ($0 new CBa capital outlay).
5. **Outcome & Proof:**  
   - 100% discovery of all active cloud services and web apps across network and identity accounts.
   - Immediate isolation or remediation of top-10 high-risk OAuth grants and unmonitored data exfiltration channels.
6. **Boundaries & Risk:**  
   - CBa Consult designs the detection architecture, configures CASB/SIEM rules, and produces the executive assessment. CBa Consult does not operate as a 24/7 outsourced SOC/MSSP (maintaining clear non-MSSP boundary).
7. **Compounding & Scale Path:**  
   - Findings feed directly into `OP-ITG-026` for constructive portal resolution.
   - Converts into ongoing `OP-ITG-018` MIP retainers for monthly shadow IT telemetry and compliance drift monitoring.

---

## 4. Related Opportunities

- [`OP-ITG-026`](../OP-ITG-026_Enterprise_Software_Asset_Governance_and_Portal/Ideation-Spark.md) — Enterprise Software Asset Governance & Self-Service Portal (The Solution)
- [`OP-RSK-006`](../OP-RSK-006_DORA_NIS2_Third_Party_ICT_Risk_Governance/Ideation-Spark.md) — DORA / NIS2 Third-Party ICT Supply Chain Risk
- [`OP-ITG-013`](../OP-ITG-013_Enterprise_AI_Agent_Governance/Ideation-Spark.md) — Enterprise AI Agent Governance Assessment (Shadow Agent Detection)
- [`OP-ITG-018`](../OP-ITG-018_Managed_intelligence_provider_retainer/Ideation-Spark.md) — Managed Intelligence Provider (MIP Retainer)
