---
lifecycle_stage: "Stage 1b (Concept Development & Systems Specification)"
opportunity_id: "OP-ITG-026"
title: "Enterprise Software Asset Governance & Employee Self-Service Portal"
functional_area: "6. IT and Technology"
signature_toolkit: "Management Consulting & Digital Transformation"
target_quarter: "Q2–Q3 2027"
owner: "Menno Drescher (Director, CBa Consult)"
linked_hypotheses: "HYP-2027-026A (Formulated), HYP-2027-026B (Formulated)"
requires_human_approval: "true"
approval_status: "PENDING_DIRECTOR_SIGNOFF"
---

# Stage 1b Concept Document — `OP-ITG-026`: Enterprise Software Asset Governance & Self-Service Portal

> **Executive Context:**  
> Industry data confirms that **over 60% of enterprise software is shadow IT**—procured ad-hoc by employees on company or personal credit cards under petty-cash expense limits, or adopted as free web applications. While `OP-ITG-002` implements CASB monitoring to detect this sprawl, `OP-ITG-026` provides the constructive, solution-oriented operational model: an **Employee Self-Service Software Portal** that combines pre-approved software catalogs, centralized procurement billing, ICT lifecycle updates, and a rapid compliance review gate for new software requests.

---

## 1. Operating Model & Systems Architecture

```
                       EMPLOYEE ACCESS POINT
            ┌────────────────────────────────────────┐
            │   Employee Self-Service Software Portal │
            │   (SharePoint / Power Apps / ITSM App) │
            └───────────────────┬────────────────────┘
                                │
        ┌───────────────────────┴───────────────────────┐
        ▼                                               ▼
[TRACK A: Pre-Approved Catalog]             [TRACK B: New Software Request]
• Tier 1: Auto-Provisioned (SSO/SCIM)       • Structured Intake Questionnaire
• Tier 2: Manager-Approved Seats            • 3-Lane Governance Gate:
• Centralized Enterprise Billing              ├─► ICT: SSO, Architecture, CVE Patching
• ICT Patch & Version Governance              ├─► Privacy: DPA, GDPR, Zero-AI-Training
• Zombie Seat Reclamation (>45 days)         └─► Procurement: Master Agreement & Price
                                                        │
                                                        ▼
                                             [Approved ──► Catalog Promotion]
                                             [Rejected ──► Redirected to Standard]
```

---

## 2. The 3-Tier Enterprise Software Catalog

To eliminate friction while maintaining complete governance, the portal organizes software assets into three strict tiers:

| Tier | Category | Approval SLA | Provisioning Mechanism | Billing & Cost Allocation |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1** | **Core Standard (Company-Wide)**<br>e.g., M365, Teams, Slack, Adobe Acrobat Pro, Zoom, Password Manager. | Instant (`<15 mins`) | Automated Entra ID / Okta group membership via SCIM connector. | Centralized ICT overhead budget; zero department chargeback friction. |
| **Tier 2** | **Departmental / Specialist**<br>e.g., Figma, GitHub Copilot, HubSpot, Tableau, JetBrains, Asana. | 1-Click (`<24 hrs`) | 1-Click line manager budget approval; automated provisioning to user identity. | Billed centrally by procurement; cross-charged to department cost center. |
| **Tier 3** | **Regulated / High-Risk**<br>e.g., Production DB tools, bulk export utilities, unvetted AI scrapers. | 5 Business Days | Multi-party sign-off (CISO, Data Protection Officer, Line VP). | Explicit project or department allocation with mandatory audit logging. |

---

## 3. The 3-Lane New Software Governance Intake Workflow

When an employee requests software not currently in the catalog:

1. **Intake & Duplication Check:**  
   The portal prompts the employee for: (1) Core business use case, (2) Expected user volume, (3) Data sensitivity classification (Public, Internal, Confidential, Restricted/PII). It immediately suggests existing approved equivalents (e.g. Miro → M365 Whiteboard or Lucidchart).
2. **Three-Lane Parallel Review (SLA: ≤5 business days):**
   - **Lane 1: ICT & Cybersecurity Review**  
     - Validates SAML 2.0 / OIDC single sign-on support.
     - Confirms automated patch management capability (Intune / winget / Jamf).
     - Checks third-party security attestations (SOC 2 Type II, ISO 27001, FedRAMP).
   - **Lane 2: Privacy, Compliance & AI Governance**  
     - Validates GDPR Data Processing Addendum (DPA) and EU/EEA data residency.
     - Enforces "Zero AI Training" clause (ensuring corporate data submitted to the tool is not used to train external LLMs).
     - Assesses DORA / NIS2 third-party ICT supply chain exposure (`OP-RSK-006` link).
   - **Lane 3: Procurement & Commercial Alignment**  
     - Consolidates demand to negotiate enterprise volume discounts instead of retail pricing.
     - Establishes corporate invoicing terms (Net-30 / PO basis), eliminating credit card charges.
3. **Catalog Promotion & Packaging:**  
   Once cleared, ICT packages the software into the self-service portal, making it available for future employees without repetitive vetting.

---

## 4. Expense Management Interception Rules (Killing Shadow IT)

Software asset governance cannot rely purely on employee goodwill; it requires hard finance policy enforcement:

1. **Expense Policy Lock (Concur, Pleo, Expensify):**  
   - Software merchant categories (MCC 5734, 5817, 7372) are blocked from automatic credit card expense reimbursement unless accompanied by an authorized **Portal Request ID**.
   - Petty-cash expense thresholds ($25–$100) explicitly exclude software licenses and web subscriptions.
2. **Bank Feed Reconciliation & Graceful Migration:**  
   - Utilizing transaction matching rules (aligned with `OP-FIN-009`), monthly accounting close scans identify recurring credit-card subscriptions.
   - ICT and Procurement execute a "graceful migration": migrating the rogue subscription into the enterprise portal catalog and issuing enterprise credentials to the employee.

---

## 5. ICT Lifecycle, Maintenance & License Re-Harvesting

- **Patch & Security Maintenance:** ICT staff configures Intune/winget auto-update rings for installed desktop clients and monitors vendor security bulletins.
- **Automated License Re-Harvesting ("Zombie Seat Hunter"):**  
  - Telemetry monitors last-login timestamps across licensed SaaS seats.
  - If a user has not logged into an allocated Tier 2 license for >45 days, the portal sends an automated notification. After 7 days without response, the license is reclaimed into the central pool before procurement purchases additional seats.
  - Typical client savings: **15%–28% annual SaaS spend reduction**.

---

## 6. Implementation Deliverables & Sweat-Equity Boundary

- **$0 Cash Outlay Architecture:** Delivered using the client’s existing Microsoft 365 stack (SharePoint Online + Power Apps / Power Automate) or existing ITSM platform (Jira Service Management, ServiceNow, Freshservice).
- **CBa Consult Scope Boundary:** CBa Consult designs the governance framework, catalog taxonomy, approval logic, and expense policy rules. CBa Consult does not act as tier-1 IT helpdesk or provide statutory legal advice.
