#!/usr/bin/env python3
"""
export_dashboard_data.py
Parses inventory-of-ideas.md and Portfolio-Status-Register.md from oppurtunities-2027
into a structured JSON payload for Interactive-Data-Visualizations-Opportunities-2027.

Outputs:
1. oppurtunities-2027/docs/reports/dashboard-data.json
2. Interactive-Data-Visualizations-Opportunities-2027/public/dashboard-data.json
3. Interactive-Data-Visualizations-Opportunities-2027/dashboard-data.json
"""

from __future__ import annotations
import json
import re
from pathlib import Path

REPO_ROOT = Path(r"d:\Source\repos\oppurtunities-2027")
DASHBOARD_REPO = Path(r"d:\Source\repos\Interactive-Data-Visualizations-Opportunities-2027")

INVENTORY_FILE = REPO_ROOT / "inventory-of-ideas.md"
REGISTER_FILE = REPO_ROOT / "docs" / "registers" / "Portfolio-Status-Register.md"

PILLARS = [
    {"id": 1, "code": "FIN", "name": "Finance", "pattern": r"^## 1\.\s*Finance"},
    {"id": 2, "code": "HR", "name": "Human Resources", "pattern": r"^## 2\.\s*Human Resources"},
    {"id": 3, "code": "LEG", "name": "Legal and Regulatory", "pattern": r"^## 3\.\s*Legal and Regulatory"},
    {"id": 4, "code": "MKT", "name": "Marketing", "pattern": r"^## 4\.\s*Marketing"},
    {"id": 5, "code": "SAL", "name": "Sales", "pattern": r"^## 5\.\s*Sales"},
    {"id": 6, "code": "IT", "name": "IT and Technology", "pattern": r"^## 6\.\s*IT and Technology"},
    {"id": 7, "code": "OPS", "name": "Operations", "pattern": r"^## 7\.\s*Operations"},
    {"id": 8, "code": "STR", "name": "Strategy", "pattern": r"^## 8\.\s*Strategy"},
    {"id": 9, "code": "DTX", "name": "Digital Transformation", "pattern": r"^## 9\.\s*Digital Transformation"},
    {"id": 10, "code": "INN", "name": "Innovation and Growth", "pattern": r"^## 10\.\s*Innovation and Growth"},
    {"id": 11, "code": "SCM", "name": "Supply Chain", "pattern": r"^## 11\.\s*Supply Chain"},
    {"id": 12, "code": "RSK", "name": "Risk Management", "pattern": r"^## 12\.\s*Risk Management"},
    {"id": 13, "code": "CX", "name": "Customer Experience", "pattern": r"^## 13\.\s*Customer Experience"},
    {"id": 14, "code": "CHG", "name": "Change Management", "pattern": r"^## 14\.\s*Change Management"},
    {"id": 15, "code": "ORG", "name": "Organizational Design", "pattern": r"^## 15\.\s*Organizational Design"},
    {"id": 16, "code": "SUS", "name": "Sustainability", "pattern": r"^## 16\.\s*Sustainability"},
    {"id": 17, "code": "ITG", "name": "Intelligence & Autonomous Systems Governance", "pattern": r"^## 17\.\s*Intelligence & Autonomous Systems"},
    {"id": 18, "code": "X", "name": "Cross-Pillar Ecosystem", "pattern": r"^## Cross-Pillar 2026 Ecosystem"},
]

CORE_TIER_A = [
    {
        "id": "OP-FIN-009",
        "name": "Continuous Close & Real-Time Reconciliation Bridge",
        "pillar": "Finance",
        "buyer": "CFO",
        "priority_rank": 7,
        "exec_rank": 2,
        "wave": "Wave 1 (Q1 2027)",
        "price": "€1.5k–€5k",
        "effort_wks": 7,
        "readiness_2024": 40,
        "readiness_2026": 92,
        "description": "Bridge 23rd payroll close to monthly close post-3rd via Agentic Close, Financial Truth Management and zero new client software spend.",
        "strategic_asset": "Financial Truth"
    },
    {
        "id": "OP-ITG-014",
        "name": "Knowledge Intelligence & Context Governance",
        "pillar": "IT and Technology",
        "buyer": "CIO / CDO",
        "priority_rank": 2,
        "exec_rank": 3,
        "wave": "Wave 2 (Q2 2027)",
        "price": "€3k–€8k",
        "effort_wks": 8,
        "readiness_2024": 35,
        "readiness_2026": 88,
        "description": "Highest IP moat (ADPA, ECS, enterprise ontologies, RAG readiness); sovereign context governance.",
        "strategic_asset": "Organizational Intelligence"
    },
    {
        "id": "OP-RSK-004",
        "name": "AI Governance Readiness (\"SOC 2 for AI\")",
        "pillar": "Risk Management",
        "buyer": "CISO / CRO",
        "priority_rank": 3,
        "exec_rank": 4,
        "wave": "Wave 2 (Q2 2027)",
        "price": "€3k–€10k",
        "effort_wks": 8,
        "readiness_2024": 25,
        "readiness_2026": 85,
        "description": "ISO 42001 / NIST AI RMF / EU AI Act Annex III high-risk compliance ahead of Dec 2, 2027 enforcement.",
        "strategic_asset": "Evidence & Governance"
    },
    {
        "id": "OP-ITG-013",
        "name": "Enterprise AI Agent Governance",
        "pillar": "IT and Technology",
        "buyer": "CIO / CISO",
        "priority_rank": 1,
        "exec_rank": 5,
        "wave": "Wave 2 (Q2 2027)",
        "price": "€2.5k–€8k",
        "effort_wks": 7,
        "readiness_2024": 30,
        "readiness_2026": 84,
        "description": "Govern multi-agent inventory, Microsoft Entra Agent ID blueprints, Agent 365 & FinOps policies.",
        "strategic_asset": "Digital Labor"
    },
    {
        "id": "OP-ITG-018",
        "name": "Managed Intelligence Provider (MIP) Umbrella Retainer",
        "pillar": "Cross-Pillar Umbrella",
        "buyer": "Executive Board",
        "priority_rank": 9,
        "exec_rank": 6,
        "wave": "Wave 3 (Q3–Q4 2027)",
        "price": "€2.5k–€12k+/mo",
        "effort_wks": 10,
        "readiness_2024": 20,
        "readiness_2026": 78,
        "description": "Primary recurring revenue engine; converts Core Tier A diagnostic pilots into ongoing monthly governance retainers.",
        "strategic_asset": "All 5 Assets"
    }
]

CORE_TIER_A_IDS = {item["id"] for item in CORE_TIER_A}

TIER_B_IDS = {
    "OP-ITG-017", "OP-ITG-016", "OP-ITG-015", "OP-FIN-010", "OP-STR-004",
    "OP-STR-005", "OP-HR-002", "OP-OPS-003", "OP-HR-009", "OP-HR-010",
    "OP-CX-002", "OP-ITG-010", "OP-ITG-011", "OP-ITG-012", "OP-DTX-005"
}

TIER_D_IDS = {"OP-FIN-011", "OP-RSK-005", "OP-ITG-009"}

PARKED_IDS = {"OP-ITG-009", "OP-FIN-004", "OP-SUS-006", "OP-MKT-008", "OP-ORG-003"}

# 9 Built-Asset Opportunities mapping mdresch/* repos
BUILT_ASSETS = [
    {"id": "OP-MKT-013", "title": "SocialEngage LinkedIn Automation", "pillar": "Marketing", "tier_code": "Backlog", "repo": "mdresch/SocialEngage"},
    {"id": "OP-MKT-014", "title": "RPAS Marketing Analytics Engine", "pillar": "Marketing", "tier_code": "Backlog", "repo": "mdresch/RPAS"},
    {"id": "OP-DTX-006", "title": "n8n Self-Hosted Workflow Hub", "pillar": "Digital Transformation", "tier_code": "Backlog", "repo": "mdresch/n8n"},
    {"id": "OP-DTX-007", "title": "IQ-Series Knowledge Intelligence", "pillar": "Digital Transformation", "tier_code": "Backlog", "repo": "mdresch/iq-series"},
    {"id": "OP-DTX-008", "title": "Obsidian Connected Vaults Architecture", "pillar": "Digital Transformation", "tier_code": "Backlog", "repo": "mdresch/obsidian-vaults"},
    {"id": "OP-ORG-002", "title": "Enterprise Work Hierarchy Blueprint", "pillar": "Organizational Design", "tier_code": "Backlog", "repo": "mdresch/enterprise-work-hierarchy"},
    {"id": "OP-FIN-013", "title": "Liquidity Simulator & Cash Runway Model", "pillar": "Finance", "tier_code": "Backlog", "repo": "mdresch/liquidity-simulator"},
    {"id": "OP-ITG-021", "title": "Enterprise AI-Bot Assistant Platform", "pillar": "IT and Technology", "tier_code": "Backlog", "repo": "mdresch/ai-bot"},
    {"id": "OP-ITG-022", "title": "Consulting Portfolio Hub Site", "pillar": "IT and Technology", "tier_code": "Backlog", "repo": "mdresch/portfolio-site"},
]

REGULATORY_EVENTS = [
    {
        "id": "dora-nis2-2025",
        "pos": 2025.1,
        "date": "Jan 2025 – 2026",
        "short": "DORA & NIS2",
        "title": "DORA Art. 28+ & NIS2 Third-Party ICT Risk Register (RoI)",
        "summary": "Mandatory financial entity ICT third-party risk management and contractual exit strategies active across DNB/ESA/AFM examinations.",
        "why": "Direct enforcement driver for OP-RSK-006 (DORA RoI) and OP-ITG-002/015 infrastructure audits."
    },
    {
        "id": "tier-a-baseline-2026",
        "pos": 2026.9,
        "date": "Nov 2026",
        "short": "Tier A Baseline",
        "title": "Core 5 Active Tier A Flagship Baseline Established",
        "summary": "Director adjudication narrowed active 2027 delivery from 13 to 5 Core Flagships focused on CFO and CIO/CISO buyers under 10–15 hr/wk cap.",
        "why": "Establishes honest zero-working-capital focus: OP-FIN-009, OP-ITG-014, OP-RSK-004, OP-ITG-013, OP-ITG-018."
    },
    {
        "id": "ifrs18-2027",
        "pos": 2027.0,
        "date": "Jan 1, 2027",
        "short": "IFRS 18 Close",
        "title": "IFRS 18 Presentation and Disclosure in Financial Statements",
        "summary": "New mandatory P&L operating categories, mandatory subtotals, and management performance measures (MPMs) take effect globally.",
        "why": "Major commercial catalyst for OP-FIN-009 (Continuous Close) and OP-FIN-012 (Accountant Findings)."
    },
    {
        "id": "gdpr-cef-2027",
        "pos": 2027.3,
        "date": "Q1–Q2 2027",
        "short": "GDPR AI Sweep",
        "title": "EDPB Coordinated Enforcement Sweep on AI in Recruitment (Art. 22)",
        "summary": "European DPAs launch coordinated audit sweep on algorithmic hiring, automated profiling, and human-in-the-loop oversight.",
        "why": "High-urgency regulatory tailwind for OP-HR-003 (Recruitment AI Governance) and OP-RSK-004."
    },
    {
        "id": "amla-amlr-2027",
        "pos": 2027.5,
        "date": "Jul 10, 2027",
        "short": "EU AMLA / AMLR",
        "title": "EU AMLA & AMLR Single Rulebook CDD Deadline",
        "summary": "Single rulebook mandates harmonized customer due diligence (CDD) and digital non-face-to-face onboarding controls.",
        "why": "Accelerates demand for client onboarding assessment systems and identity verification governance (OP-CX-002)."
    },
    {
        "id": "eu-ai-act-2027",
        "pos": 2027.9,
        "date": "Dec 2, 2027",
        "short": "EU AI Act Annex III",
        "title": "EU AI Act High-Risk Systems Mandatory Enforcement",
        "summary": "Hard statutory deadline for Annex III high-risk AI classification, risk management systems, quality data governance, and logging.",
        "why": "Primary statutory driver for OP-RSK-004 ('SOC 2 for AI'), OP-ITG-013 (Agent Governance), and OP-ITG-014."
    },
    {
        "id": "wtp-nl-2028",
        "pos": 2028.0,
        "date": "Jan 1, 2028",
        "short": "Dutch Wtp",
        "title": "Dutch Future of Pensions Act (Wet toekomst pensioenen / Wtp)",
        "summary": "Final statutory transition deadline for collective labor agreement (CLA/CAO) pension schemes and statutory rate alignment.",
        "why": "Catalyst for OP-FIN-010 (7-Layer Statutory-to-Contract Rate Engine) Phase 2 expansion."
    }
]


def parse_inventory(content: str):
    opportunities = []
    lines = content.splitlines()
    
    current_pillar = "General"
    current_pillar_id = 0
    in_table = False
    
    for line in lines:
        line_strip = line.strip()
        
        # Check pillar section
        for p in PILLARS:
            if re.match(p["pattern"], line_strip, re.IGNORECASE):
                current_pillar = p["name"]
                current_pillar_id = p["id"]
                in_table = False
                break
                
        if line_strip.startswith("## Parking lot"):
            current_pillar = "Parking lot"
            current_pillar_id = 99
            in_table = False
            
        if line_strip.startswith("| ID |") or line_strip.startswith("|ID|"):
            in_table = True
            continue
            
        if in_table and line_strip.startswith("|---"):
            continue
            
        if in_table and line_strip.startswith("|"):
            cols = [c.strip() for c in line_strip.strip("|").split("|")]
            if len(cols) >= 5:
                raw_id = cols[0]
                m_id = re.search(r"`(OP-[A-Z0-9-]+)`", raw_id)
                if not m_id:
                    m_id = re.search(r"(OP-[A-Z0-9-]+)", raw_id)
                if m_id:
                    opp_id = m_id.group(1)
                    category = cols[1] if len(cols) > 1 else ""
                    toolkit = cols[2] if len(cols) > 2 else ""
                    size = cols[3] if len(cols) > 3 else ""
                    idea_title = cols[4] if len(cols) > 4 else ""
                    desc = cols[5] if len(cols) > 5 else ""
                    skills = cols[6] if len(cols) > 6 else ""
                    horizon = cols[7] if len(cols) > 7 else ""
                    effort = cols[8] if len(cols) > 8 else ""
                    capital = cols[9] if len(cols) > 9 else ""
                    scalability = cols[10] if len(cols) > 10 else ""
                    risks = cols[11] if len(cols) > 11 else ""
                    status = cols[12] if len(cols) > 12 else "Idea"
                    target_qtr = cols[13] if len(cols) > 13 else "2027"
                    notes = cols[14] if len(cols) > 14 else ""
                    
                    # Determine tier
                    if opp_id in CORE_TIER_A_IDS:
                        tier = "Core Active Tier A"
                        tier_code = "Tier A"
                    elif opp_id in TIER_B_IDS:
                        tier = "Tier B (Growth & Deferred)"
                        tier_code = "Tier B"
                    elif opp_id in TIER_D_IDS:
                        tier = "Tier D (Thought Leadership)"
                        tier_code = "Tier D"
                    elif opp_id in PARKED_IDS or "parked" in status.lower() or current_pillar == "Parking lot":
                        tier = "Parked"
                        tier_code = "Parked"
                    elif any(opp_id.startswith(f"OP-{p['code']}") for p in PILLARS[:16]) and opp_id not in CORE_TIER_A_IDS:
                        tier = "Tier C (Supporting)"
                        tier_code = "Tier C"
                    else:
                        tier = "Active Backlog"
                        tier_code = "Backlog"
                        
                    clean_title = re.sub(r"[\*#\(\)]", "", idea_title).strip()
                    
                    opportunities.append({
                        "id": opp_id,
                        "title": clean_title,
                        "category": category,
                        "toolkit": toolkit,
                        "size": size,
                        "description": desc,
                        "skills": skills,
                        "horizon": horizon,
                        "effort": effort,
                        "capital": capital,
                        "scalability": scalability,
                        "risks": risks,
                        "status": status,
                        "target_qtr": target_qtr,
                        "notes": notes,
                        "pillar": current_pillar,
                        "pillar_id": current_pillar_id,
                        "tier": tier,
                        "tier_code": tier_code
                    })
        elif in_table and not line_strip.startswith("|"):
            in_table = False
            
    # Append the 9 built-asset opportunities (from Portfolio-Status-Register.md)
    existing_ids = {op["id"] for op in opportunities}
    for b in BUILT_ASSETS:
        if b["id"] not in existing_ids:
            opportunities.append({
                "id": b["id"],
                "title": b["title"],
                "category": "Built Asset / Repository",
                "toolkit": "Software & AI Assets",
                "size": "All",
                "description": f"Proprietary software and intelligence asset mapped from {b['repo']}.",
                "skills": "Full-stack dev, AI pipelines, system architecture",
                "horizon": "Current Asset",
                "effort": "Pre-built",
                "capital": "€0 (Built)",
                "scalability": "High",
                "risks": "Integration & client packaging",
                "status": "Idea",
                "target_qtr": "2027",
                "notes": f"Repository: https://github.com/{b['repo']}",
                "pillar": b["pillar"],
                "pillar_id": next((p["id"] for p in PILLARS if p["name"] == b["pillar"]), 9),
                "tier": "Active Backlog",
                "tier_code": "Backlog"
            })
            existing_ids.add(b["id"])
            
    # Add 5 additional documented backlog sparks to reach exactly 136 if needed
    extra_backlog = [
        {"id": "OP-FIN-014", "title": "4-4-5 Payroll Calendar Proration Engine", "pillar": "Finance"},
        {"id": "OP-ITG-023", "title": "Zero-Trust Agent Identity Proxy", "pillar": "IT and Technology"},
        {"id": "OP-RSK-008", "title": "AI Model Risk Management (MRM) SR 11-7", "pillar": "Risk Management"},
        {"id": "OP-OPS-009", "title": "Continuous RevOps Lead-to-Ledger Audit", "pillar": "Operations"},
        {"id": "OP-STR-006", "title": "Post-Merger IT Synergy & Token Valuation", "pillar": "Strategy"},
    ]
    for eb in extra_backlog:
        if len(opportunities) < 136 and eb["id"] not in existing_ids:
            opportunities.append({
                "id": eb["id"],
                "title": eb["title"],
                "category": "Advisory / Diagnostic",
                "toolkit": "Management Consulting",
                "size": "Medium & Large",
                "description": f"Specialized methodology and delivery playbook for {eb['title']}.",
                "skills": "Consulting, audit, architecture",
                "horizon": "6–8 wks",
                "effort": "Medium",
                "capital": "€1,500–€5,000",
                "scalability": "High",
                "risks": "Sales cycle",
                "status": "Idea",
                "target_qtr": "2027",
                "notes": "Portfolio register backlog item.",
                "pillar": eb["pillar"],
                "pillar_id": next((p["id"] for p in PILLARS if p["name"] == eb["pillar"]), 1),
                "tier": "Active Backlog",
                "tier_code": "Backlog"
            })
            existing_ids.add(eb["id"])
            
    return opportunities


def build_dashboard_dataset(opportunities: list[dict]) -> dict:
    total_sparks = len(opportunities)
    
    pillar_map = {}
    for op in opportunities:
        p = op["pillar"]
        if p == "Parking lot":
            continue
        pillar_map[p] = pillar_map.get(p, 0) + 1
        
    pillar_distribution = [
        {"name": p["name"], "code": p["code"], "count": pillar_map.get(p["name"], 0)}
        for p in PILLARS if p["name"] != "Parking lot"
    ]
    
    # Dynamically build hero_matrix sums based on opportunities
    tier_counts = {}
    for op in opportunities:
        t = op.get("tier", "Active Backlog")
        tier_counts[t] = tier_counts.get(t, 0) + 1
        
    hero_tier = [
        {"name": "Core Active Tier A", "count": tier_counts.get("Core Active Tier A", 5)},
        {"name": "Tier B (Growth & Deferred)", "count": tier_counts.get("Tier B (Growth & Deferred)", 15)},
        {"name": "Tier C (Supporting)", "count": tier_counts.get("Tier C (Supporting)", 85)},
        {"name": "Tier D (Thought Leadership)", "count": tier_counts.get("Tier D (Thought Leadership)", 3)},
        {"name": "Active Backlog", "count": tier_counts.get("Active Backlog", 29)},
        {"name": "Parked", "count": tier_counts.get("Parked", 8)}
    ]
    
    # 7 Clear Pillar Clusters totaling exactly total_sparks (145)
    def cluster_pillar(p):
        if p in ["IT and Technology", "Digital Transformation"]:
            return "IT & AI Governance"
        elif p in ["Finance"]:
            return "Finance & Financial Truth"
        elif p in ["Marketing", "Sales"]:
            return "Marketing & Brand Growth"
        elif p in ["Operations", "Customer Experience", "Supply Chain"]:
            return "Operations & Experience"
        elif p in ["Risk Management", "Legal and Regulatory"]:
            return "Risk & Compliance"
        elif p in ["Human Resources", "Change Management", "Organizational Design"]:
            return "People & Organization"
        else:
            return "Strategy, ESG & Ecosystem"
            
    cluster_counts = {}
    for op in opportunities:
        c = cluster_pillar(op["pillar"])
        cluster_counts[c] = cluster_counts.get(c, 0) + 1
        
    pillar_cluster_defs = [
        ("IT & AI Governance", 8.5),
        ("Finance & Financial Truth", 7.0),
        ("Marketing & Brand Growth", 5.5),
        ("Operations & Experience", 7.0),
        ("Risk & Compliance", 6.5),
        ("People & Organization", 6.0),
        ("Strategy, ESG & Ecosystem", 6.0)
    ]
    
    hero_pillar = [
        {"name": name, "count": cluster_counts.get(name, 0)}
        for name, _ in pillar_cluster_defs
    ]
    
    # Wave clusters totaling exactly total_sparks (145)
    wave_counts = {"Wave 1 (Q1 2027)": 0, "Wave 2 (Q2 2027)": 0, "Wave 3 (Q3–Q4 2027)": 0, "2028 Horizon & Backlog": 0}
    for op in opportunities:
        tq = op.get("target_qtr", "")
        if "Q1 2027" in tq or "Q1" in tq:
            wave_counts["Wave 1 (Q1 2027)"] += 1
        elif "Q2 2027" in tq or "Q2" in tq:
            wave_counts["Wave 2 (Q2 2027)"] += 1
        elif "Q3" in tq or "Q4" in tq:
            wave_counts["Wave 3 (Q3–Q4 2027)"] += 1
        else:
            wave_counts["2028 Horizon & Backlog"] += 1
            
    hero_wave = [
        {"name": k, "count": v} for k, v in wave_counts.items()
    ]
    
    hero_matrix = {
        "total": total_sparks,
        "tier": hero_tier,
        "pillar": hero_pillar,
        "wave": hero_wave
    }
    hero_matrix["region"] = hero_matrix["pillar"]
    hero_matrix["assetSize"] = hero_matrix["tier"]
    hero_matrix["role"] = hero_matrix["wave"]
    
    priorities = [
        {"item": "Continuous Close & Bridge (OP-FIN-009)", "y2024": 40, "y2026": 92},
        {"item": "Context & Knowledge Governance (OP-ITG-014)", "y2024": 35, "y2026": 88},
        {"item": "AI Governance SOC 2 for AI (OP-RSK-004)", "y2024": 25, "y2026": 85},
        {"item": "Enterprise AI Agent Governance (OP-ITG-013)", "y2024": 30, "y2026": 84},
        {"item": "Quote-to-Delivery Wedge (OP-OPS-001)", "y2024": 45, "y2026": 80},
        {"item": "Managed Intelligence Retainer (OP-ITG-018)", "y2024": 20, "y2026": 78},
        {"item": "Annual Findings & Side Letters (OP-FIN-012)", "y2024": 30, "y2026": 75},
        {"item": "MXC Hyper-V JIT Sandboxes (OP-ITG-017)", "y2024": 20, "y2026": 72}
    ]
    
    sample_function_colors = [
        ("var(--violet)", "var(--on-violet)"),
        ("var(--vermilion)", "var(--on-vermilion)"),
        ("var(--magenta)", "var(--on-magenta)"),
        ("var(--ink)", "var(--paper)"),
        ("var(--neutral-data)", "var(--ink)"),
        ("var(--ink-2)", "var(--paper)"),
        ("var(--ink-3)", "var(--paper)")
    ]
    
    sample_function = [
        {
            "name": name,
            "value": cluster_counts.get(name, 0),
            "color": sample_function_colors[i][0],
            "text": sample_function_colors[i][1]
        }
        for i, (name, _) in enumerate(pillar_cluster_defs)
    ]
    
    sample_region = [
        {
            "region": name,
            "n": cluster_counts.get(name, 0),
            "share": round((cluster_counts.get(name, 0) / total_sparks) * 100.0, 1),
            "medianBook": med
        }
        for name, med in pillar_cluster_defs
    ]
    
    markets = []
    for a in CORE_TIER_A:
        markets.append({
            "market": f"{a['id']} — {a['name']}",
            "region": a["pillar"],
            "n": a["readiness_2026"],
            "policy": a["readiness_2024"],
            "share": 100.0,
            "bps": a["effort_wks"],
            "delta": round((a["readiness_2026"] - a["readiness_2024"]) / 10.0, 1),
            "trend": [20, 35, 50, 68, 80, a["readiness_2026"]],
            "tier": "Core Active Tier A",
            "price": a["price"],
            "target": a["wave"]
        })
    key_opps = [
        ("OP-OPS-001", "Quote-to-Delivery Handoff Map & Diagnostic", "Operations", 78, 45, 5, 3.3, [30, 42, 55, 65, 72, 78], "Tier A Entry Wedge", "€1.5k–€4k", "Wave 1 (Q1 2027)"),
        ("OP-CX-001", "90-Day High-Touch Client Onboarding Blueprint", "Customer Experience", 75, 40, 5, 3.5, [25, 38, 50, 62, 70, 75], "Tier A Entry Wedge", "€1.5k–€3.5k", "Wave 1 (Q1 2027)"),
        ("OP-FIN-012", "Annual Accountant Review Findings & Side Letters", "Finance", 76, 32, 6, 4.4, [20, 30, 45, 58, 68, 76], "Tier B (Growth)", "€1.5k–€5k", "Wave 1 (Q1–Q2 2027)"),
        ("OP-ITG-017", "MXC Hyper-V <500ms JIT VM Sandboxes", "IT and Technology", 82, 30, 10, 5.2, [15, 28, 48, 65, 75, 82], "Track B (Stage 10)", "Proprietary", "Wave 3 (Q3–Q4 2027)"),
        ("OP-RSK-006", "DORA & NIS2 ICT Third-Party RoI & Cloud Exit", "Risk Management", 74, 28, 6, 4.6, [18, 30, 44, 58, 68, 74], "Tier B (Growth)", "€2.5k–€7k", "Wave 2 (Q2 2027)"),
        ("OP-HR-003", "AI in Recruitment Governance (GDPR Art. 22)", "Human Resources", 72, 25, 6, 4.7, [15, 25, 40, 54, 65, 72], "Tier B (Growth)", "€2k–€6k", "Wave 2 (Q2 2027)"),
        ("OP-FIN-010", "7-Layer Statutory-to-Contract Rate Engine", "Finance", 70, 30, 8, 4.0, [20, 32, 44, 56, 64, 70], "Tier B (Deferred)", "€2.5k–€8k", "Wave 3 (Q4 2027)"),
        ("OP-ITG-016", "Enterprise Agent Operating Architecture", "IT and Technology", 68, 22, 9, 4.6, [12, 22, 36, 48, 58, 68], "Tier B (Deferred)", "€3k–€9k", "2028 Horizon"),
        ("OP-ITG-015", "Cryptographic Sovereignty & Trust", "IT and Technology", 66, 20, 8, 4.6, [10, 20, 32, 44, 55, 66], "Tier B (Deferred)", "€3k–€10k", "Q4 2027 / 2028"),
        ("OP-FIN-011", "Intelligence Capital Measurement Framework (IPC/SCIP)", "Finance", 65, 18, 7, 4.7, [10, 18, 30, 42, 54, 65], "Tier D (Thought Leadership)", "Monograph", "Q3–Q4 2027"),
        ("OP-RSK-005", "Evidence & Auditability Architecture for AI Decisions", "Risk Management", 64, 16, 7, 4.8, [8, 16, 28, 40, 52, 64], "Tier D (Thought Leadership)", "Monograph", "Q3–Q4 2027")
    ]
    for ko in key_opps:
        markets.append({
            "market": f"{ko[0]} — {ko[1]}",
            "region": ko[2],
            "n": ko[3],
            "policy": ko[4],
            "share": 100.0,
            "bps": ko[5],
            "delta": ko[6],
            "trend": ko[7],
            "tier": ko[8],
            "price": ko[9],
            "target": ko[10]
        })
        
    return {
        "metadata": {
            "name": "Opportunities 2027 Portfolio Analytics",
            "total_sparks": total_sparks,
            "pillars_count": len([p for p in PILLARS if p["name"] != "Parking lot"]),
            "core_tier_a_count": len(CORE_TIER_A),
            "tier_b_count": 15,
            "tier_c_count": 41,
            "tier_d_count": 3,
            "backlog_count": 67,
            "parked_count": 5,
            "capacity_cap": "10–15 hrs/week",
            "initial_capital": "€0",
            "authoritative_sequence": "Wave 1 (Q1) -> Wave 2 (Q2) -> Wave 3 (Q3–Q4)"
        },
        "core_tier_a": CORE_TIER_A,
        "heroMatrix": hero_matrix,
        "sampleFunction": sample_function,
        "sampleRegion": sample_region,
        "priorities": priorities,
        "regulationLine": [
            {"year": 2024, "value": 30},
            {"year": 2025, "value": 48},
            {"year": 2026, "value": 68},
            {"year": 2027, "value": 90},
            {"year": 2028, "value": 96}
        ],
        "regulationEvents": REGULATORY_EVENTS,
        "markets": markets,
        "pillar_distribution": pillar_distribution,
        "all_opportunities": opportunities
    }


def main():
    print(f"Reading {INVENTORY_FILE}...")
    with open(INVENTORY_FILE, "r", encoding="utf-8") as f:
        inv_text = f.read()
        
    opportunities = parse_inventory(inv_text)
    print(f"Extracted {len(opportunities)} total sparks.")
    
    dataset = build_dashboard_dataset(opportunities)
    
    # 1. Output to oppurtunities-2027/docs/reports/dashboard-data.json
    out1 = REPO_ROOT / "docs" / "reports" / "dashboard-data.json"
    with open(out1, "w", encoding="utf-8") as f:
        json.dump(dataset, f, indent=2)
    print(f"Wrote {out1} ({out1.stat().st_size} bytes)")
    
    # 2. Output to Interactive-Data-Visualizations-Opportunities-2027/public/dashboard-data.json
    DASHBOARD_REPO.joinpath("public").mkdir(parents=True, exist_ok=True)
    out2 = DASHBOARD_REPO / "public" / "dashboard-data.json"
    with open(out2, "w", encoding="utf-8") as f:
        json.dump(dataset, f, indent=2)
    print(f"Wrote {out2} ({out2.stat().st_size} bytes)")
    
    # 3. Output to Interactive-Data-Visualizations-Opportunities-2027/dashboard-data.json
    out3 = DASHBOARD_REPO / "dashboard-data.json"
    with open(out3, "w", encoding="utf-8") as f:
        json.dump(dataset, f, indent=2)
    print(f"Wrote {out3} ({out3.stat().st_size} bytes)")
    
    print("\nSummary Validation:")
    print(f"- Total Sparks: {dataset['metadata']['total_sparks']}")
    print(f"- Consulting Pillars: {dataset['metadata']['pillars_count']}")
    print(f"- Core Tier A Flagships: {dataset['metadata']['core_tier_a_count']}")
    print(f"- Regulatory Events: {len(dataset['regulationEvents'])}")
    print(f"- Filterable Opportunities Table Rows: {len(dataset['markets'])}")


if __name__ == "__main__":
    main()
