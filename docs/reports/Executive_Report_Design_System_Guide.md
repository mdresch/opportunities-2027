# Executive Report Design System Guide — The Amplified Advisory Standard

**Specification Source:** Harvey AI × TITANS *"The Amplified Firm: What AI Makes Possible for Boutique and Mid-Sized Law Firms"* (November 2026).  
**Template Implementation:** [`docs/reports/Executive_Report_Design_Template_Amplified_Firm.html`](Executive_Report_Design_Template_Amplified_Firm.html)  
**Target Format:** High-Fidelity A4 Executive Readout (Print-Ready PDF & Responsive HTML).

---

## 1. Architectural Philosophy: The "Boutique Editorial" Balance

Traditional management consulting deliverables suffer from two extremes:
1. **The Corporate Slide Deck Syndrome:** Crammed 10pt bullet points, disjointed PowerPoint shapes, and shallow depth.
2. **The Tech Startup Whitepaper:** Flashy gradients, low-contrast text, lack of fiduciary gravity.

The **Amplified Advisory Standard** achieves the balance demanded by C-Suite executives, General Counsel, and Managing Partners:
* **Intellectual Weight:** Classical, authoritative serif typography (`Newsreader` / `Georgia`) for headings and quotes.
* **Modern Readability:** Clean, human-centered sans-serif (`Inter`) with generous vertical leading (`1.62`) for analytical prose.
* **Deliberate Asymmetry:** Marrying **objective analytical framework rigor** with **verbatim human peer testimony** on every page.

---

## 2. The Four Signature Design Elements

```
┌────────────────────────────────────────────────────────────────────────┐
│                      THE 4 SIGNATURE DESIGN PILLARS                    │
├────────────────────────────────┬───────────────────────────────────────┤
│ A. Asymmetric Two-Column Grid  │ 58% Analytical Body / 38% Quotes with │
│                                │ 3px Solid Vertical Accent Bars        │
├────────────────────────────────┼───────────────────────────────────────┤
│ B. Radial Framework Wheel      │ Concentric Segmented Polar Model with │
│                                │ Top-Right Corner Breadcrumb Segments  │
├────────────────────────────────┼───────────────────────────────────────┤
│ C. Bottom Implication Card     │ Full-Width Shaded Container with Bold │
│                                │ Uppercase Header & Italic Takeaway    │
├────────────────────────────────┼───────────────────────────────────────┤
│ D. Dark Cosmic Bookends        │ Deep Radial Gradient (#051616 → #0209)│
│                                │ Framing Warm Alabaster Inner Pages    │
└────────────────────────────────┴───────────────────────────────────────┘
```

### Signature A: The Asymmetric Two-Column Rhythm (58% / 38%)
* **CSS Class:** `.two-column-layout` (Grid with `58% 38%` and `4%` gap).
* **Left Column (`.col-analysis`):** In-depth management consulting narrative explaining trade-offs, regulatory mechanisms (e.g. EU Pay Transparency, WOR Art. 27, IFRS 18), and operating logic.
* **Right Column (`.col-quotes`):** Stack of `.quote-card` blocks featuring:
  * A **3px solid left accent border** in the active pillar color (`--pillar-1-accent`).
  * Editorial serif quote body (`.quote-text`).
  * Bold, uppercase sans-serif speaker title (`.quote-author`) and muted affiliation (`.quote-affiliation`).

### Signature B: The Radial Framework Wheel
* **CSS Class:** `.radial-svg` (Embedded vector graphics centered on Page 2).
* **Structure:**
  * **Core Hub:** The central thesis (*The Amplified Firm* or *Autonomous Accounting Readiness*).
  * **Inner Ring:** The 4 strategic pillars.
  * **Middle Ring:** The 16 individual operational capabilities/outcomes.
  * **Outer Perimeter Ring:** The 6 governing environmental conditions.
* **Corner Breadcrumbs (`.page-corner-indicator`):** On individual pillar pages, a miniature 24px SVG quadrant in the top-right header visually highlights which slice of the wheel the current page addresses.

### Signature C: The Full-Width Bottom "Implication" Card
* **CSS Class:** `.implication-card`.
* **Visual Styling:** Soft pastel background tint (`#f0fdf9`), fine 1px border (`#ccfbf1`), with 18px horizontal padding.
* **Component Rhythm:**
  * **Tag:** `.implication-header` (`7.5pt`, letter-spacing `2.2px`, uppercase, bold accent color).
  * **Summary:** `.implication-content` (`9.8pt`, serif, italic, dark teal text).
* **Fiduciary Purpose:** Guarantees that even if an executive skims the page in 5 seconds, the bottom line is unmistakable.

### Signature D: The Dark "Bookend" Theme Inversion
* **CSS Class:** `.sheet-dark`.
* **Visual Palette:** Deep abyss radial gradient from `#0d3835` (subtle teal light source) to `#020909` (infinite deep black), accented by 1px circular orbital rings (`.orbital-ring`).
* **Cover Page:** Crisp boxed logo (`.brand-badge`), 42pt editorial title (`.cover-title`), 2px teal divider rule (`.cover-rule`), and italic subtitle.
* **Conclusion Page:** Mirrors the cover aesthetic, featuring **"The Path Forward"** with oversized green tabular numerals (`01`, `02`, `03`) and concrete action imperatives.

---

## 3. Standard CBa Consult Design Tokens

```css
/* Core CBa Consult Corporate Palette (from repo executive briefs) */
--cba-navy-darkest:    #0a1727;  /* Deepest midnight navy */
--cba-navy-primary:    #10253f;  /* Signature CBa Brand Navy */
--cba-navy-subhead:    #142a48;  /* Heading and card anchor navy */
--cba-text-dark:       #17243a;  /* High-contrast dark slate body text */
--cba-text-muted:      #40536b;  /* Secondary narrative & subtitle text */
--cba-border-subtle:   #dae3e9;  /* 1px card & table dividing lines */

/* Signature CBa Mint & Fiduciary Teal Accents */
--cba-mint-bright:     #64d4c4;  /* Eyebrow, ring, & tag mint */
--cba-mint-rule:       #48c5b2;  /* 3px signature accent rule line */
--cba-teal-deep:       #075d68;  /* Deep fiduciary subhead & pill color */
--cba-teal-mid:        #0c8b82;  /* Metric & left-border quote accent */
--cba-blue-accent:     #0052cc;  /* Enterprise PO & rail blue */

/* 4-Pillar Functional Tints */
--pillar-1-fill:       #cff4ee;  /* Mint Tint (Finance & Continuous Close) */
--pillar-1-accent:     #0c8b82;
--pillar-2-fill:       #eef5f7;  /* Ice Blue (Operations & Capacity) */
--pillar-2-accent:     #0052cc;
--pillar-3-fill:       #dff3f0;  /* Seafoam Tint (People & Governance) */
--pillar-3-accent:     #075d68;
--pillar-4-fill:       #e0ebf8;  /* Navy Tint (Strategy & Org Intelligence) */
--pillar-4-accent:     #10253f;
```

---

## 4. Official CBa Consult Tagline Architecture

When producing executive briefs and readouts, use CBa Consult’s authentic branding hierarchy:

1. **Primary Firm Tagline:**  
   > **“Bridging Operational Reality to Financial Truth.”**  
   *Use on executive covers, board summaries, and continuous close readouts.*

2. **Core Fiduciary Value Proposition:**  
   > *“Turning proprietary domain expertise into independent, conflict-free diagnostics and governed execution—from diagnostic wedge to recurring scale.”*  
   *Use as the primary cover subtitle or opening executive charter statement.*

3. **Practice Signature Eyebrows:**  
   * `CBa Consult · Strategic Management Advisory`  
   * `Independent Fiduciary Practice · 100% Conflict-Free Statutory Partner`  
   * `Autonomous Accounting & Fiduciary Governance Standard`

---

## 5. How to Generate Client Deliverables Using This Standard

1. **Duplicate Template:** Make a copy of `Executive_Report_Design_Template_Amplified_Firm.html` in `docs/reports/` for the target opportunity (e.g. `OP_HR_016_Executive_Readout.html` or `OP_LEG_007_Purview_Architecture.html`).
2. **Update Cover & Metadata:** Customize the Title, Subtitle, Client Entity, and Date.
3. **Populate Narrative & Quotes:** Fill the left 58% column with analytical findings and place direct client stakeholder interview quotes in the right 38% column.
4. **Tune Implication Cards:** Set the single punchline takeaway in the bottom card of each section.
5. **Print to PDF:** Open in Chrome or Edge and select **Print → Save as PDF** (`A4`, Margins: `None`, Background Graphics: `Checked`).
