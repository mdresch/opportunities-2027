"""Generate a formula-driven 2027 Sample Rate Card Excel workbook (.xlsx)."""

from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment

OUT_PATH = Path("docs/proposals/Sample_Rate_Card_2027.xlsx")

ROLES = [
    ("Finance", "Finance Director", 135000, 14400),
    ("Finance", "Corporate Controller", 95000, 8400),
    ("Finance", "Senior Tax & TP Specialist", 88000, 8400),
    ("HR", "HR Director (CHRO)", 125000, 14400),
    ("HR", "HR Business Partner", 75000, 8400),
    ("HR", "Payroll & Compensation Specialist", 62000, 8400),
    ("Legal", "General Counsel / Legal Director", 140000, 14400),
    ("Legal", "Senior AI & Privacy Counsel", 105000, 8400),
    ("Legal", "Compliance & Contract Manager", 78000, 8400),
    ("ICT", "Enterprise Architect / CIO", 130000, 14400),
    ("ICT", "Senior Cloud & AI Engineer", 85000, 8400),
    ("ICT", "Security & Governance Analyst", 72000, 8400),
    ("ICT / PMO", "Junior Project Manager", 52000, 8400),
    ("ICT / PMO", "Project Manager", 72000, 8400),
    ("ICT / PMO", "PMO Officer", 60000, 8400),
    ("Finance", "Payroll Administrator", 48000, 8400),
    ("Finance", "Transfer Price Administrator", 54000, 8400),
    ("Finance", "Transfer Price Director", 130000, 14400),
]


def main() -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "2027 Rate Card"

    headers = [
        "Department",
        "Job Title",
        "Base Gross (€/yr)",
        "Layers 2-6 (40%)",
        "Laptop/Study/Lic (€/yr)",
        "Company Car (€/yr)",
        "Cost Base (€/yr)",
        "L1 OTP Markup (8%)",
        "Total IC Chargeback (€/yr)",
        "CoS Hourly Rate (€/hr)",
        "External Sale Price (50% Margin)",
    ]

    header_fill = PatternFill(start_color="0F172A", end_color="0F172A", fill_type="solid")
    header_font = Font(color="FFFFFF", bold=True)

    ws.append(headers)
    for col_idx in range(1, len(headers) + 1):
        cell = ws.cell(row=1, column=col_idx)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", wrap_text=True)

    for row_idx, (dept, title, base, car) in enumerate(ROLES, start=2):
        ws.append([
            dept,
            title,
            base,
            f"=C{row_idx}*0.40",
            5500,  # Laptop 1200 + Study 2500 + Licenses 1800
            car,
            f"=C{row_idx}+D{row_idx}+E{row_idx}+F{row_idx}",
            f"=G{row_idx}*0.08",
            f"=G{row_idx}+H{row_idx}",
            f"=I{row_idx}/1500",
            f"=J{row_idx}/(1-0.50)",
        ])
        for col_idx in range(3, 12):
            ws.cell(row=row_idx, column=col_idx).number_format = "€#,##0.00"

    for col in ws.columns:
        max_len = max(len(str(c.value or "")) for c in col)
        ws.column_dimensions[col[0].column_letter].width = max(max_len + 4, 14)

    # Tab 2: Methodology & 7 Layers
    ws_meth = wb.create_sheet("Methodology & 7 Layers")
    meth_headers = ["Layer / Component", "GL Code", "Formula / Rate", "Description"]
    ws_meth.append(meth_headers)
    for c in range(1, 5):
        cell = ws_meth.cell(row=1, column=c)
        cell.fill = header_fill
        cell.font = header_font
    meth_rows = [
        ("Base Gross Salary", "4010", "Input (€/yr)", "Annual gross base compensation"),
        ("Layer 1: OTP Global", "8900", "8% of Cost Base", "OECD BEPS Action 10 arm's-length markup"),
        ("Layer 2: Country Statutory", "4110", "22% of Base", "Employer social security & payroll tax"),
        ("Layer 3: Sector Premium", "4120", "2% of Base", "Industry risk & insurance premiums"),
        ("Layer 4: CLA / CAO Load", "4130", "8% of Base", "Holiday allowance & CAO provisions"),
        ("Layer 5: Entity Overhead", "4140", "5% of Base", "Legal employing entity overhead"),
        ("Layer 6: Dept Allocation", "4150", "3% of Base", "Cost center allocation"),
        ("Layer 7: Contract / FTE", "—", "1,500 hrs × FTE", "Productive capacity denominator (2,080 gross - 580 non-billable)"),
        ("OH: Laptop / Hardware", "4210", "€1,200 / yr", "Amortized endpoint hardware & MDM"),
        ("OH: Study / Training", "4220", "€2,500 / yr", "Annual upskilling & compliance training"),
        ("OH: Licenses (SaaS/M365)", "4230", "€1,800 / yr", "Per-seat M365, Copilot & ERP licenses"),
        ("OH: Company Car", "4240", "€8,400 / €14,400", "€700/mo standard or €1,200/mo Director"),
        ("External Sale Price", "—", "CoS / (1 - 50%)", "50% Gross Margin on Sale Price (2 × CoS)"),
    ]
    for r in meth_rows:
        ws_meth.append(list(r))
    for col in ws_meth.columns:
        max_len = max(len(str(c.value or "")) for c in col)
        ws_meth.column_dimensions[col[0].column_letter].width = max(max_len + 4, 16)

    # Tab 3: 12-Period GL Schedule (Default €85,000 Senior Cloud & AI Engineer)
    ws_gl = wb.create_sheet("12-Period GL Schedule")
    gl_headers = ["GL Code", "Account / Line Item", "Total (Annual)"] + [f"P{i:02d}" for i in range(1, 13)]
    ws_gl.append(gl_headers)
    for c in range(1, len(gl_headers) + 1):
        cell = ws_gl.cell(row=1, column=c)
        cell.fill = header_fill
        cell.font = header_font
    gl_rows = [
        ("8010", "P&L: IC Revenue (Cost Recovery)", 132900),
        ("8900", "P&L: Layer 1 OTP Markup (8%)", 10632),
        ("4010", "P&L: Base Gross Salary", 85000),
        ("4110", "P&L: L2 Country Statutory (22%)", 18700),
        ("4120", "P&L: L3 Sector Premium (2%)", 1700),
        ("4130", "P&L: L4 CLA / CAO Load (8%)", 6800),
        ("4140", "P&L: L5 Entity Overhead (5%)", 4250),
        ("4150", "P&L: L6 Dept Allocation (3%)", 2550),
        ("4210", "P&L: OH Laptop / Hardware", 1200),
        ("4220", "P&L: OH Study / Training", 2500),
        ("4230", "P&L: OH Licenses (SaaS/M365)", 1800),
        ("4240", "P&L: OH Company Car (€700/mo)", 8400),
        ("1300", "BS: Intercompany Receivable", 143532),
        ("2110", "BS: Accrued Salary Payable", 85000),
        ("2120", "BS: Accrued Statutory & CLA (L2-L4)", 27200),
        ("2130", "BS: Accrued Org & OH (L5-L6 + OH)", 20700),
    ]
    for r_idx, (gl, label, annual) in enumerate(gl_rows, start=2):
        row_vals = [gl, label, annual] + [f"=C{r_idx}/12" for _ in range(12)]
        ws_gl.append(row_vals)
        for c in range(3, 16):
            ws_gl.cell(row=r_idx, column=c).number_format = "€#,##0.00"
    for col in ws_gl.columns:
        max_len = max(len(str(c.value or "")) for c in col)
        ws_gl.column_dimensions[col[0].column_letter].width = max(max_len + 4, 14)

    # Tab 4: 4-4-5 & Project Billing
    ws_proj = wb.create_sheet("4-4-5 & Project Billing")
    ws_proj.append(["Project / Subsidiary", "Actual Billable Hrs", "CoS Hourly Rate", "IC Invoice (1300)", "Cost Recovery (8010)", "L1 OTP (8900)"])
    for c in range(1, 7):
        cell = ws_proj.cell(row=1, column=c)
        cell.fill = header_fill
        cell.font = header_font
    ws_proj.append(["PRJ-DE-01 (DE-GmbH-02)", 80, "='2027 Rate Card'!J12", "=B2*C2", "=D2/1.08", "=D2-E2"])
    ws_proj.append(["PRJ-UK-02 (UK-Ltd-03)", 50, "='2027 Rate Card'!J12", "=B3*C3", "=D3/1.08", "=D3-E3"])
    ws_proj.append(["Total P01 Billed", "=SUM(B2:B3)", "='2027 Rate Card'!J12", "=SUM(D2:D3)", "=SUM(E2:E3)", "=SUM(F2:F3)"])
    for r in range(2, 5):
        for c in range(3, 7):
            ws_proj.cell(row=r, column=c).number_format = "€#,##0.00"
    for col in ws_proj.columns:
        max_len = max(len(str(c.value or "")) for c in col)
        ws_proj.column_dimensions[col[0].column_letter].width = max(max_len + 4, 16)

    # Tab 5: Robert Walters NL 2027 Accounting & Finance Benchmarks
    ws_rw = wb.create_sheet("Robert Walters NL 2027")
    rw_headers = [
        "Job Title",
        "Job Group",
        "Experience",
        "2027 Base Midpoint (€/yr)",
        "Car (€/yr)",
        "Cost Base (€/yr)",
        "Total IC Chargeback (+8% OTP)",
        "CoS Hourly Rate (€/hr)",
        "External Sale Price (50% Margin)",
    ]
    ws_rw.append(rw_headers)
    for c in range(1, len(rw_headers) + 1):
        cell = ws_rw.cell(row=1, column=c)
        cell.fill = header_fill
        cell.font = header_font
    rw_roles = [
        ("VP Finance / CFO", "Control", "9+ Years", 165000, 14400),
        ("Finance Director", "Control", "9+ Years", 150000, 14400),
        ("Group Controller", "Control", "9+ Years", 145000, 14400),
        ("Division Controller", "Control", "5-9 Years", 112500, 8400),
        ("Finance Manager", "Control", "5-9 Years", 107500, 8400),
        ("Business Controller", "Control", "5-9 Years", 102500, 8400),
        ("Financial Controller", "Control", "5-9 Years", 92500, 8400),
        ("Shared Services Director", "Accounting", "9+ Years", 150000, 14400),
        ("Shared Services Manager", "Accounting", "5-9 Years", 117500, 8400),
        ("Senior Financial Accountant", "Accounting", "5-9 Years", 82500, 8400),
        ("Management Accountant", "Accounting", "5-9 Years", 85000, 8400),
        ("FP&A Manager", "Planning", "5-9 Years", 105000, 8400),
        ("Business Analyst", "Planning", "5-9 Years", 87500, 8400),
        ("Financial Analyst", "Planning", "5-9 Years", 80000, 8400),
        ("General Ledger Accountant", "Accounting", "3-5 Years", 59000, 8400),
        ("Payroll Specialist", "Accounting", "3-5 Years", 58000, 8400),
        ("Payroll Officer", "Accounting", "3-5 Years", 54000, 8400),
        ("Accounts Payable Specialist", "Accounting", "3-5 Years", 52500, 8400),
    ]
    for r_idx, (title, grp, exp, base, car) in enumerate(rw_roles, start=2):
        ws_rw.append([
            title,
            grp,
            exp,
            base,
            car,
            f"=D{r_idx}*1.40+5500+E{r_idx}",
            f"=F{r_idx}*1.08",
            f"=G{r_idx}/1500",
            f"=H{r_idx}/(1-0.50)",
        ])
        for c in range(4, 10):
            ws_rw.cell(row=r_idx, column=c).number_format = "€#,##0.00"
    for col in ws_rw.columns:
        max_len = max(len(str(c.value or "")) for c in col)
        ws_rw.column_dimensions[col[0].column_letter].width = max(max_len + 4, 15)

    # Tab 6: Robert Walters UK 2027 Accounting & Finance Benchmarks (GBP)
    ws_uk = wb.create_sheet("Robert Walters UK 2027")
    uk_headers = [
        "Job Title",
        "Job Group",
        "2027 Base Midpoint (£/yr)",
        "Car (£/yr)",
        "Cost Base (£/yr)",
        "Total IC Chargeback (+8% OTP)",
        "CoS Hourly Rate (£/hr)",
        "External Sale Price (50% Margin)",
    ]
    ws_uk.append(uk_headers)
    for c in range(1, len(uk_headers) + 1):
        cell = ws_uk.cell(row=1, column=c)
        cell.fill = header_fill
        cell.font = header_font
    uk_roles = [
        ("CFO", "Large Enterprise (HC 250+)", 252500, 14400),
        ("Finance Director", "Large Enterprise (HC 250+)", 190000, 14400),
        ("Group Financial Controller", "Large Enterprise (HC 250+)", 155000, 14400),
        ("Head of Finance", "Large Enterprise (HC 250+)", 125000, 8400),
        ("Head of FP&A", "Large Enterprise (HC 250+)", 140000, 8400),
        ("Financial Controller", "Large Enterprise (HC 250+)", 115000, 8400),
        ("Finance Manager", "Large Enterprise (HC 250+)", 92500, 8400),
        ("FP&A Manager", "Large Enterprise (HC 250+)", 92500, 8400),
        ("Finance Business Partner", "Large Enterprise (HC 250+)", 82500, 8400),
        ("Financial Accountant", "Large Enterprise (HC 250+)", 72500, 8400),
        ("Management Accountant", "Large Enterprise (HC 250+)", 72500, 8400),
        ("Payroll Manager", "Large Enterprise (HC 250+)", 60000, 8400),
        ("Payroll Officer", "Large Enterprise (HC 250+)", 42500, 8400),
        ("Accounts Payable Manager", "Large Enterprise (HC 250+)", 50000, 8400),
        ("Chief Risk Officer", "Large Enterprise (HC 250+)", 207500, 14400),
        ("Head of IT Audit", "Large Enterprise (HC 250+)", 187500, 14400),
    ]
    for r_idx, (title, grp, base, car) in enumerate(uk_roles, start=2):
        ws_uk.append([
            title,
            grp,
            base,
            car,
            f"=C{r_idx}*1.28+5500+D{r_idx}",
            f"=E{r_idx}*1.08",
            f"=F{r_idx}/1500",
            f"=G{r_idx}/(1-0.50)",
        ])
        for c in range(3, 9):
            ws_uk.cell(row=r_idx, column=c).number_format = "£#,##0.00"
    for col in ws_uk.columns:
        max_len = max(len(str(c.value or "")) for c in col)
        ws_uk.column_dimensions[col[0].column_letter].width = max(max_len + 4, 15)

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT_PATH)
    print(f"Saved {OUT_PATH}")


if __name__ == "__main__":
    main()
