"""Generate the OP-ITG-017 MXC Hyper-V JIT Scale-to-Zero Production Images Kickoff PPTX."""

from pathlib import Path
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor

OUT_PATH = Path(
    "opportunities/OP-ITG-017_MXC_HyperV_JIT_Scale_to_Zero/MXC_HyperV_Kickoff_2027.pptx"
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
    p.text = "OP-ITG-017: MXC Hyper-V JIT Scale-to-Zero"
    p.font.size = Pt(38)
    p.font.bold = True
    p.font.color.rgb = TEXT_LIGHT
    p2 = tf.add_paragraph()
    p2.text = "Well-Tuned Operational Production Images (<500ms Wake) — Kickoff"
    p2.font.size = Pt(22)
    p2.font.color.rgb = ACCENT_SKY
    p2.space_before = Pt(14)
    p3 = tf.add_paragraph()
    p3.text = "CBa Consult  |  CTO, CIO & CISO  |  2027"
    p3.font.size = Pt(15)
    p3.font.color.rgb = TEXT_MUTED
    p3.space_before = Pt(24)

    # Slide 2: Executive Summary
    s2 = prs.slides.add_slide(blank)
    set_dark_bg(s2)
    add_header(
        s2,
        "Executive Summary: Operational Production Images",
        "Stage 18 Complete (mdresch/mxc) · <300ms Wake & Sterile .avhdx Reset",
    )
    add_bullets(
        s2,
        [
            "Not generic sandboxes—well-tuned, deterministic Windows operational production images.",
            "Scale-to-zero efficiency with <500ms (<300ms verified) just-in-time wake and sterile .avhdx reset.",
            "Bundled inside OP-ITG-013 (Digital Labor) and OP-ITG-018 (MIP) with 100% pass-through infra billing.",
        ],
    )

    # Slide 3: Golden Image Baking Matrix
    s3 = prs.slides.add_slide(blank)
    set_dark_bg(s3)
    add_header(
        s3,
        "Golden Image Baking Matrix",
        "Purpose-Built Windows Images for Every Workload Tier",
    )
    add_bullets(
        s3,
        [
            "1. Developer Image (Windows + Full Dev Toolchain): IDE, Git, compilers, and debugging tools for build/test.",
            "2. Production Base Image (Stripped-Down Windows): Zero developer tools, minimal attack surface, hardened OS.",
            "3. Production Node.js Image: Stripped-down Windows + pinned Node.js runtime for JS/TS services & agents.",
            "4. Production Python Image: Stripped-down Windows + pinned Python runtime for AI/ML, ADPA & data pipelines.",
            "5. Custom Production Runtime Images: Tailored stripped-down Windows images per client production requirements.",
        ],
        font_size=15,
    )

    # Slide 4: Security & WORM Telemetry
    s4 = prs.slides.add_slide(blank)
    set_dark_bg(s4)
    add_header(
        s4,
        "Security, Isolation & ICT-Gov WORM Telemetry",
        "EU AI Act, DORA/NIS2 & ISO/IEC 42001 Alignment",
    )
    add_bullets(
        s4,
        [
            "Strict network egress isolation and zero-persistent-state execution between runs.",
            "No developer tools or compilers in production images—eliminating living-off-the-land attack vectors.",
            "Automated WORM telemetry streamed to ICT-Gov for tamper-evident audit trails.",
        ],
    )

    # Slide 5: 60-Min Kickoff Agenda & Sprint
    s5 = prs.slides.add_slide(blank)
    set_dark_bg(s5)
    add_header(
        s5,
        "Kickoff Agenda (60 Min) & 2–3 Week Benchmark Sprint",
        "Scope: €2,000–€4,500 Benchmark Sprint  |  €4,000–€15,000+ Full Integration",
    )
    add_bullets(
        s5,
        [
            "00–15 min: Confirm target workloads & golden image tiers (Dev vs. Stripped Prod Node.js / Python).",
            "15–35 min: Lock OS hardening, network egress rules, and .avhdx reset SLAs.",
            "35–50 min: Define Week 1–3 Benchmark Sprint milestones (<500ms wake verification).",
            "50–60 min: Sign off pre-kickoff checklist & OP-ITG-013/018 integration owners.",
        ],
    )

    # Slide 6: Pre-Kickoff Checklist
    s6 = prs.slides.add_slide(blank)
    set_dark_bg(s6)
    add_header(s6, "Pre-Kickoff Checklist", "Required Inputs for Week 1 Image Baking")
    add_bullets(
        s6,
        [
            "Pinned runtime versions (Node.js LTS, Python 3.x, or custom production dependencies).",
            "Windows licensing & base ISO/VHDX image source.",
            "Network egress allowlist & Purview/DLP data-boundary rules.",
            "Target Hyper-V host specs & pass-through infra billing confirmation.",
        ],
    )

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    prs.save(OUT_PATH)
    print(f"Saved {OUT_PATH}")


if __name__ == "__main__":
    main()
