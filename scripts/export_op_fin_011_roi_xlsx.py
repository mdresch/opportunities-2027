"""Generate the OP-FIN-011 Intelligence Capital Measurement ROI Excel workbook (.xlsx)."""

from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment

OUT_PATH = Path(
    "opportunities/OP-FIN-011_Intelligence_Capital_Measurement/OP_FIN_011_Intelligence_Capital_ROI_Model.xlsx"
)


def main() -> None:
    wb = Workbook()
    header_fill = PatternFill(start_color="0F172A", end_color="0F172A", fill_type="solid")
    header_font = Font(color="FFFFFF", bold=True)

    # Tab 1: OP-FIN-011 ROI Calculator
    ws = wb.active
    ws.title = "OP-FIN-011 ROI Calculator"
    headers = [
        "Scenario",
        "Gross Hrs Freed",
        "Tag A: Productive Hrs",
        "Tag B: Billable Hrs",
        "Tag C: Idle/Admin Hrs",
        "CoS Hourly Rate (€/hr)",
        "External Sale Price (€/hr)",
        "Gross Materialized Value (€)",
        "AI/Agent Cost (€/mo)",
        "Net Materialized ROI (€/mo)",
    ]
    ws.append(headers)
    for c in range(1, len(headers) + 1):
        cell = ws.cell(row=1, column=c)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", wrap_text=True)

    scenarios = [
        ("A. Unreinvested (Idle / Admin)", 20, 0, 0, 20, 95.69, 191.38, 250),
        ("B. Reinvested Productive Work (Tag A)", 20, 20, 0, 0, 95.69, 191.38, 250),
        ("C. Converted to Billable Hours (Tag B)", 20, 0, 20, 0, 95.69, 191.38, 250),
        ("D. Mixed (10h Tag A + 10h Tag B + 5h Tag C)", 25, 10, 10, 5, 95.69, 191.38, 250),
    ]
    for r_idx, (name, gross, a_hrs, b_hrs, c_hrs, cos, sale, ai_cost) in enumerate(
        scenarios, start=2
    ):
        ws.append([
            name,
            gross,
            a_hrs,
            b_hrs,
            c_hrs,
            cos,
            sale,
            f"=(C{r_idx}*F{r_idx})+(D{r_idx}*G{r_idx})",
            ai_cost,
            f"=H{r_idx}-I{r_idx}",
        ])
        for c in (6, 7, 8, 9, 10):
            ws.cell(row=r_idx, column=c).number_format = "€#,##0.00"

    for col in ws.columns:
        max_len = max(len(str(c.value or "")) for c in col)
        ws.column_dimensions[col[0].column_letter].width = max(max_len + 4, 15)

    # Tab 2: Employee SI Self-Assessment
    ws_sa = wb.create_sheet("Employee SI Self-Assessment")
    sa_headers = [
        "Employee",
        "Department",
        "Time-Writing?",
        "Workflow / Agent ID",
        "Gross Hrs Freed",
        "Reinvestment Tag (A/B/C)",
        "Evidence / Project Code",
        "Manager HITL Sign-Off",
        "Applicable Rate (€/hr)",
        "Materialized ROI (€)",
    ]
    ws_sa.append(sa_headers)
    for c in range(1, len(sa_headers) + 1):
        cell = ws_sa.cell(row=1, column=c)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", wrap_text=True)

    sample_rows = [
        ("Senior Cloud & AI Engineer", "ICT", "Yes", "Agent-365-RAG-01", 20, "B", "PRJ-DE-01 (20h)", "Approved", 191.38),
        ("Corporate Controller", "Finance", "No", "Copilot-Close-02", 15, "A", "23rd->3rd+ Close Checklist", "Approved", 105.77),
        ("HR Business Partner", "HR", "No", "Copilot-HR-03", 8, "C", "Internal Learning", "Approved", 0.00),
    ]
    for r_idx, (emp, dept, tw, agent, hrs, tag, ev, signoff, rate) in enumerate(
        sample_rows, start=2
    ):
        ws_sa.append([
            emp,
            dept,
            tw,
            agent,
            hrs,
            tag,
            ev,
            signoff,
            rate,
            f'=IF(H{r_idx}="Approved",IF(OR(F{r_idx}="A",F{r_idx}="B"),E{r_idx}*I{r_idx},0),0)',
        ])
        ws_sa.cell(row=r_idx, column=9).number_format = "€#,##0.00"
        ws_sa.cell(row=r_idx, column=10).number_format = "€#,##0.00"

    for col in ws_sa.columns:
        max_len = max(len(str(c.value or "")) for c in col)
        ws_sa.column_dimensions[col[0].column_letter].width = max(max_len + 4, 15)

    # Tab 3: Dual-Track Verification (Epic 3)
    ws_dt = wb.create_sheet("Dual-Track Verification")
    dt_headers = [
        "Department Track",
        "Example Departments",
        "Primary ROI Tag",
        "Verification Method",
        "Evidence Reference",
        "Applicable Rate",
    ]
    ws_dt.append(dt_headers)
    for c in range(1, len(dt_headers) + 1):
        cell = ws_dt.cell(row=1, column=c)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", wrap_text=True)

    ws_dt.append([
        "Time-Writing",
        "ICT, Consulting, Legal",
        "Tag B (Billable) / Tag A",
        "Timesheet & IC Invoice Tie-Out (GL 1300)",
        "PRJ-DE-01 / Timesheet Entry",
        "External Sale Price (50% Margin) or IC Chargeback",
    ])
    ws_dt.append([
        "Non-Time-Writing",
        "Finance, HR, Payroll, Admin",
        "Tag A (Productive Internal)",
        "Deliverable / Close Checklist Proof (Flat Headcount)",
        "23rd -> 3rd+ Close Checklist",
        "OP-FIN-010 CoS Hourly Rate (1,500 hrs/yr)",
    ])
    for col in ws_dt.columns:
        max_len = max(len(str(c.value or "")) for c in col)
        ws_dt.column_dimensions[col[0].column_letter].width = max(max_len + 4, 18)

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT_PATH)
    print(f"Saved {OUT_PATH}")


if __name__ == "__main__":
    main()
