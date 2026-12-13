# `OP-FIN-010` / `OP-FIN-009` — Executive Briefs & Phase Guidance Pack

All client-ready deliverables for **Financial Truth (`OP-FIN-010` / `OP-FIN-009`) — 7-Layer Statutory Rate & Layer 1 OECD BEPS Action 10 OTP Engine** are packed in this folder (`docs/proposals/`):

| Phase | Deliverable | File |
| :--- | :--- | :--- |
| **Pre-Kickoff / Scoping** | Executive One-Pager: Rate Engine & GL Reconciliation | [One_Pager_OP_FIN_010_Rate_Engine_Reconciliation.md](One_Pager_OP_FIN_010_Rate_Engine_Reconciliation.md) |
| **Pre-Kickoff / Scoping** | Executive Proposal & Implementation Plan (with multi-dossier examples) | [Client_Proposal_7_Layer_OTP_Engine.md](Client_Proposal_7_Layer_OTP_Engine.md) |
| **Pre-Kickoff / Scoping** | Executive Reporting & Description Pack (how to use `/rate-engine` & GL layers) | [Executive_Reporting_Pack_Rate_Engine.md](Executive_Reporting_Pack_Rate_Engine.md) |
| **Phase 0 (Weeks 1–3)** | Executive Summary Introduction & 60-Min Kickoff Meeting Pack | [Executive_Kickoff_Pack_Financial_Truth_2027.md](Executive_Kickoff_Pack_Financial_Truth_2027.md) |
| **Phase 0 (Weeks 1–3)** | 6-Slide Executive Kickoff Presentation | [Financial_Truth_Kickoff_2027.pptx](Financial_Truth_Kickoff_2027.pptx) |
| **Phase 1 (Weeks 1–2)** | 7-Layer Inventory & Control Gap Findings Report | [Phase_1_7_Layer_Inventory_Findings_Report.md](Phase_1_7_Layer_Inventory_Findings_Report.md) |
| **Phase 1 (Weeks 7–8)** | Rate Engine to GL Reconciliation Report (12-period, 4-4-5, project billing, Wta/BEPS) | [Rate_Engine_to_GL_Reconciliation_Report.md](Rate_Engine_to_GL_Reconciliation_Report.md) |
| **Reference / Benchmarks** | 6-Tab Formula-Driven Rate Card & NL/UK 2027 Benchmarks | [Sample_Rate_Card_2027.xlsx](Sample_Rate_Card_2027.xlsx) |

---

### Live Technical Components
- **Calculation Engine:** [statutoryRateEngine.ts](../../src/engines/statutoryRateEngine.ts)
- **API Endpoint:** `POST /api/engines/statutory-rate` ([server.ts](../../server.ts))
- **Interactive Simulator:** `http://localhost:3002/rate-engine` ([StatutoryRateCalculator.tsx](../../src/components/StatutoryRateCalculator.tsx))
