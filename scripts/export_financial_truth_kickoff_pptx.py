"""Generate the Financial Truth (OP-FIN-010 / OP-FIN-009) Kickoff PowerPoint presentation."""

from pathlib import Path
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor

OUT_PATH = Path("docs/proposals/Financial_Truth_Kickoff_2027.pptx")

BG_DARK = RGBColor(15, 23, 42)      # #0F172A
ACCENT_SKY = RGBColor(56, 189, 248) # #38BDF8
ACCENT_EMERALD = RGBColor(52, 211, 153)
TEXT_LIGHT = RGBColor(241, 245, 249)
TEXT_MUTED = RGBColor(148, 163, 184)


def set_dark_bg(slide) -> None:
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = BG_DARK


def add_header(slide, title_text: str, subtitle_text: str = "") -> None:
    tb = slide.shapes.add_textbox(Inches(0.7), Inches(0.45), Inches(11.9), Inches(1.0))
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = title_text
    p.font.size = Pt(28)
    p.font.bold = True
    p.font.color.rgb = TEXT_LIGHT
    if subtitle_text:
        p2 = tf.add_paragraph()
        p2.text = subtitle_text
        p2.font.size = Pt(14)
        p2.font.color.rgb = ACCENT_SKY


def add_bullets(slide, items: list[str], top: float = 1.6, font_size: int = 16) -> None:
    tb = slide.shapes.add_textbox(Inches(0.8), Inches(top), Inches(11.7), Inches(5.2))
    tf = tb.text_frame
    tf.word_wrap = True
    for i, item in enumerate(items):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = f"•  {item}"
        p.font.size = Pt(font_size)
        p.font.color.rgb = TEXT_LIGHT
        p.space_after = Pt(12)


def main() -> None:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]

    # Slide 1: Title
    s1 = prs.slides.add_slide(blank)
    set_dark_bg(s1)
    tb = s1.shapes.add_textbox(Inches(1.0), Inches(2.2), Inches(11.3), Inches(3.2))
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = "Financial Truth (OP-FIN-010 / OP-FIN-009)"
    p.font.size = Pt(40)
    p.font.bold = True
    p.font.color.rgb = TEXT_LIGHT
    p2 = tf.add_paragraph()
    p2.text = "7-Layer Statutory Rate & Layer 1 OECD BEPS Action 10 OTP Engine — Kickoff"
    p2.font.size = Pt(22)
    p2.font.color.rgb = ACCENT_SKY
    p2.space_before = Pt(14)
    p3 = tf.add_paragraph()
    p3.text = "CBa Consult  |  Group CFO, Head of Tax & Corporate Controller  |  2027"
    p3.font.size = Pt(15)
    p3.font.color.rgb = TEXT_MUTED
    p3.space_before = Pt(24)

    # Slide 2: Executive Summary
    s2 = prs.slides.add_slide(blank)
    set_dark_bg(s2)
    add_header(
        s2,
        "Executive Summary: Why Act Now",
        "The 2027 Regulatory Triad & Independent Pre-Assurance Positioning",
    )
    add_bullets(
        s2,
        [
            "OECD Pillar Two: Quarterly 15% GloBE Effective Tax Rate (ETR) calculations.",
            "EU ViDA: Continuous e-invoicing and digital reporting mandates.",
            "Real-Time Tax Audits: Automated cross-checks (Belastingdienst, HMRC, IRS) flagging year-end TP true-ups.",
            "Big Four Independence Firewall: Statutory auditors cannot design/operate the controls they audit (EU Reg 537/2014, Dutch Wta Art. 24b).",
            "CBa Consult Solution: Real-time 7-Layer Statutory Rate & OTP Engine over 1,500 productive hrs/yr.",
        ],
    )

    # Slide 3: 7-Layer Model
    s3 = prs.slides.add_slide(blank)
    set_dark_bg(s3)
    add_header(
        s3,
        "The 7-Layer Statutory Rate & Direct Overhead Model",
        "Granular GL Sub-Ledger Mapping (4010–4240, 8010, 8900, 1300, 2110–2130)",
    )
    add_bullets(
        s3,
        [
            "Layer 1 — OTP Global (GL 8900): OECD BEPS Action 10 arm's-length cost-plus markup.",
            "Layer 2 — Country (GL 4110): Employer social security & payroll taxes.",
            "Layer 3 — Sector (GL 4120): Industry-specific risk & insurance premiums.",
            "Layer 4 — CLA / CAO (GL 4130): Collective Labor Agreement loads (e.g., 8% holiday allowance).",
            "Layer 5 & 6 — Entity (GL 4140) & Department (GL 4150): Legal entity & cost center allocation.",
            "Layer 7 — Employment Contract: FTE scaling over 1,500 productive hours/year.",
            "Direct Overheads (GL 4210–4240): Laptop, Study, Licenses, Company Car (€700/mo or €1,200/mo Director).",
        ],
        font_size=15,
    )

    # Slide 4: Multi-Dossier Example
    s4 = prs.slides.add_slide(blank)
    set_dark_bg(s4)
    add_header(
        s4,
        "Worked Example: Multi-Dossier Intercompany Invoicing",
        "Employing Entity NL-BV-01 Invoicing Foreign Subsidiaries",
    )
    add_bullets(
        s4,
        [
            "Dossier A (NL-BV-01 -> DE-GmbH-02, Routine IT): €85k base -> €124.5k cost base + 5% OTP = €130,725/yr (€87.15/hr).",
            "Dossier B (NL-BV-01 -> UK-Ltd-03, Specialized AI/Tax, 0.8 FTE): €110k base -> €161.6k cost base + 8% OTP = €174,528/yr (€145.44/hr).",
            "Synchronized 4-4-5 Quarterly Accruals & 12-Period Equal Payroll GL Schedule.",
            "Live interactive simulator available at /rate-engine.",
        ],
    )

    # Slide 5: 60-Min Kickoff Agenda
    s5 = prs.slides.add_slide(blank)
    set_dark_bg(s5)
    add_header(s5, "Kickoff Meeting Agenda (60 Minutes)", "Aligning Finance, Tax, Controller & Payroll")
    add_bullets(
        s5,
        [
            "00–10 min: Executive Alignment & 2027 Triggers (Group CFO / CBa Lead)",
            "10–25 min: 7-Layer Rate & OTP Scope Walkthrough (Head of Tax / CBa Lead)",
            "25–40 min: Data, Payroll (23rd) & Close (3rd+) Mapping (Controller / Payroll Lead)",
            "40–50 min: Phase 0 Diagnostic Plan — Weeks 1–3 (CBa Lead)",
            "50–60 min: Risks, Governance & Next Steps (All)",
        ],
    )

    # Slide 6: Phase 0 Timeline & Checklist
    s6 = prs.slides.add_slide(blank)
    set_dark_bg(s6)
    add_header(
        s6,
        "Phase 0 Diagnostic (2–3 Weeks) & Pre-Kickoff Checklist",
        "Scope: €3,500–€5,000  |  Pathway to 6–8 Week Phase 1 Engine Build",
    )
    add_bullets(
        s6,
        [
            "Week 1: Inventory legal entities, country statutory rates, CLA/CAO tables, and OTP policies.",
            "Week 2: Map 23rd payroll -> 3rd+ monthly close, 4-4-5 calendar, and GL sub-ledger codes.",
            "Week 3: Executive readout + live /rate-engine benchmark across sample dossiers.",
            "Pre-Kickoff Checklist: Entity matrix, rate tables, overhead benchmarks, OTP policy, GL CoA, 4-4-5 dates.",
        ],
    )

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    prs.save(OUT_PATH)
    print(f"Saved {OUT_PATH}")


if __name__ == "__main__":
    main()
