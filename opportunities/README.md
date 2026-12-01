# Opportunities — Per-Opportunity Workspaces

One folder per opportunity across the full 2027 portfolio — **Tier A Core Active Flagships** (5), **Tier B Growth & Deferred Flagships** (15), **Tier C Supporting** (46), **Tier D Thought Leadership** (4), **Remaining Active Backlog** (67), and **Parked** (5) (see [inventory-of-ideas.md](../inventory-of-ideas.md#portfolio-priority-classification-tier-ad) and [Tier_A_Executive_Summary_2027.md](../Tier_A_Executive_Summary_2027.md)), each holding that opportunity's own project docs: its `Ideation-Spark.md` (the opening brief, built on the [7 Pivotal Questions](../ideation-template.md#6b-standard-opportunity-brief-7-pivotal-questions) framework) plus any ideation documents, client-facing one-pagers, research notes, or pilot artifacts produced as the opportunity moves from `Spark` → `Idea` → `Pilot`.

The authoritative status, effort, and capital figures for every idea — including all 141 — still live in [inventory-of-ideas.md](../inventory-of-ideas.md); these folders are the working space *around* that row, not a replacement for it.

**Local Business Development library:** [BD-Business-Development-Sources.md](../docs/crosswalk/BD-Business-Development-Sources.md) — per-opportunity stubs [`BD-Quick-Reference.md`](OP-FIN-009_Continuous_Close/BD-Quick-Reference.md) where mapped (regenerate: `py -3 scripts/sync-bd-quick-references.py`).

Each workspace may also include Tier 2 artifacts linked from OneDrive **`ADPA - Projects Lists`**:

- `Source-Documents.md` — manifest of assigned `.docx` sources (path on `F:\OneDrive - CBA\…`)
- `Ideation-Document.md` — extracted ideation content (from ideation / charter / primary source)
- `Business-Case.md` — extracted business case (or inventory-derived outline when no BC doc exists)

Portfolio-wide assignment index: [Source-Document-Assignment-Register.md](../docs/registers/Source-Document-Assignment-Register.md). Refresh after OneDrive changes: `python scripts/assign_adpa_source_documents.py` (see `FOLDER_CLUSTER_SECONDARY` in that script for non-primary attaches, e.g. ICT + AI risk → `OP-ITG-013`).
## Tier A — Core Active Flagships (5)

| Folder | ID | Strategic Asset | Flagship Offering |
| --- | --- | --- | --- |
| [OP-FIN-009_Continuous_Close](OP-FIN-009_Continuous_Close/Ideation-Spark.md) | `OP-FIN-009` | 1. Financial Truth | Continuous Close & Real-Time Reconciliation Bridge |
| [OP-ITG-013_Enterprise_AI_Agent_Governance](OP-ITG-013_Enterprise_AI_Agent_Governance/Ideation-Spark.md) | `OP-ITG-013` | 3. Digital Labor | Enterprise AI Agent Governance Assessment |
| [OP-ITG-014_Knowledge_Context_Governance](OP-ITG-014_Knowledge_Context_Governance/Ideation-Spark.md) | `OP-ITG-014` | 2. Organizational Intelligence | Knowledge Intelligence & Context Governance Assessment |
| [OP-ITG-018_Managed_Intelligence_Provider_MIP](OP-ITG-018_Managed_Intelligence_Provider_MIP/Ideation-Spark.md) | `OP-ITG-018` | All 5 Strategic Assets *(Umbrella Retainer)* | Managed Intelligence Provider / Professional (MIP) |
| [OP-RSK-004_AI_Governance_Certification](OP-RSK-004_AI_Governance_Certification/Ideation-Spark.md) | `OP-RSK-004` | 4. Evidence & Governance | AI Governance Certification Readiness Assessment |

## Tier B — Growth & Deferred Flagships (15)

| Folder | ID | Strategic Asset / Disposition | Growth / Deferred Offering |
| --- | --- | --- | --- |
| [OP-FIN-010_Rate_Engine_Reconciliation](OP-FIN-010_Rate_Engine_Reconciliation/Ideation-Spark.md) | `OP-FIN-010` | 1. Financial Truth *(Deferred Q4 2027/28)* | Statutory-to-Contract Rate Engine & Revenue/CoS Reconciliation |
| [OP-HR-002_HR_Operating_Model_Maturity](OP-HR-002_HR_Operating_Model_Maturity/Ideation-Spark.md) | `OP-HR-002` | 4. Evidence & Governance *(CHRO Inbound)* | HR Operating Model Maturity Assessment |
| [OP-ITG-015_Cryptographic_Sovereignty](OP-ITG-015_Cryptographic_Sovereignty/Ideation-Spark.md) | `OP-ITG-015` | 5. Sovereign Information *(Deferred Q4 2027/28)* | Cryptographic Sovereignty & Trust Architecture Assessment |
| [OP-ITG-016_Enterprise_Agent_Operating_Architecture](OP-ITG-016_Enterprise_Agent_Operating_Architecture/Ideation-Spark.md) | `OP-ITG-016` | 3. Digital Labor *(Deferred 2028–30)* | Enterprise Agent Operating Architecture ("COBIT for Agents") |
| [OP-ITG-017_MXC_HyperV_JIT_Scale_to_Zero](OP-ITG-017_MXC_HyperV_JIT_Scale_to_Zero/Ideation-Spark.md) | `OP-ITG-017` | 3. Digital Labor & 5. Sovereign *(Track B Build · Sales Q3–Q4)* | MXC Hyper-V Extension & <500ms JIT Scale-to-Zero VM Sandboxes |
| [OP-OPS-003_Quote_to_Cash_Diagnostic](OP-OPS-003_Quote_to_Cash_Diagnostic/Ideation-Spark.md) | `OP-OPS-003` | 4. Evidence & Governance *(Pull-through from `OP-OPS-001`)* | Quote-to-Cash Diagnostic (Productized) |
| [OP-STR-004_MA_Readiness_Assessment](OP-STR-004_MA_Readiness_Assessment/Ideation-Spark.md) | `OP-STR-004` | 4. Evidence & Governance *(Opportunistic Pull)* | M&A Readiness Assessment |
| [OP-STR-005_PMI_Governance_Office](OP-STR-005_PMI_Governance_Office/Ideation-Spark.md) | `OP-STR-005` | 4. Evidence & Governance *(Opportunistic Pull)* | Post-Merger Integration (PMI) Governance Office |
| [OP-HR-009_Human_Agent_Workforce_Operating_Model](OP-HR-009_Human_Agent_Workforce_Operating_Model/Ideation-Spark.md) | `OP-HR-009` | 3. Digital Labor | Human + Agent Workforce Operating Model |
| [OP-HR-010_Skills_Intelligence_Assessment](OP-HR-010_Skills_Intelligence_Assessment/Ideation-Spark.md) | `OP-HR-010` | 2. Organizational Intelligence | Skills Intelligence & Workforce Capability Assessment |
| [OP-CX-002_ADPA_Client_Onboarding_Assessment_COAS](OP-CX-002_ADPA_Client_Onboarding_Assessment_COAS/Ideation-Spark.md) | `OP-CX-002` | 4. Evidence & Governance | ADPA Client Onboarding Assessment System (UniCorn COAS) |
| [OP-ITG-010_Information_Retention_and_Recovery](OP-ITG-010_Information_Retention_and_Recovery/Ideation-Spark.md) | `OP-ITG-010` | 4. Evidence & Governance | Information Retention and Recovery Specialist |
| [OP-ITG-011_Agent_365_Entra_AI_Governance_Quickstart](OP-ITG-011_Agent_365_Entra_AI_Governance_Quickstart/Ideation-Spark.md) | `OP-ITG-011` | 3. Digital Labor | Agent 365 & Entra AI-Agent Governance Quick-Start |
| [OP-ITG-012_Purview_Fabric_OneLake_Sovereign_Readiness](OP-ITG-012_Purview_Fabric_OneLake_Sovereign_Readiness/Ideation-Spark.md) | `OP-ITG-012` | 4. Evidence & Governance | Purview-to-Fabric/OneLake & Sovereign Control Panel Readiness |
| [OP-DTX-005_Microsoft_IQ_Copilot_Studio_FinOps](OP-DTX-005_Microsoft_IQ_Copilot_Studio_FinOps/Ideation-Spark.md) | `OP-DTX-005` | 2. Organizational Intelligence | Microsoft IQ & Copilot Studio FinOps Rollout |
| [OP-SCM-003_Procurement_Readiness_Assessment_Portal](OP-SCM-003_Procurement_Readiness_Assessment_Portal/Ideation-Spark.md) | `OP-SCM-003` | 4. Evidence & Governance *(Commercial platform)* | Procurement Readiness & Pre-Sales Assessment Portal (PRMAP) |

## Tier C — Supporting (46)

| Folder | ID | Functional Area | Supporting Offering |
| --- | --- | --- | --- |
| [OP-FIN-001_Fractional_finance_ops_starter_kit](OP-FIN-001_Fractional_finance_ops_starter_kit/Ideation-Spark.md) | `OP-FIN-001` | 1. Finance | Fractional finance-ops starter kit |
| [OP-FIN-003_Cash_flow_monthly_close_Notion](OP-FIN-003_Cash_flow_monthly_close_Notion/Ideation-Spark.md) | `OP-FIN-003` | 1. Finance | Cash-flow & monthly close Notion/Sheets pack |
| [OP-FIN-006_Budget_Finance_Tracker_Templates](OP-FIN-006_Budget_Finance_Tracker_Templates/Ideation-Spark.md) | `OP-FIN-006` | 1. Finance | Budget & Finance Tracker Templates |
| [OP-FIN-015_Finance_Workflow_Redesign_Sprint](OP-FIN-015_Finance_Workflow_Redesign_Sprint/Ideation-Spark.md) | `OP-FIN-015` | 1. Finance | Finance Workflow Redesign Sprint (90-Day CFO Playbook) |
| [OP-HR-001_HR_foundations_package](OP-HR-001_HR_foundations_package/Ideation-Spark.md) | `OP-HR-001` | 2. Human Resources | HR foundations package |
| [OP-LEG-001_Contract_compliance_starter_kit_AI](OP-LEG-001_Contract_compliance_starter_kit_AI/Ideation-Spark.md) | `OP-LEG-001` | 3. Legal and Regulatory | Contract & compliance starter kit + AI-use policy |
| [OP-LEG-003_EU_AI_Act_GDPR_plain](OP-LEG-003_EU_AI_Act_GDPR_plain/Ideation-Spark.md) | `OP-LEG-003` | 3. Legal and Regulatory | EU AI Act & GDPR plain-language cheat-sheet PDFs |
| [OP-LEG-004_Legal_Startup_Template_Seller](OP-LEG-004_Legal_Startup_Template_Seller/Ideation-Spark.md) | `OP-LEG-004` | 3. Legal and Regulatory | Legal & Startup Template Seller |
| [OP-LEG-006_Legal_Workflow_Redesign_Sprint](OP-LEG-006_Legal_Workflow_Redesign_Sprint/Ideation-Spark.md) | `OP-LEG-006` | 3. Legal and Regulatory | Legal Workflow Redesign Sprint (90-Day General Counsel Playbook) |
| [OP-MKT-001_Marketing_ops_quick_start](OP-MKT-001_Marketing_ops_quick_start/Ideation-Spark.md) | `OP-MKT-001` | 4. Marketing | Marketing-ops quick-start |
| [OP-MKT-002_Marketing_ops_martech_stack_audit](OP-MKT-002_Marketing_ops_martech_stack_audit/Ideation-Spark.md) | `OP-MKT-002` | 4. Marketing | Marketing-ops / martech stack audit |
| [OP-MKT-003_Niche_B2B_SEO_landing_page](OP-MKT-003_Niche_B2B_SEO_landing_page/Ideation-Spark.md) | `OP-MKT-003` | 4. Marketing | Niche B2B SEO & landing-page micro-copy sprint |
| [OP-MKT-004_Conversion_Rate_Optimization_CRO_Specialist](OP-MKT-004_Conversion_Rate_Optimization_CRO_Specialist/Ideation-Spark.md) | `OP-MKT-004` | 4. Marketing | Conversion Rate Optimization (CRO) Specialist |
| [OP-MKT-005_Email_Deliverability_Consultant](OP-MKT-005_Email_Deliverability_Consultant/Ideation-Spark.md) | `OP-MKT-005` | 4. Marketing | Email Deliverability Consultant |
| [OP-MKT-006_LinkedIn_Ghostwriting_for_Executive_Thought](OP-MKT-006_LinkedIn_Ghostwriting_for_Executive_Thought/Ideation-Spark.md) | `OP-MKT-006` | 4. Marketing | LinkedIn Ghostwriting for Executive Thought Leadership |
| [OP-MKT-007_Personal_Branding_Consultancy](OP-MKT-007_Personal_Branding_Consultancy/Ideation-Spark.md) | `OP-MKT-007` | 4. Marketing | Personal Branding Consultancy |
| [OP-MKT-008_Influencer_Outreach_Micro_PR_Service](OP-MKT-008_Influencer_Outreach_Micro_PR_Service/Ideation-Spark.md) | `OP-MKT-008` | 4. Marketing | Influencer Outreach & Micro-PR Service |
| [OP-MKT-009_Automated_Content_Funnels](OP-MKT-009_Automated_Content_Funnels/Ideation-Spark.md) | `OP-MKT-009` | 4. Marketing | Automated Content Funnels |
| [OP-MKT-010_Freelance_AI_Writing_Content_Creation](OP-MKT-010_Freelance_AI_Writing_Content_Creation/Ideation-Spark.md) | `OP-MKT-010` | 4. Marketing | Freelance AI Writing & Content Creation |
| [OP-MKT-011_SEO_Focused_Copywriting_Contract](OP-MKT-011_SEO_Focused_Copywriting_Contract/Ideation-Spark.md) | `OP-MKT-011` | 4. Marketing | SEO-Focused Copywriting (Contract) |
| [OP-MKT-012_Vertical_Short_Form_Video_Agency](OP-MKT-012_Vertical_Short_Form_Video_Agency/Ideation-Spark.md) | `OP-MKT-012` | 4. Marketing | Vertical Short-Form Video Agency |
| [OP-MKT-013_Marketing_Workflow_Redesign_Sprint](OP-MKT-013_Marketing_Workflow_Redesign_Sprint/Ideation-Spark.md) | `OP-MKT-013` | 4. Marketing | Marketing Workflow Redesign Sprint (90-Day CMO Playbook) |
| [OP-SLS-001_Sales_process_CRM_setup](OP-SLS-001_Sales_process_CRM_setup/Ideation-Spark.md) | `OP-SLS-001` | 5. Sales | Sales process & CRM setup |
| [OP-SLS-002_Sales_operations_framework](OP-SLS-002_Sales_operations_framework/Ideation-Spark.md) | `OP-SLS-002` | 5. Sales | Sales operations framework |
| [OP-SLS-003_AI_email_reply_CRM_intake](OP-SLS-003_AI_email_reply_CRM_intake/Ideation-Spark.md) | `OP-SLS-003` | 5. Sales | AI email reply & CRM intake assistant setup |
| [OP-SLS-004_Niche_Marketplace_Listing_Optimizer](OP-SLS-004_Niche_Marketplace_Listing_Optimizer/Ideation-Spark.md) | `OP-SLS-004` | 5. Sales | Niche Marketplace Listing Optimizer |
| [OP-SLS-005_Pre_Sales_Crowdfunding](OP-SLS-005_Pre_Sales_Crowdfunding/Ideation-Spark.md) | `OP-SLS-005` | 5. Sales | Pre-Sales & Crowdfunding |
| [OP-SLS-006_Sales_Workflow_Redesign_Sprint](OP-SLS-006_Sales_Workflow_Redesign_Sprint/Ideation-Spark.md) | `OP-SLS-006` | 5. Sales | Sales Workflow Redesign Sprint (90-Day Playbook) |
| [OP-SLS-007_Copilot_Studio_Revenue_Agent_Pack](OP-SLS-007_Copilot_Studio_Revenue_Agent_Pack/Ideation-Spark.md) | `OP-SLS-007` | 5. Sales | Copilot Studio Revenue Agent Pack (CRM Hygiene & Intake) |
| [OP-SLS-008_Pipeline_Risk_Commit_Integrity_Suite](OP-SLS-008_Pipeline_Risk_Commit_Integrity_Suite/Ideation-Spark.md) | `OP-SLS-008` | 5. Sales | Evidence-Based Pipeline Risk & Commit Integrity Suite |
| [OP-SLS-009_Consumption_Led_Account_Expansion_Engine](OP-SLS-009_Consumption_Led_Account_Expansion_Engine/Ideation-Spark.md) | `OP-SLS-009` | 5. Sales | Consumption-Led Account Expansion Engine (Fabric IQ + CRM) |
| [OP-SLS-010_Sales_Leadership_Coaching_1on1_Intelligence](OP-SLS-010_Sales_Leadership_Coaching_1on1_Intelligence/Ideation-Spark.md) | `OP-SLS-010` | 5. Sales | Sales Leadership Coaching & 1:1 Intelligence System |
| [OP-ITG-001_Cloud_governance_quick_start](OP-ITG-001_Cloud_governance_quick_start/Ideation-Spark.md) | `OP-ITG-001` | 6. IT and Technology | Cloud governance quick-start |
| [OP-ITG-027_IT_Workflow_Redesign_Sprint](OP-ITG-027_IT_Workflow_Redesign_Sprint/Ideation-Spark.md) | `OP-ITG-027` | 6. IT and Technology | IT Workflow Redesign Sprint (90-Day CIO Playbook) |
| [OP-CX-007_Customer_Service_Workflow_Redesign_Sprint](OP-CX-007_Customer_Service_Workflow_Redesign_Sprint/Ideation-Spark.md) | `OP-CX-007` | 13. Customer Experience | Customer Service Workflow Redesign Sprint (90-Day Playbook) |
| [OP-OPS-001_Quote_to_delivery_handoff_map](OP-OPS-001_Quote_to_delivery_handoff_map/Ideation-Spark.md) | `OP-OPS-001` | 7. Operations | Quote-to-delivery handoff map |
| [OP-OPS-006_Notion_Obsidian_Consultant](OP-OPS-006_Notion_Obsidian_Consultant/Ideation-Spark.md) | `OP-OPS-006` | 7. Operations | Notion / Obsidian Consultant |
| [OP-OPS-008_Virtual_Assistance](OP-OPS-008_Virtual_Assistance/Ideation-Spark.md) | `OP-OPS-008` | 7. Operations | Virtual Assistance |
| [OP-ING-003_Prompt_Marketplace_Curator](OP-ING-003_Prompt_Marketplace_Curator/Ideation-Spark.md) | `OP-ING-003` | 10. Innovation and Growth | Prompt Marketplace Curator |
| [OP-ING-004_AI_Powered_Digital_Products](OP-ING-004_AI_Powered_Digital_Products/Ideation-Spark.md) | `OP-ING-004` | 10. Innovation and Growth | AI-Powered Digital Products |
| [OP-ING-007_Side_Hustle_Blueprint_Courses](OP-ING-007_Side_Hustle_Blueprint_Courses/Ideation-Spark.md) | `OP-ING-007` | 10. Innovation and Growth | Side-Hustle Blueprint Courses |
| [OP-X-001_Opportunity_operating_model_validation_sprint](OP-X-001_Opportunity_operating_model_validation_sprint/Ideation-Spark.md) | `OP-X-001` | Cross-Pillar 2026 Ecosystem Categories (Validation, Mentorship, Partners, Customers) | Opportunity & operating-model validation sprint |
| [OP-X-002_Operating_model_ROI_time_to](OP-X-002_Operating_model_ROI_time_to/Ideation-Spark.md) | `OP-X-002` | Cross-Pillar 2026 Ecosystem Categories (Validation, Mentorship, Partners, Customers) | Operating-model ROI & time-to-value calculator |
| [OP-X-003_Monthly_Operating_Model_Design_Clinic](OP-X-003_Monthly_Operating_Model_Design_Clinic/Ideation-Spark.md) | `OP-X-003` | Cross-Pillar 2026 Ecosystem Categories (Validation, Mentorship, Partners, Customers) | Monthly Operating-Model Design Clinic |
| [OP-X-004_Case_study_series_on_2027](OP-X-004_Case_study_series_on_2027/Ideation-Spark.md) | `OP-X-004` | Cross-Pillar 2026 Ecosystem Categories (Validation, Mentorship, Partners, Customers) | Case study series on 2027 operating-model pilots |
| [OP-X-005_White_label_Operating_Model_Starter](OP-X-005_White_label_Operating_Model_Starter/Ideation-Spark.md) | `OP-X-005` | Cross-Pillar 2026 Ecosystem Categories (Validation, Mentorship, Partners, Customers) | White-label "Operating-Model Starter Pack" for accelerators & associations |
| [OP-X-006_Early_adopter_discount_co_design](OP-X-006_Early_adopter_discount_co_design/Ideation-Spark.md) | `OP-X-006` | Cross-Pillar 2026 Ecosystem Categories (Validation, Mentorship, Partners, Customers) | Early-adopter discount / co-design pilot program |
| [OP-X-007_AI_Powered_Market_Research_Concierge](OP-X-007_AI_Powered_Market_Research_Concierge/Ideation-Spark.md) | `OP-X-007` | Cross-Pillar 2026 Ecosystem Categories (Validation, Mentorship, Partners, Customers) | AI-Powered Market Research Concierge |
| [OP-X-008_Digital_Knowledge_Merchant](OP-X-008_Digital_Knowledge_Merchant/Ideation-Spark.md) | `OP-X-008` | Cross-Pillar 2026 Ecosystem Categories (Validation, Mentorship, Partners, Customers) | Digital Knowledge Merchant |
| [OP-X-009_Community_Librarian](OP-X-009_Community_Librarian/Ideation-Spark.md) | `OP-X-009` | Cross-Pillar 2026 Ecosystem Categories (Validation, Mentorship, Partners, Customers) | Community Librarian |
| [OP-X-010_Subscription_Membership_Services](OP-X-010_Subscription_Membership_Services/Ideation-Spark.md) | `OP-X-010` | Cross-Pillar 2026 Ecosystem Categories (Validation, Mentorship, Partners, Customers) | Subscription & Membership Services |

## Tier D — Thought Leadership (4)

| Folder | ID | Strategic Asset | Thought-Leadership Offering |
| --- | --- | --- | --- |
| [OP-FIN-011_Intelligence_Capital_Measurement](OP-FIN-011_Intelligence_Capital_Measurement/Ideation-Spark.md) | `OP-FIN-011` | 1. Financial Truth | Intelligence Capital Measurement Framework *(SIDPA)* |
| [OP-RSK-005_Evidence_Assurance_Decision_Traceability](OP-RSK-005_Evidence_Assurance_Decision_Traceability/Ideation-Spark.md) | `OP-RSK-005` | 4. Evidence & Governance | Evidence Assurance & Decision Traceability Assessment *(ECS)* |
| [OP-ITG-030_Sovereign_Cloud_Geo_Redundancy_Thought_Leadership](OP-ITG-030_Sovereign_Cloud_Geo_Redundancy_Thought_Leadership/Ideation-Spark.md) | `OP-ITG-030` | 5. Sovereign Information | Sovereign Cloud, Cryptographic Dispersal & Small-Nation Geo-Redundancy Thought Leadership *(Published)* |
| [OP-ITG-009_Global_Data_Centers_in_Space](OP-ITG-009_Global_Data_Centers_in_Space/Ideation-Spark.md) | `OP-ITG-009` | 5. Sovereign Information | Global Data Centers in Space *(Parked Foresight)* |

## Remaining Active Opportunities — Core & Specialty Backlog (67)

| Folder | ID | Functional Area | Offering |
| --- | --- | --- | --- |
| [OP-FIN-002_Month_end_close_FP_A](OP-FIN-002_Month_end_close_FP_A/Ideation-Spark.md) | `OP-FIN-002` | 1. Finance | Month-end close & FP&A standardization audit |
| [OP-FIN-004_AI_assisted_finance_compliance_automation](OP-FIN-004_AI_assisted_finance_compliance_automation/Ideation-Spark.md) | `OP-FIN-004` | 1. Finance | AI-assisted finance compliance-automation add-on |
| [OP-FIN-005_Automated_Bookkeeping_for_Freelancers](OP-FIN-005_Automated_Bookkeeping_for_Freelancers/Ideation-Spark.md) | `OP-FIN-005` | 1. Finance | Automated Bookkeeping for Freelancers |
| [OP-FIN-007_Dividend_Yield_REIT_Investing](OP-FIN-007_Dividend_Yield_REIT_Investing/Ideation-Spark.md) | `OP-FIN-007` | 1. Finance | Dividend Yield & REIT Investing |
| [OP-FIN-008_Employee_Payments_Client_Funds](OP-FIN-008_Employee_Payments_Client_Funds/Ideation-Spark.md) | `OP-FIN-008` | 1. Finance | Employee Payments & Client Funds |
| [OP-FIN-012_Accountants_Review_Findings_Side_Letters](OP-FIN-012_Accountants_Review_Findings_Side_Letters/Ideation-Spark.md) | `OP-FIN-012` | 1. Finance | Annual Accountant's Review Findings Reporting & Side Letters |
| [OP-FIN-014_Enterprise_Tokenomics_AI_Capacity_Allocation](OP-FIN-014_Enterprise_Tokenomics_AI_Capacity_Allocation/Ideation-Spark.md) | `OP-FIN-014` | 1. Finance | Enterprise Tokenomics & AI Capacity Allocation Framework |
| [OP-FIN-016_Autonomous_ERP_Invoice_Tax_Allocation_Agent_Pack](OP-FIN-016_Autonomous_ERP_Invoice_Tax_Allocation_Agent_Pack/Ideation-Spark.md) | `OP-FIN-016` | 1. Finance | Autonomous ERP Invoice & Multi-Tax Allocation Agent Pack |
| [OP-FIN-017_Working_Capital_Cash_Slippage_Dispute_Engine](OP-FIN-017_Working_Capital_Cash_Slippage_Dispute_Engine/Ideation-Spark.md) | `OP-FIN-017` | 1. Finance | Working Capital Cash Slippage & Dispute Intelligence Engine |
| [OP-HR-003_HR_specific_AI_governance_module](OP-HR-003_HR_specific_AI_governance_module/Ideation-Spark.md) | `OP-HR-003` | 2. Human Resources | HR-specific AI governance module |
| [OP-HR-004_Fractional_HR_people_ops_clinic](OP-HR-004_Fractional_HR_people_ops_clinic/Ideation-Spark.md) | `OP-HR-004` | 2. Human Resources | Fractional HR & people-ops clinic |
| [OP-HR-005_Online_Tutoring_or_Coaching](OP-HR-005_Online_Tutoring_or_Coaching/Ideation-Spark.md) | `OP-HR-005` | 2. Human Resources | Online Tutoring or Coaching |
| [OP-HR-006_AR_VR_Training_Scene_Builder](OP-HR-006_AR_VR_Training_Scene_Builder/Ideation-Spark.md) | `OP-HR-006` | 2. Human Resources | AR/VR Training Scene Builder |
| [OP-HR-007_Corporate_Micro_Training_Creator](OP-HR-007_Corporate_Micro_Training_Creator/Ideation-Spark.md) | `OP-HR-007` | 2. Human Resources | Corporate Micro Training Creator |
| [OP-HR-008_Remote_Onboarding_and_IT_Setup](OP-HR-008_Remote_Onboarding_and_IT_Setup/Ideation-Spark.md) | `OP-HR-008` | 2. Human Resources | Remote Onboarding and IT Setup Service |
| [OP-HR-011_HR_AI_FinOps_Capacity_Governance](OP-HR-011_HR_AI_FinOps_Capacity_Governance/Ideation-Spark.md) | `OP-HR-011` | 2. Human Resources | HR AI FinOps & capacity governance |
| [OP-HR-012_Workforce_Listening_Qualitative_Analytics](OP-HR-012_Workforce_Listening_Qualitative_Analytics/Ideation-Spark.md) | `OP-HR-012` | 2. Human Resources | Workforce listening & qualitative theme analytics |
| [OP-HR-013_HR_ESS_Tier1_Agent_Governance](OP-HR-013_HR_ESS_Tier1_Agent_Governance/Ideation-Spark.md) | `OP-HR-013` | 2. Human Resources | HR ESS / tier-1 agent governance pack |
| [OP-HR-014_HR_Workflow_Redesign_Sprint](OP-HR-014_HR_Workflow_Redesign_Sprint/Ideation-Spark.md) | `OP-HR-014` | 2. Human Resources | HR workflow redesign sprint (90-day CHRO playbook) |
| [OP-HR-015_Manager_AI_Enablement](OP-HR-015_Manager_AI_Enablement/Ideation-Spark.md) | `OP-HR-015` | 2. Human Resources | Manager AI enablement for performance & coaching |
| [OP-LEG-002_Contract_lifecycle_compliance_framework_rollout](OP-LEG-002_Contract_lifecycle_compliance_framework_rollout/Ideation-Spark.md) | `OP-LEG-002` | 3. Legal and Regulatory | Contract lifecycle & compliance framework rollout |
| [OP-LEG-005_Regulatory_Navigator](OP-LEG-005_Regulatory_Navigator/Ideation-Spark.md) | `OP-LEG-005` | 3. Legal and Regulatory | Regulatory Navigator |
| [OP-LEG-007_Law_Firm_Corporate_Legal_Purview_Governance_Pack](OP-LEG-007_Law_Firm_Corporate_Legal_Purview_Governance_Pack/Ideation-Spark.md) | `OP-LEG-007` | 3. Legal and Regulatory | Law Firm & Corporate Legal Purview Governance Pack |
| [OP-LEG-008_AI_Assisted_MA_Due_Diligence_Contract_Risk_Suite](OP-LEG-008_AI_Assisted_MA_Due_Diligence_Contract_Risk_Suite/Ideation-Spark.md) | `OP-LEG-008` | 3. Legal and Regulatory | AI-Assisted M&A Due Diligence & Contract Risk Extraction Suite |
| [OP-MKT-014_Enterprise_Brand_Integrity_Messaging_Drift_Audit_Suite](OP-MKT-014_Enterprise_Brand_Integrity_Messaging_Drift_Audit_Suite/Ideation-Spark.md) | `OP-MKT-014` | 4. Marketing | Enterprise Brand Integrity & Messaging Drift Audit Suite |
| [OP-MKT-015_Telemetry_Driven_Marketing_Signal_Customer_Action_Engine](OP-MKT-015_Telemetry_Driven_Marketing_Signal_Customer_Action_Engine/Ideation-Spark.md) | `OP-MKT-015` | 4. Marketing | Telemetry-Driven Marketing Signal & Customer Action Engine |
| [OP-MKT-016_48_Hour_Campaign_Performance_Optimization_Loop](OP-MKT-016_48_Hour_Campaign_Performance_Optimization_Loop/Ideation-Spark.md) | `OP-MKT-016` | 4. Marketing | 48-Hour Campaign Performance Optimization Loop |
| [OP-MKT-017_Rapid_Competitive_Disruption_Response_Battle_Card_Kit](OP-MKT-017_Rapid_Competitive_Disruption_Response_Battle_Card_Kit/Ideation-Spark.md) | `OP-MKT-017` | 4. Marketing | Rapid Competitive Disruption Response & Battle-Card Kit |
| [OP-ITG-002_ICT_Governance_Maturity_Assessment_Multi](OP-ITG-002_ICT_Governance_Maturity_Assessment_Multi/Ideation-Spark.md) | `OP-ITG-002` | 6. IT and Technology | ICT Governance Maturity Assessment & Multi-Cloud Compliance Audit |
| [OP-ITG-003_Custom_GPT_RAG_for_internal](OP-ITG-003_Custom_GPT_RAG_for_internal/Ideation-Spark.md) | `OP-ITG-003` | 6. IT and Technology | Custom GPT / RAG for internal governance & policy docs |
| [OP-ITG-004_Managed_Microsoft_365_Migration_Services](OP-ITG-004_Managed_Microsoft_365_Migration_Services/Ideation-Spark.md) | `OP-ITG-004` | 6. IT and Technology | Managed Microsoft 365 Migration Services |
| [OP-ITG-005_AI_Infrastructure_Consultancy](OP-ITG-005_AI_Infrastructure_Consultancy/Ideation-Spark.md) | `OP-ITG-005` | 6. IT and Technology | AI Infrastructure Consultancy |
| [OP-ITG-006_Data_Annotation_Microservices](OP-ITG-006_Data_Annotation_Microservices/Ideation-Spark.md) | `OP-ITG-006` | 6. IT and Technology | Data Annotation Microservices |
| [OP-ITG-007_Power_Apps_Center_of_Excellence](OP-ITG-007_Power_Apps_Center_of_Excellence/Ideation-Spark.md) | `OP-ITG-007` | 6. IT and Technology | Power Apps Center of Excellence |
| [OP-ITG-008_Spatial_AR_Content_Design](OP-ITG-008_Spatial_AR_Content_Design/Ideation-Spark.md) | `OP-ITG-008` | 6. IT and Technology | Spatial / AR Content Design |
| [OP-ITG-019_ADPA_Platform_Database_Reimplementation](OP-ITG-019_ADPA_Platform_Database_Reimplementation/Ideation-Spark.md) | `OP-ITG-019` | 6. IT and Technology | ADPA 2027 Platform Evolution *(Database Layer & Project Reimplementation — Future Dev)* |
| [OP-ITG-020_Agent_Learning_TaskPolicy_Integration](OP-ITG-020_Agent_Learning_TaskPolicy_Integration/Ideation-Spark.md) | `OP-ITG-020` | 6. IT and Technology | Agent Learning TaskPolicy Integration & Governance |
| [OP-ITG-028_Copilot_Managed_Runtime_Enterprise_Agent_Hosting_Baseline](OP-ITG-028_Copilot_Managed_Runtime_Enterprise_Agent_Hosting_Baseline/Ideation-Spark.md) | `OP-ITG-028` | 6. IT and Technology | Copilot Managed Runtime & Enterprise Agent Hosting Baseline (Agent 365 + CMR) |
| [OP-ITG-029_Automated_Enterprise_Architecture_Drift_Infrastructure_Audit_Suite](OP-ITG-029_Automated_Enterprise_Architecture_Drift_Infrastructure_Audit_Suite/Ideation-Spark.md) | `OP-ITG-029` | 6. IT and Technology | Automated Enterprise Architecture Drift & Infrastructure Exception Audit Suite |
| [OP-OPS-002_Quote_to_cash_integration_audit](OP-OPS-002_Quote_to_cash_integration_audit/Ideation-Spark.md) | `OP-OPS-002` | 7. Operations | Quote-to-cash integration audit |
| [OP-OPS-004_Process_Optimization_Automation](OP-OPS-004_Process_Optimization_Automation/Ideation-Spark.md) | `OP-OPS-004` | 7. Operations | Process Optimization & Automation |
| [OP-OPS-005_Insurance_Claims_Processing_at_Scale](OP-OPS-005_Insurance_Claims_Processing_at_Scale/Ideation-Spark.md) | `OP-OPS-005` | 7. Operations | Insurance Claims Processing at Scale |
| [OP-OPS-007_Project_to_Operations_SOP_Handover](OP-OPS-007_Project_to_Operations_SOP_Handover/Ideation-Spark.md) | `OP-OPS-007` | 7. Operations | Project-to-Operations SOP Handover Framework |
| [OP-STR-001_Annual_strategic_planning_OKR_alignment](OP-STR-001_Annual_strategic_planning_OKR_alignment/Ideation-Spark.md) | `OP-STR-001` | 8. Strategy | Annual strategic planning & OKR alignment sprint |
| [OP-STR-002_Enterprise_AI_Strategy_Transformation_Partner](OP-STR-002_Enterprise_AI_Strategy_Transformation_Partner/Ideation-Spark.md) | `OP-STR-002` | 8. Strategy | Enterprise AI Strategy & Transformation Partner |
| [OP-STR-003_Kairos_Bay](OP-STR-003_Kairos_Bay/Ideation-Spark.md) | `OP-STR-003` | 8. Strategy | Kairos Bay |
| [OP-STR-006_C_Suite_AI_Operating_System_Command_Center](OP-STR-006_C_Suite_AI_Operating_System_Command_Center/Ideation-Spark.md) | `OP-STR-006` | 8. Strategy | C-Suite AI Operating System & Executive Command Center |
| [OP-STR-007_Enterprise_Mission_AI_Scaling_Office](OP-STR-007_Enterprise_Mission_AI_Scaling_Office/Ideation-Spark.md) | `OP-STR-007` | 8. Strategy | Enterprise "Mission AI" Governance & Agent Scaling Office |
| [OP-STR-008_Automated_Board_Exec_Committee_Governance_Pack](OP-STR-008_Automated_Board_Exec_Committee_Governance_Pack/Ideation-Spark.md) | `OP-STR-008` | 8. Strategy | Automated Board & Executive Committee Governance Pack |
| [OP-DTX-001_SME_workflow_AI_readiness_diagnostic](OP-DTX-001_SME_workflow_AI_readiness_diagnostic/Ideation-Spark.md) | `OP-DTX-001` | 9. Digital Transformation | SME workflow & AI-readiness diagnostic |
| [OP-DTX-002_Healthcare_Digital_Transformation_Cyber_Resilience](OP-DTX-002_Healthcare_Digital_Transformation_Cyber_Resilience/Ideation-Spark.md) | `OP-DTX-002` | 9. Digital Transformation | Healthcare Digital Transformation & Cyber Resilience Consulting |
| [OP-DTX-003_Power_Platform_Solutions](OP-DTX-003_Power_Platform_Solutions/Ideation-Spark.md) | `OP-DTX-003` | 9. Digital Transformation | Power Platform Solutions |
| [OP-DTX-004_AI_Microservices_Prompt_Engineering](OP-DTX-004_AI_Microservices_Prompt_Engineering/Ideation-Spark.md) | `OP-DTX-004` | 9. Digital Transformation | AI Microservices & Prompt Engineering |
| [OP-ING-001_New_offer_zero_capital_launch](OP-ING-001_New_offer_zero_capital_launch/Ideation-Spark.md) | `OP-ING-001` | 10. Innovation and Growth | New-offer / zero-capital launch validation sprint |
| [OP-ING-002_Digital_Asset_Licensing_for_AI](OP-ING-002_Digital_Asset_Licensing_for_AI/Ideation-Spark.md) | `OP-ING-002` | 10. Innovation and Growth | Digital Asset Licensing for AI Training |
| [OP-SCM-001_Vendor_supply_chain_continuity_quick](OP-SCM-001_Vendor_supply_chain_continuity_quick/Ideation-Spark.md) | `OP-SCM-001` | 11. Supply Chain | Vendor & supply-chain continuity quick-audit |
| [OP-SCM-002_Green_Supply_Chain_Consulting](OP-SCM-002_Green_Supply_Chain_Consulting/Ideation-Spark.md) | `OP-SCM-002` | 11. Supply Chain | Green Supply Chain Consulting |
| [OP-SCM-003_Procurement_Readiness_Assessment_Portal](OP-SCM-003_Procurement_Readiness_Assessment_Portal/Ideation-Spark.md) | `OP-SCM-003` | 11. Supply Chain | Procurement Readiness & Pre-Sales Assessment Portal (PRMAP) |
| [OP-RSK-001_Operational_AI_risk_register_starter](OP-RSK-001_Operational_AI_risk_register_starter/Ideation-Spark.md) | `OP-RSK-001` | 12. Risk Management | Operational & AI risk register starter kit |
| [OP-RSK-002_AI_Ethics_Auditor_Bias_Review](OP-RSK-002_AI_Ethics_Auditor_Bias_Review/Ideation-Spark.md) | `OP-RSK-002` | 12. Risk Management | AI Ethics Auditor / Bias Review Service |
| [OP-RSK-003_AI_Explainability_Audit_Specialist](OP-RSK-003_AI_Explainability_Audit_Specialist/Ideation-Spark.md) | `OP-RSK-003` | 12. Risk Management | AI Explainability & Audit Specialist |
| [OP-RSK-006_DORA_NIS2_ICT_Third_Party_RoI](OP-RSK-006_DORA_NIS2_ICT_Third_Party_RoI/Ideation-Spark.md) | `OP-RSK-006` | 12. Risk Management | DORA / NIS2 Third-Party ICT Risk, Register of Information (RoI) & Cloud Exit Governance |
| [OP-RSK-007_Multi_Regime_Incident_Triage_Reporting](OP-RSK-007_Multi_Regime_Incident_Triage_Reporting/Ideation-Spark.md) | `OP-RSK-007` | 12. Risk Management | Harmonized Multi-Regime Incident Triage & Regulatory Reporting Playbook |
| [OP-RSK-009_Enterprise_AI_Shared_Control_Backbone_Evidence_Suite](OP-RSK-009_Enterprise_AI_Shared_Control_Backbone_Evidence_Suite/Ideation-Spark.md) | `OP-RSK-009` | 12. Risk Management | Enterprise AI Shared Control Backbone & Continuous Evidence Register Suite |
| [OP-CX-001_Client_onboarding_retention_friction_audit](OP-CX-001_Client_onboarding_retention_friction_audit/Ideation-Spark.md) | `OP-CX-001` | 13. Customer Experience | Client onboarding & retention friction audit |
| [OP-CX-003_Voice_App_Skill_Developer](OP-CX-003_Voice_App_Skill_Developer/Ideation-Spark.md) | `OP-CX-003` | 13. Customer Experience | Voice App & Skill Developer |
| [OP-CX-008_Omnichannel_Intent_Recognition_Deflection_Agent_Pack](OP-CX-008_Omnichannel_Intent_Recognition_Deflection_Agent_Pack/Ideation-Spark.md) | `OP-CX-008` | 13. Customer Experience | Omnichannel Intent Recognition & Deflection Agent Pack |
| [OP-CX-009_CSAT_Root_Cause_Forensic_SLA_Breach_Prevention_Suite](OP-CX-009_CSAT_Root_Cause_Forensic_SLA_Breach_Prevention_Suite/Ideation-Spark.md) | `OP-CX-009` | 13. Customer Experience | CSAT Root-Cause Forensic & SLA Breach Prevention Suite |
| [OP-CX-010_Clean_Escalation_Agent_Coaching_Intelligence_System](OP-CX-010_Clean_Escalation_Agent_Coaching_Intelligence_System/Ideation-Spark.md) | `OP-CX-010` | 13. Customer Experience | Clean Escalation & Agent Coaching Intelligence System |
| [OP-CHG-001_Framework_tool_adoption_playbook](OP-CHG-001_Framework_tool_adoption_playbook/Ideation-Spark.md) | `OP-CHG-001` | 14. Change Management | Framework & tool adoption playbook |
| [OP-CHG-002_Town_Hall_Meetings_Orchestration](OP-CHG-002_Town_Hall_Meetings_Orchestration/Ideation-Spark.md) | `OP-CHG-002` | 14. Change Management | Town Hall Meetings Orchestration |
| [OP-ORG-001_Operating_model_role_clarity_RACI](OP-ORG-001_Operating_model_role_clarity_RACI/Ideation-Spark.md) | `OP-ORG-001` | 15. Organizational Design | Operating model & role-clarity (RACI) redesign |
| [OP-ORG-002_Steal_Back_10_Hours_Workforce_Redesign_Sprint](OP-ORG-002_Steal_Back_10_Hours_Workforce_Redesign_Sprint/Ideation-Spark.md) | `OP-ORG-002` | 15. Organizational Design | "Steal Back 10 Hours" Departmental Workforce Redesign Sprint |
| [OP-SUS-001_ESG_CSRD_data_compliance_readiness](OP-SUS-001_ESG_CSRD_data_compliance_readiness/Ideation-Spark.md) | `OP-SUS-001` | 16. Sustainability | ESG / CSRD data & compliance readiness starter kit |
| [OP-SUS-002_Enterprise_ESG_Framework](OP-SUS-002_Enterprise_ESG_Framework/Ideation-Spark.md) | `OP-SUS-002` | 16. Sustainability | Enterprise ESG Framework |
| [OP-SUS-003_Eco_Friendly_Products_Circular_Models](OP-SUS-003_Eco_Friendly_Products_Circular_Models/Ideation-Spark.md) | `OP-SUS-003` | 16. Sustainability | Eco-Friendly Products & Circular Models |
| [OP-SUS-004_Regenerative_Nature_Based_Solutions](OP-SUS-004_Regenerative_Nature_Based_Solutions/Ideation-Spark.md) | `OP-SUS-004` | 16. Sustainability | Regenerative & Nature-Based Solutions |
| [OP-SUS-005_Sustainability_Data_as_a_Service](OP-SUS-005_Sustainability_Data_as_a_Service/Ideation-Spark.md) | `OP-SUS-005` | 16. Sustainability | Sustainability Data-as-a-Service (SDaaS) |

## Parked Opportunities (5)

| Folder | ID | Functional Area | Parked Offering |
| --- | --- | --- | --- |
| [OP-ING-005_Asset_Flipper_Arbitrage](OP-ING-005_Asset_Flipper_Arbitrage/Ideation-Spark.md) | `OP-ING-005` | 10. Innovation and Growth | Asset Flipper (Arbitrage) |
| [OP-ING-006_Print_on_Demand_POD](OP-ING-006_Print_on_Demand_POD/Ideation-Spark.md) | `OP-ING-006` | 10. Innovation and Growth | Print-on-Demand (POD) |
| [OP-CX-004_Local_Experience_Curator](OP-CX-004_Local_Experience_Curator/Ideation-Spark.md) | `OP-CX-004` | 13. Customer Experience | Local Experience Curator |
| [OP-CX-005_AI_Health_Wellness_Advisors](OP-CX-005_AI_Health_Wellness_Advisors/Ideation-Spark.md) | `OP-CX-005` | 13. Customer Experience | AI Health & Wellness Advisors |
| [OP-CX-006_Digital_Detox_Platforms](OP-CX-006_Digital_Detox_Platforms/Ideation-Spark.md) | `OP-CX-006` | 13. Customer Experience | Digital Detox Platforms |

## Why "Spark"

`Spark` is a workspace-stage marker, separate from the `Status` column in [inventory-of-ideas.md](../inventory-of-ideas.md) (which stays `Idea` until a real pilot starts). It means: this flagship now has its own folder, its Tier 1 macro signal check is done, and a first Opportunity Brief draft exists — but Tier 2 deeper research and the Tier 3 pre-pilot gate are still open. See the glossary in [ideation-template.md](../ideation-template.md#9-glossary).
