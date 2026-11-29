---
pmbok_edition: "PMBOK 8"
pmbok_process_group: "Initiating"
pmbok_process: "Opportunity Framing & Competitive/IP Research (Stage 1b Ideation)"
lifecycle_stage: "Stage 1b (Tier 2 Ideation & Capability Framing)"
opportunity_id: "OP-ITG-002"
title: "CASB, SIEM & Shadow IT Runtime Monitoring Assessment"
execution_track: "Track B (Platform-Backed Monitoring & Assessment)"
linked_hypotheses: "HYP-2027-ITG02 (Formulated)"
primary_source: "ADPA ICT Governance Framework/ICT Governance Docs version Draft/Ideation_Document_4c04f981.docx"
date: "2026-11-29"
owner: "Menno Drescher (Director, CBa Consult)"
requires_human_approval: "true"
approval_status: "PENDING_DIRECTOR_SIGNOFF"
---

# Stage 1b Ideation Document — `OP-ITG-002`: CASB, SIEM & Shadow IT Runtime Monitoring Assessment

> **Governance SSOT:** Governed by [Tailored-Hybrid-SIDPA-Governance.md](../../docs/governance/Tailored-Hybrid-SIDPA-Governance.md) and cataloged in [inventory-of-ideas.md](../../inventory-of-ideas.md).  
> **Strategic Relationship:** `OP-ITG-002` is the **detection and technical monitoring layer** (CASB, SIEM, network/account telemetry) that surfaces the 60%+ shadow IT reality. Its constructive resolution is delivered through the companion solution workspace **[`OP-ITG-026`](../OP-ITG-026_Enterprise_Software_Asset_Governance_and_Portal/Ideation-Document.md)** (Employee Self-Service Software Portal & Asset Governance).

---

## 1. Problem Context & 2027 Market Trigger

Enterprise leadership signals that **over 60% of active software and web services are not procured by corporate IT**, but initiated directly by departmental professionals using corporate credit cards, personal accounts, or unapproved browser web apps. 

Without continuous runtime telemetry across corporate networks, identity accounts, and managed endpoints, leadership faces critical blind spots:
1. **Unmonitored Data Exfiltration:** Employees pasting proprietary source code, financial projections, or customer PII into unvetted consumer SaaS and public AI tools.
2. **Identity & OAuth Account Hijacking:** Unvetted third-party apps requesting `read_all_mail` or `offline_access` OAuth permissions via corporate Entra ID / Google Workspace accounts without admin review.
3. **Regulatory Non-Compliance:** Unmapped third-party software breaches mandatory ICT third-party supply-chain auditability under **DORA Article 28**, **NIS2**, and **GDPR Article 28** sub-processor rules.
4. **Target Economic Buyers:** Chief Information Security Officers (CISOs), Chief Information Officers (CIOs), and Heads of IT Infrastructure / SecOps.

---

## 2. Dedicated Tooling & Runtime Monitoring Architecture

`OP-ITG-002` leverages the client’s existing security and telemetry stack to deploy and tune continuous operational monitoring across three critical vectors:

```
                  CONTINUOUS RUNTIME TELEMETRY VECTORS
                                   │
      ┌────────────────────────────┼────────────────────────────┐
      ▼                            ▼                            ▼
[1. Network & Egress]    [2. Identity & Accounts]     [3. Company Assets & EDR]
• Next-Gen Firewall / SWG • Entra ID / Okta Sign-ins  • Defender for Endpoint / EDR
• DNS Query Logs          • OAuth App Consent Grants  • Intune Managed Compliance
• CASB API Connectors     • Service Account Anomalies • Unmanaged BYOD Discovery
      │                            │                            │
      └────────────────────────────┼────────────────────────────┘
                                   ▼
                    [CASB & SIEM AGGREGATION LAYER]
             • Microsoft Defender for Cloud Apps / Netskope
             • Microsoft Sentinel / Splunk / Elastic SIEM
                                   │
                                   ▼
            [EXECUTIVE SHADOW IT & RUNTIME AUDIT REGISTER]
        • Quantitative baseline of all active shadow web apps
        • High-risk OAuth permissions & data leakage vectors
        • Direct remediation pipeline into OP-ITG-026 Portal
```

### The 4 Core Technical Workstreams
1. **Cloud Access Security Broker (CASB) Implementation & Tuning:**
   - Deploying and configuring CASB engines (Microsoft Defender for Cloud Apps, Netskope, Zscaler, or Cloudflare Zero Trust).
   - Ingesting proxy, firewall, and Secure Web Gateway (SWG) logs to discover all cloud services in use across the enterprise.
   - Categorizing cloud applications into **Sanctioned**, **Monitored**, and **Prohibited**.
2. **SIEM Telemetry & Threat Detection Rules (Sentinel / Splunk):**
   - Ingesting Entra ID / Okta sign-in logs, non-interactive service account authentications, and anomalous location tokens into Microsoft Sentinel or Splunk.
   - Crafting automated alert rules for: (1) First-time user consent to unvetted multi-tenant OAuth applications, (2) High-volume outbound data transfers to unclassified cloud storage, (3) Credential usage outside corporate IP/conditional access boundaries.
3. **Endpoint & Asset Telemetry (EDR / Intune):**
   - Telemetry from Microsoft Defender for Endpoint / CrowdStrike detecting unapproved local executable installations, browser extensions, and developer tools.
4. **The Shadow IT Reality Register:**
   - Transforming raw SIEM/CASB alerts into an executive, actionable register quantifying: total distinct SaaS tools active, estimated headcount utilizing unvetted apps, recurring credit-card expense leakage, and regulatory exposure scores.

---

## 3. Pilot vs. Tier A Deliverables Catalog

| Engagement Tier | Duration & Effort | Investment Anchor | Client Deliverables |
| :--- | :--- | :--- | :--- |
| **Phase 0: Runtime Shadow IT Baseline Sprint** | 3–4 weeks<br>(6–8 hrs/wk) | **€3,500 – €6,500** | • CASB discovery ingestion & initial firewall/proxy log parsing.<br>• Shadow IT Reality Report: Inventory of all unsanctioned SaaS & AI apps active.<br>• Top-10 P0 Data Leakage & High-Risk OAuth Grant Matrix.<br>• Handoff roadmap to `OP-ITG-026` Self-Service Portal. |
| **Tier A: Full CASB, SIEM & Runtime Monitoring Implementation** | 8–12 weeks<br>(10–14 hrs/wk) | **€8,000 – €18,000+** | • Production CASB policy enforcement (automated blocking of high-risk apps).<br>• Custom Microsoft Sentinel / Splunk analytic rules and hunting workbooks.<br>• Conditional Access & Entra ID OAuth application governance lock.<br>• Operational SecOps runbooks for ongoing continuous monitoring. |
| **Ongoing Retainer (`OP-ITG-018` MIP)** | Monthly | **€2,500 – €5,500 / mo** | Monthly SIEM/CASB drift audit, new shadow IT detection review, and quarterly third-party risk attestation. |

---

## 4. Complementary Handoff: `OP-ITG-002` ➔ `OP-ITG-026`

- **Detection without Solution Breeds Friction:** If IT simply blocks shadow apps discovered via CASB/SIEM without providing a constructive alternative, employees circumvent controls (using personal phones, tethering, or unmanaged devices).
- **The Closed Governance Loop:**
  1. `OP-ITG-002` detects unapproved apps and measures the 60% shadow IT footprint via CASB and SIEM.
  2. Findings feed directly into **`OP-ITG-026`**, where high-demand tools are vetted and made available inside the **Employee Self-Service Software Portal**, paid through company procurement with automated updates and governance.
