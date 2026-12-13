"""Generate the OP-FIN-011 Intelligence Capital Measurement Kickoff PowerPoint presentation."""

from pathlib import Path
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor

OUT_PATH = Path(
    "opportunities/OP-FIN-011_Intelligence_Capital_Measurement/Intelligence_Capital_Kickoff_2027.pptx"
)

BG_DARK = RGBColor(15, 23, 42)
ACCENT_SKY = RGBColor(56, 189, 248)
TEXT_LIGHT = RGBColor(241, 245, 249)
TEXT_MUTED = RGBColor(148, 163, 184)


def set_dark_bg(slide) -> None:
    fill = slide.background.fill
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
    p.text = "OP-FIN-011: AI Intelligence Capital Measurement"
    p.font.size = Pt(38)
    p.font.bold = True
    p.font.color.rgb = TEXT_LIGHT
    p2 = tf.add_paragraph()
    p2.text = "Materializing AI ROI via 1,500-Hr CoS Rates & Productive Reinvestment (SIDPA)"
    p2.font.size = Pt(21)
    p2.font.color.rgb = ACCENT_SKY
    p2.space_before = Pt(14)
    p3 = tf.add_paragraph()
    p3.text = "CBa Consult  |  Group CFO, CIO & Chief AI Officer  |  2027"
    p3.font.size = Pt(15)
    p3.font.color.rgb = TEXT_MUTED
    p3.space_before = Pt(24)

    # Slide 2: The Problem & Materialization Rule
    s2 = prs.slides.add_slide(blank)
    set_dark_bg(s2)
    add_header(s2, "The Core Problem: Phantom AI ROI", "Why 'Hours Saved' Alone Never Hits the P&L")
    add_bullets(
        s2,
        [
            "Most AI business cases multiply 'hours saved' by arbitrary salary figures—producing phantom savings.",
            "The Materialization Rule: Time saved by AI only materializes as financial ROI when reinvested into productive work or converted into billable hours.",
            "If freed capacity sits idle or is absorbed by non-billable admin, Materialized ROI = €0 (minus AI token/governance cost).",
        ],
    )

    # Slide 3: The Measurement Formula
    s3 = prs.slides.add_slide(blank)
    set_dark_bg(s3)
    add_header(
        s3,
        "The OP-FIN-011 Measurement Formula",
        "Grounded in OP-FIN-010's 1,500 Productive Hrs/Yr CoS Baseline",
    )
    add_bullets(
        s3,
        [
            "Materialized AI ROI = (Reinvested Productive Hrs × CoS Hourly Rate) + (Incremental Billable Hrs × External Sale Price) − AI/Agent Cost.",
            "Denominator: 1,500 productive hours/year (holiday, study, sickness, and admin already excluded).",
            "Cost Avoidance: Reinvested internal work valued at CoS Hourly Rate (e.g., €95.69/hr).",
            "Revenue Expansion: Incremental client/subsidiary work valued at External Sale Price (e.g., €191.38/hr at 50% margin).",
        ],
    )

    # Slide 4: Worked Example
    s4 = prs.slides.add_slide(blank)
    set_dark_bg(s4)
    add_header(
        s4,
        "Worked Example: 20 Hours/Month Saved",
        "NL-BV-01 Senior Cloud & AI Engineer (€95.69/hr CoS · €191.38/hr Sale · €250/mo AI Cost)",
    )
    add_bullets(
        s4,
        [
            "Scenario A (Unreinvested / Idle): 0 hrs reinvested -> €0.00 gross − €250.00 AI cost = −€250.00/mo.",
            "Scenario B (Reinvested Productive Work): 20 hrs × €95.69/hr = €1,913.80 − €250.00 = +€1,663.80/mo.",
            "Scenario C (Converted to Billable Hours): 20 hrs × €191.38/hr = €3,827.60 − €250.00 = +€3,577.60/mo.",
        ],
    )

    # Slide 5: Engagement Phases
    s5 = prs.slides.add_slide(blank)
    set_dark_bg(s5)
    add_header(s5, "OP-FIN-011 Engagement Phases", "From Baseline Diagnostic to Continuous MIP Governance")
    add_bullets(
        s5,
        [
            "Phase 0 — Baseline & Time-Capture Diagnostic (Weeks 1–3): Map roles to OP-FIN-010 1,500-hr CoS rates & baseline AI/agent usage.",
            "Phase 1 — SIDPA Telemetry & ROI Integration (Weeks 4–9): Connect SIDPA telemetry to timesheets/ERP to track reinvested & billable hours.",
            "Ongoing — MIP 4-Week Governance (OP-ITG-018): Monthly CFO/CAIO review of materialized ROI, retiring low-ROI agents.",
        ],
    )

    # Slide 6: Kickoff Next Steps
    s6 = prs.slides.add_slide(blank)
    set_dark_bg(s6)
    add_header(s6, "Kickoff Action Items & Data Needed", "Week 1 Readiness")
    add_bullets(
        s6,
        [
            "Confirm target departments & roles (Finance, HR, Legal, ICT) from OP-FIN-010 Rate Card.",
            "Identify timesheet / project-billing source for billable-hour conversion tracking.",
            "Approve Phase 0 3-week diagnostic cadence and Week 3 executive readout.",
        ],
    )

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    prs.save(OUT_PATH)
    print(f"Saved {OUT_PATH}")


if __name__ == "__main__":
    main()
