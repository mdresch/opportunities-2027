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

## 3. Standard Design Tokens

```css
/* Core Color Palette */
--color-abyss:         #041010;  /* Deepest cosmic black */
--color-dark-teal:     #082020;  /* Muted nocturnal teal */
--color-cosmic-glow:   #0d3835;  /* Subtle radial gradient highlight */
--color-text-dark:     #111827;  /* High-contrast off-black */
--color-text-muted:    #4b5563;  /* Subtitle and narrative secondary */
--color-border-subtle: #e5e7eb;  /* 1px structural dividing lines */

/* 4-Pillar Accent Spectrum */
--pillar-1-fill:       #d1f2e7;  /* Celadon Mint */
--pillar-1-accent:     #00a887;  /* Sharp Emerald */
--pillar-2-fill:       #c7f1f0;  /* Aqua / Seafoam */
--pillar-2-accent:     #009698;  /* Deep Cyan */
--pillar-3-fill:       #c4e8f8;  /* Sky / Cerulean */
--pillar-3-accent:     #0284c7;  /* Vivid Blue */
--pillar-4-fill:       #d6e3f8;  /* Periwinkle */
--pillar-4-accent:     #2563eb;  /* Royal Blue */
```

---

## 4. How to Generate Client Deliverables Using This Standard

1. **Duplicate Template:** Make a copy of `Executive_Report_Design_Template_Amplified_Firm.html` in `docs/reports/` for the target opportunity (e.g. `OP_HR_016_Executive_Readout.html` or `OP_LEG_007_Purview_Architecture.html`).
2. **Update Cover & Metadata:** Customize the Title, Subtitle, Client Entity, and Date.
3. **Populate Narrative & Quotes:** Fill the left 58% column with analytical findings and place direct client stakeholder interview quotes in the right 38% column.
4. **Tune Implication Cards:** Set the single punchline takeaway in the bottom card of each section.
5. **Print to PDF:** Open in Chrome or Edge and select **Print → Save as PDF** (`A4`, Margins: `None`, Background Graphics: `Checked`).
