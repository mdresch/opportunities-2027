---
pmbok_edition: "PMBOK 8"
pmbok_process_group: "Executing"
pmbok_process: "Architecture & Operational Readiness Playbook"
lifecycle_stage: "Stage 3 (Operational Architecture & Playbook)"
opportunity_id: "OP-ITG-024"
execution_track: "Track B — Enterprise / Governance Advisory"
governed_by: "docs/governance/Tailored-Hybrid-SIDPA-Governance.md"
title: "Global 24/7 Follow-the-Sun SOC Mesh & Continuous Monitoring Operating Playbook"
author: "Menno Drescher (Director, CBa Consult)"
date: "2026-11-29"
version: "1.0.0"
---

# Global 24/7 Follow-the-Sun SOC Mesh & Continuous Monitoring Operating Playbook

> **Governance & Scope SSOT:** This playbook governs the operational architecture, regional handoff mechanics, and continuous monitoring controls for **`OP-ITG-024`** (*Global 24/7 SOC Mesh & Continuous Monitoring Architecture Readiness*). 
> **Non-Negotiable Delivery Boundary:** CBa Consult delivers **architecture readiness, trust boundary specifications, RACI matrices, and tabletop verification drills**. CBa Consult **never** operates live shifts, eyes-on-glass monitoring, or managed security services (MSSP). Shift execution is performed by the client's internal security team or contracted MSSPs.

---

## 1. Executive Summary & Production Reference Archetypes

Modern multi-region enterprises, critical infrastructure operators, and defence-alliance programs require continuous 24/7 threat detection and incident response. However, legacy single-location 24/7 SOCs suffer from severe nocturnal analyst fatigue (error rates spike 300% between 02:00 and 06:00), high staff turnover (~35% annually), and fragmented handoffs.

The **Global Follow-the-Sun (FtS) SOC Mesh** eliminates graveyard shifts by passing operational command across three regional daytime nodes spaced approximately 8 hours apart.

### Production Reference Archetypes

| Archetype / Leader | Production Hub Locations | Primary Core Tech Stack |
| :--- | :--- | :--- |
| **Mega-Cloud Provider**<br>*(e.g., Microsoft CDOC)* | Redmond, WA (US)<br>Dublin (EMEA)<br>Singapore (APAC) | Microsoft Sentinel, Microsoft Defender XDR, KQL analytics, Azure Logic Apps (SOAR), MSTIC threat intelligence. |
| **Dedicated MDR Leader**<br>*(e.g., CrowdStrike Falcon Complete)* | Sunnyvale / Austin (US)<br>Dublin / Reading (EMEA)<br>Sydney (APAC) | CrowdStrike Falcon Platform, Charlotte AI, Humio/LogScale, automated sensor containment, cross-tenant telemetry. |
| **Global Tier-1 Bank**<br>*(e.g., HSBC, Citi, UBS)* | New York / Tampa (Americas)<br>London / Sheffield (EMEA)<br>Kuala Lumpur / Singapore (APAC) | Splunk Enterprise Security, Palo Alto Cortex XSOAR, Tanium, ServiceNow SecOps, Anomali ThreatStream. |
| **Defence / Alliance Operator**<br>*(e.g., NATO NCI Agency / DERA)* | Norfolk, VA (US / ACT)<br>Mons (SHAPE, Belgium)<br>Brunssum (JFC, Netherlands) | ArcSight / Sentinel / Elastic, sovereign air-gapped enclaves, DERA/NATO STANAG compliant logging. |

---

## 2. Tri-Node Geographic Architecture & Shift Rotation

The operating model relies on three regional nodes operating local daytime shifts (08:00 to 17:00 local time) with a mandatory 45-minute synchronous overlap:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        TRI-NODE FOLLOW-THE-SUN ROTATION (24-HOUR CYCLE)                │
├─────────────────────┬───────────────────┬────────────────────────┬─────────────────────┤
│ Regional Node       │ Local Shift Time  │ Coordinated Universal  │ Statutory / Policy  │
│                     │                   │ Time (UTC Baseline)    │ Focus               │
├─────────────────────┼───────────────────┼────────────────────────┼─────────────────────┤
│ **Node 1: EMEA**    │ 08:00 – 17:00 CET │ 07:00 – 16:00 UTC      │ GDPR, NIS2, DORA,   │
│ (Amsterdam / London)│                   │                        │ Works Councils      │
├─────────────────────┼───────────────────┼────────────────────────┼─────────────────────┤
│ **Node 2: AMER**    │ 08:00 – 17:00 EST │ 13:00 – 22:00 UTC      │ SEC Cyber, CISA,    │
│ (New York / Austin) │ (05:00–14:00 PST) │                        │ FedRAMP, NIST CSF   │
├─────────────────────┼───────────────────┼────────────────────────┼─────────────────────┤
│ **Node 3: APAC**    │ 08:00 – 17:00 SGT │ 00:00 – 09:00 UTC      │ MAS TRM, APRA CPS   │
│ (Singapore / Sydney)│                   │                        │ 234, Privacy Act    │
└─────────────────────┴───────────────────┴────────────────────────┴─────────────────────┘
```

```mermaid
sequenceDiagram
    autonumber
    participant EMEA as EMEA SOC (Amsterdam)
    participant AMER as AMER SOC (Austin)
    participant APAC as APAC SOC (Singapore)
    participant REG as Regulatory Clock Tracker

    Note over EMEA: 08:00 - 17:00 CET (Active Command)
    EMEA->>REG: P1 Incident Triage (DORA 4h Clock Active)
    Note over EMEA,AMER: 16:30 - 17:15 CET (45-Min Synchronous Handoff)
    EMEA->>AMER: Bilateral Pass-Down Ceremony & Case Acceptance
    Note over AMER: 08:00 - 17:00 EST (Active Command)
    AMER->>AMER: Containment & Forensic Artifact Extraction
    Note over AMER,APAC: 16:30 - 17:15 EST (45-Min Synchronous Handoff)
    AMER->>APAC: Bilateral Pass-Down Ceremony & Case Acceptance
    Note over APAC: 08:00 - 17:00 SGT (Active Command)
    APAC->>REG: NIS2 24h Early Warning Evidence Prepared
    Note over APAC,EMEA: 16:30 - 17:15 SGT (45-Min Synchronous Handoff)
    APAC->>EMEA: Bilateral Pass-Down Ceremony & Closure Verification
```

---

## 3. The 5 Production Failure Modes & Invariant Rules

Enterprise SOCs frequently fail when transitioning to follow-the-sun models due to behavioral, technical, and regulatory mismatches. This playbook enforces five invariant operational rules:

### Failure Mode 1: The "16:59 Ticket Dump" (Passing the Hot Potato)
* **The Reality:** Departing analysts dump complex, ambiguous Tier-2 alerts into the queue at 16:59 to hit their shift velocity KPIs, leaving the incoming region with 50 half-investigated alerts.
* **Invariant Rule 1 (The Bilateral Acceptance Rule):** 
  * A ticket or incident **cannot** be transferred passively.
  * The incoming Incident Commander / Shift Lead must actively review the case file and hit **"Accept Transfer"** in the case management system.
  * If unaccepted or contested, the originating shift lead remains the escalation owner until formal resolution.

### Failure Mode 2: Semantic Drift & Playbook Forking
* **The Reality:** Regional teams interpret alerts differently over time. Amsterdam flags an anomalous PowerShell script as "Benign Admin"; Austin classifies it as "P2 Suspicious Lateral Movement"; Singapore treats it as "Info Only".
* **Invariant Rule 2 (Detection-as-Code / DaC Enforcement):**
  * Alert correlation logic, threat signatures (YARA/Sigma), and SOAR playbooks are strictly managed in a centralized Git repository.
  * Zero local editing of SIEM rules is permitted. All changes require peer-review and automated CI/CD deployment across all regional SIEM instances.

### Failure Mode 3: Data Sovereignty vs. Analyst Visibility
* **The Reality:** Analysts in the US or APAC cannot legally view European employee usernames, internal IPs, or unmasked emails due to GDPR (Schrems II) and German/Dutch Works Council (*Betriebsrat / Ondernemingsraad*) agreements.
* **Invariant Rule 3 (Pseudonymized Tokenization with JIT Break-Glass):**
  * All telemetry shared across regional boundaries is pseudonymized by default (`User-EU-8841`).
  * A cryptographic Just-In-Time (JIT) Break-Glass protocol, requiring dual-authorization (Incident Commander + Compliance Officer), temporarily reveals identity records only during active, confirmed P1 containment.

### Failure Mode 4: Metric Perversion (Velocity vs. Dwell-Time)
* **The Reality:** Managing analysts by "Average Handle Time" (AHT) or "Tickets Closed per Day" incentivizes closing complex advanced persistent threats (APTs) as false positives.
* **Invariant Rule 4 (Outcome-Based SLA Metrics):**
  * Operational performance is evaluated solely on **Mean Time to Detect (MTTD)**, **Mean Time to Contain (MTTC)**, and **Dwell-Time Reduction**, mapped against the **MITRE ATT&CK Enterprise Matrix**.

### Failure Mode 5: Circadian Degradation & Alert Fatigue
* **The Reality:** Forcing night shifts degrades cognitive pattern recognition by up to 70%.
* **Invariant Rule 5 (Daylight Only + SOAR Automation Floor):**
  * Human triage occurs strictly during regional daylight hours.
  * Tier-1 repetitive alert ingestion, IOC enrichment, sandbox detonation, and automated endpoint isolation must maintain an automated SOAR resolution rate of $\ge 75\%$. Human analysts focus exclusively on Tier-2/3 investigation and proactive threat hunting.

---

## 4. The 45-Minute Synchronous Pass-Down Ceremony

The shift handover is executed daily at scheduled overlapping windows via mandatory audio/video link and recorded in the single source of truth (SSOT) case ledger.

### Structured Handover Agenda (45 Minutes)

| Time Window | Phase | Mandatory Action Items |
| :--- | :--- | :--- |
| **00:00 – 00:10** | **Operational State of the Union** | High-level briefing on active threat landscape, ongoing external DDoS/ransomware campaigns, and enterprise infrastructure health. |
| **00:10 – 00:25** | **P1 / P2 Active Incidents Walkthrough** | Deep-dive review of every open critical case: current containment status, isolated hosts, extracted IOCs, and active hypotheses. |
| **00:25 – 00:35** | **Statutory Clocks & Escalation Ledger** | Audit of regulatory countdown timers (DORA 4h, NIS2 24h, GDPR 72h). Verification of notifications dispatched. |
| **00:35 – 00:45** | **Formal Ticket Acceptance & Handshake** | Departing lead signs off; incoming lead clicks "Accept Transfer" on all transition cases. "Clean Board" achieved. |

### The "Clean Board" Checklist

- [ ] All Tier-1 triage alerts resolved or triaged into formal cases (zero unassigned alerts).
- [ ] Every open P1/P2 case has an updated incident log entry dated within the last 30 minutes.
- [ ] All cross-border data transfer tokens validated for incoming shift analysts.
- [ ] Statutory reporting deadlines mapped and assigned to designated regional liaison.
- [ ] Scheduled maintenance, penetration tests, or change-freeze waivers logged.

---

## 5. Multi-Regime Statutory Clocks & Escalation Ledger

In a follow-the-sun model, statutory notification clocks run continuously regardless of regional holidays or shift changes. The incoming shift team assumes full responsibility for statutory countdowns:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        STATUTORY REPORTING CLOCK REFERENCE LEDGER                      │
├───────────────────┬───────────────────┬────────────────────────┬───────────────────────┤
│ Regulatory Regime │ Trigger Condition │ Initial Clock Deadline │ Handoff Requirement   │
├───────────────────┼───────────────────┼────────────────────────┼───────────────────────┤
│ **DORA**          │ Major ICT-related │ **4 Hours**            │ Initial classification│
│ (EU FinServ)      │ incident triage   │ (24h full notification)│ logged in SSOT ledger │
├───────────────────┼───────────────────┼────────────────────────┼───────────────────────┤
│ **NIS2**          │ Significant cyber │ **24 Hours**           │ Early warning alert   │
│ (EU Critical Infra) incident          │ (72h full incident rep)│ drafted for approval  │
├───────────────────┼───────────────────┼────────────────────────┼───────────────────────┤
│ **GDPR Art. 33**  │ Personal data     │ **72 Hours**           │ Supervisory notice    │
│ (EU Data Prot.)   │ breach identified │ post-awareness         │ evidence staged       │
├───────────────────┼───────────────────┼────────────────────────┼───────────────────────┤
│ **SEC Cyber Rule**│ Material cyber    │ **4 Business Days**    │ Legal disclosure pack │
│ (US Public Corps) │ incident determ.  │ post-materiality       │ handed to Gen Counsel │
├───────────────────┼───────────────────┼────────────────────────┼───────────────────────┤
│ **SEC Reg S-P**   │ Customer NPI data │ **30 Calendar Days**   │ Affected customer     │
│ (US FinServ)      │ compromise        │ notification clock     │ impact list generated │
└───────────────────┴───────────────────┴────────────────────────┴───────────────────────┘
```

> **Integration Anchor:** Follow-the-sun handoffs feed directly into **`OP-RSK-007`** (*Harmonized Multi-Regime Incident Triage & Regulatory Reporting Playbook*).

---

## 6. Two-Node Disaster Resiliency & Elastic Degradation

If a catastrophic event (geopolitical conflict, regional subsea cable sever, major grid failure) takes an entire regional hub offline:

1. **Immediate Elastic Redistribution (2× 12-Hour Contingency):**
   * The remaining two hubs immediately trigger pre-rehearsed **2× 12-hour contingency shifts**.
   * Example: If APAC is severed, EMEA operates 07:00–19:00 UTC, and Americas operates 19:00–07:00 UTC.
2. **Backfill Protocol:**
   * Non-operational security personnel (threat intelligence researchers, detection engineers) are mobilized to backfill Tier-2 analysis queues.
3. **Automated Tenant Failover:**
   * Global SIEM ingestion routes are repointed to surviving cloud collectors within 15 minutes via DNS/BGP traffic management.

---

## 7. Industry Benchmark Standards to Cite

When presenting this architecture to enterprise stakeholders, anchor recommendations on recognized global standards:

1. **MITRE:** *Ten Strategies of a World-Class Cybersecurity Operations Center* (Carson & Zimmerman).
2. **FIRST.org:** *CSIRT Services Framework (Version 2.1)* — Incident Management & Coordination.
3. **CREST:** *SOC Maturity Assessment Matrix* & Quality Criteria for Security Operation Centres.
4. **ISO/IEC 27035:** *Information security incident management (Parts 1, 2, and 3)*.
5. **UK NCSC / DERA:** *Security Operations & Continuous Monitoring Architecture Guidelines*.

---

## 8. CBa Consult Advisory Delivery Model (`OP-ITG-024`)

CBa Consult delivers this architecture via a structured **6–10 week pre-procurement advisory sprint** (`8–12 hrs/wk`, €0 upfront working capital):

```mermaid
gantt
    title OP-ITG-024 Delivery Roadmap (6-10 Weeks)
    dateFormat  W
    axisFormat W%W
    
    section Phase 1: Trust & Boundaries
    Map Regional Nodes & SABSA Boundaries       :a1, 01, 2w
    Cross-Border Data Sovereignty & GDPR Audit   :a2, 01, 2w
    
    section Phase 2: Requirements & Clocks
    DERA Continuous Monitoring Specifications    :b1, 03, 3w
    Statutory Clock & Handoff Playbook Design   :b2, 03, 3w
    
    section Phase 3: Governance & Roadmapping
    Bilateral RACI & Analyst Workbench Specs   :c1, 06, 3w
    Vendor-Neutral MSSP RFP Investment Outline  :c2, 06, 3w
    
    section Phase 4: Verification
    Multi-Region Tabletop Handoff Drill (3-hr)  :d1, 09, 2w
    Signed Architecture Readiness Baseline Pack :d2, 09, 2w
```

### Core Deliverables of the Engagement:
1. **Regional SOC Mesh & SABSA Trust Architecture Deck.**
2. **DERA-Aligned Continuous Monitoring & Telemetry Specification.**
3. **Bilateral Follow-the-Sun Shift Pass-Down Operating Runbook.**
4. **Multi-Regime Incident Escalation Clock Matrix (`OP-RSK-007` aligned).**
5. **Vendor-Neutral MSSP / SIEM Procurement RFP Specifications.**
6. **Executed Tabletop Shift-Handoff Exercise & Findings Report.**
