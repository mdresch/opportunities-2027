import React, { useMemo, useState } from 'react';
import {
  calculateMaterializedAiRoi,
  calculateStatutoryRateAndOtp,
  type RateEngineInput,
} from '../engines/statutoryRateEngine';

const DEFAULT_INPUT: RateEngineInput = {
  employeeId: 'EMP-001',
  roleTitle: 'Senior Cloud Architect',
  baseGrossSalaryAnnual: 85000,
  layers: {
    otpGlobalMarkupRate: 0.08,
    countryStatutoryRate: 0.22,
    sectorPremiumRate: 0.02,
    claLoadRate: 0.08,
    entityId: 'NL-BV-01',
    entityOverheadRate: 0.05,
    departmentId: 'CC-IT-100',
    departmentAllocationRate: 0.03,
    contractType: 'indefinite',
    fte: 1.0,
  },
  overheads: {
    laptopAnnual: 1200,
    studyAnnual: 2500,
    licensesAnnual: 1800,
    companyCarAnnual: 8400, // €700/mo allowance
  },
};

function formatEur(value: number): string {
  return new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 2,
  }).format(value);
}

export const StatutoryRateCalculator: React.FC = () => {
  const [input, setInput] = useState<RateEngineInput>(DEFAULT_INPUT);
  const [tagAHrs, setTagAHrs] = useState<number>(10);
  const [tagBHrs, setTagBHrs] = useState<number>(10);
  const [tagCHrs, setTagCHrs] = useState<number>(0);
  const [aiCost, setAiCost] = useState<number>(250);
  const [deptTrack, setDeptTrack] = useState<'time-writing' | 'non-time-writing'>('time-writing');
  const [evidenceRef, setEvidenceRef] = useState<string>('PRJ-DE-01');
  const [hitlApproved, setHitlApproved] = useState<boolean>(true);

  const result = useMemo(() => {
    try {
      return { data: calculateStatutoryRateAndOtp(input), error: null };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Invalid input',
      };
    }
  }, [input]);

  const updateLayer = <K extends keyof RateEngineInput['layers']>(
    key: K,
    value: RateEngineInput['layers'][K]
  ) => {
    setInput((prev) => ({
      ...prev,
      layers: { ...prev.layers, [key]: value },
    }));
  };

  const updateOverhead = <K extends keyof RateEngineInput['overheads']>(
    key: K,
    value: number
  ) => {
    setInput((prev) => ({
      ...prev,
      overheads: { ...prev.overheads, [key]: value },
    }));
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6 bg-slate-950 text-slate-100 rounded-xl border border-slate-800">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          7-Layer Statutory Rate &amp; OECD BEPS Action 10 OTP Engine
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Interactive CoS Hourly Rate &amp; 4-4-5 Fiscal Accrual Simulator (1,500 productive hrs/yr baseline)
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <label className="block text-sm">
          <span className="text-slate-300">Role Title</span>
          <input
            type="text"
            value={input.roleTitle}
            onChange={(e) => setInput((p) => ({ ...p, roleTitle: e.target.value }))}
            className="mt-1 w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm"
          />
        </label>

        <label className="block text-sm">
          <span className="text-slate-300">Base Gross Salary (€ / yr)</span>
          <input
            type="number"
            min={0}
            step={1000}
            value={input.baseGrossSalaryAnnual}
            onChange={(e) =>
              setInput((p) => ({ ...p, baseGrossSalaryAnnual: Number(e.target.value) || 0 }))
            }
            className="mt-1 w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm"
          />
        </label>

        <label className="block text-sm">
          <span className="text-slate-300">FTE (0.1 – 1.0)</span>
          <input
            type="number"
            min={0.1}
            max={1}
            step={0.1}
            value={input.layers.fte}
            onChange={(e) => updateLayer('fte', Number(e.target.value) || 0.1)}
            className="mt-1 w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm"
          />
        </label>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <label className="block text-sm">
          <span className="text-slate-300">Layer 1: OTP Global Markup (%)</span>
          <input
            type="number"
            step={0.5}
            value={Number((input.layers.otpGlobalMarkupRate * 100).toFixed(2))}
            onChange={(e) => updateLayer('otpGlobalMarkupRate', (Number(e.target.value) || 0) / 100)}
            className="mt-1 w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm"
          />
        </label>

        <label className="block text-sm">
          <span className="text-slate-300">Layer 2: Country Statutory (%)</span>
          <input
            type="number"
            step={0.5}
            value={Number((input.layers.countryStatutoryRate * 100).toFixed(2))}
            onChange={(e) => updateLayer('countryStatutoryRate', (Number(e.target.value) || 0) / 100)}
            className="mt-1 w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm"
          />
        </label>

        <label className="block text-sm">
          <span className="text-slate-300">Layer 4: CLA / CAO Load (%)</span>
          <input
            type="number"
            step={0.5}
            value={Number((input.layers.claLoadRate * 100).toFixed(2))}
            onChange={(e) => updateLayer('claLoadRate', (Number(e.target.value) || 0) / 100)}
            className="mt-1 w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm"
          />
        </label>

        <label className="block text-sm">
          <span className="text-slate-300">Overhead: Laptop (€ / yr)</span>
          <input
            type="number"
            step={100}
            value={input.overheads.laptopAnnual}
            onChange={(e) => updateOverhead('laptopAnnual', Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm"
          />
        </label>

        <label className="block text-sm">
          <span className="text-slate-300">Overhead: Study (€ / yr)</span>
          <input
            type="number"
            step={100}
            value={input.overheads.studyAnnual}
            onChange={(e) => updateOverhead('studyAnnual', Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm"
          />
        </label>

        <label className="block text-sm">
          <span className="text-slate-300">Overhead: Licenses (€ / yr)</span>
          <input
            type="number"
            step={100}
            value={input.overheads.licensesAnnual}
            onChange={(e) => updateOverhead('licensesAnnual', Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm"
          />
        </label>

        <label className="block text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Overhead: Company Car (€ / yr)</span>
            <span className="flex gap-1 text-xs">
              <button
                type="button"
                onClick={() => updateOverhead('companyCarAnnual', 8400)}
                className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                €700/mo
              </button>
              <button
                type="button"
                onClick={() => updateOverhead('companyCarAnnual', 14400)}
                className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-300"
              >
                Director €1,200/mo
              </button>
            </span>
          </div>
          <input
            type="number"
            step={100}
            value={input.overheads.companyCarAnnual ?? 0}
            onChange={(e) => updateOverhead('companyCarAnnual', Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm"
          />
        </label>
      </div>

      {result.error && (
        <div className="p-3 rounded-md bg-red-950/60 border border-red-800 text-red-200 text-sm">
          {result.error}
        </div>
      )}

      {result.data && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="p-4 rounded-lg bg-slate-900 border border-slate-800">
              <div className="text-xs text-slate-400">CoS Hourly Rate</div>
              <div className="text-2xl font-bold text-emerald-400 mt-1">
                {formatEur(result.data.cosHourlyRate)}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {result.data.productiveHoursAnnual} hrs/yr
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-900 border border-slate-800">
              <div className="text-xs text-slate-400">External Sale Price (50%)</div>
              <div className="text-2xl font-bold text-violet-400 mt-1">
                {formatEur(result.data.externalSalePriceHourly)}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                50% Gross Margin
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-900 border border-slate-800">
              <div className="text-xs text-slate-400">Cost Base (Annual)</div>
              <div className="text-xl font-semibold mt-1">
                {formatEur(result.data.costBaseAnnual)}
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-900 border border-slate-800">
              <div className="text-xs text-slate-400">Layer 1 OTP Markup</div>
              <div className="text-xl font-semibold text-amber-400 mt-1">
                {formatEur(result.data.otpMarkupAnnual)}
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-900 border border-slate-800">
              <div className="text-xs text-slate-400">Total OTP Chargeback</div>
              <div className="text-xl font-semibold text-sky-400 mt-1">
                {formatEur(result.data.totalChargebackAnnual)}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-slate-900 border border-slate-800">
            <h3 className="text-sm font-medium text-slate-300 mb-2">
              4-4-5 Fiscal Calendar Quarterly Accruals
            </h3>
            <div className="grid grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-slate-400 block">Month 1 (4 wks)</span>
                <span className="font-medium">{formatEur(result.data.quarterly445Accruals.month1_4wks)}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Month 2 (4 wks)</span>
                <span className="font-medium">{formatEur(result.data.quarterly445Accruals.month2_4wks)}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Month 3 (5 wks)</span>
                <span className="font-medium">{formatEur(result.data.quarterly445Accruals.month3_5wks)}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Quarter Total</span>
                <span className="font-semibold text-sky-400">
                  {formatEur(result.data.quarterly445Accruals.quarterTotal)}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 overflow-x-auto">
            <h3 className="text-sm font-medium text-slate-300 mb-3">
              12-Period Equal Payroll Schedule — P&amp;L &amp; Balance Sheet Specification
            </h3>
            <table className="w-full text-xs text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2 pr-3">GL Code</th>
                  <th className="py-2 pr-3">Account / Line Item</th>
                  <th className="py-2 pr-4 text-right font-semibold text-slate-200">Total (Annual)</th>
                  {Array.from({ length: 12 }, (_, idx) => (
                    <th key={idx} className="py-2 px-2 text-right">
                      P{String(idx + 1).padStart(2, '0')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {[
                  { gl: '8010', label: 'P&L: IC Revenue (Cost Recovery)', annual: result.data.costBaseAnnual, color: 'text-sky-400' },
                  { gl: '8900', label: 'P&L: Layer 1 OTP Markup (BEPS 10)', annual: result.data.otpMarkupAnnual, color: 'text-amber-400' },
                  { gl: '4010', label: 'P&L: Base Gross Salary', annual: result.data.breakdown[0]?.amountAnnual ?? 0, color: 'text-slate-300' },
                  { gl: '4110', label: 'P&L: L2 Country Statutory', annual: result.data.breakdown[1]?.amountAnnual ?? 0, color: 'text-slate-300' },
                  { gl: '4120', label: 'P&L: L3 Sector Premium', annual: result.data.breakdown[2]?.amountAnnual ?? 0, color: 'text-slate-300' },
                  { gl: '4130', label: 'P&L: L4 CLA / CAO Load', annual: result.data.breakdown[3]?.amountAnnual ?? 0, color: 'text-slate-300' },
                  { gl: '4140', label: 'P&L: L5 Entity Overhead', annual: result.data.breakdown[4]?.amountAnnual ?? 0, color: 'text-slate-300' },
                  { gl: '4150', label: 'P&L: L6 Dept Allocation', annual: result.data.breakdown[5]?.amountAnnual ?? 0, color: 'text-slate-300' },
                  { gl: '4210', label: 'P&L: OH Laptop / Hardware', annual: result.data.breakdown[6]?.amountAnnual ?? 0, color: 'text-slate-400' },
                  { gl: '4220', label: 'P&L: OH Study / Training', annual: result.data.breakdown[7]?.amountAnnual ?? 0, color: 'text-slate-400' },
                  { gl: '4230', label: 'P&L: OH Licenses (SaaS/M365)', annual: result.data.breakdown[8]?.amountAnnual ?? 0, color: 'text-slate-400' },
                  { gl: '4240', label: 'P&L: OH Company Car / Mobility', annual: result.data.breakdown[9]?.amountAnnual ?? 0, color: 'text-slate-400' },
                  { gl: '1300', label: 'BS: Intercompany Receivable', annual: result.data.totalChargebackAnnual, color: 'text-emerald-400' },
                  { gl: '2110', label: 'BS: Accrued Salary Payable', annual: result.data.breakdown[0]?.amountAnnual ?? 0, color: 'text-slate-300' },
                  {
                    gl: '2120',
                    label: 'BS: Accrued Statutory & CLA (L2-L4)',
                    annual:
                      (result.data.breakdown[1]?.amountAnnual ?? 0) +
                      (result.data.breakdown[2]?.amountAnnual ?? 0) +
                      (result.data.breakdown[3]?.amountAnnual ?? 0),
                    color: 'text-slate-300',
                  },
                  {
                    gl: '2130',
                    label: 'BS: Accrued Org & OH (L5-L6 + OH)',
                    annual:
                      (result.data.breakdown[4]?.amountAnnual ?? 0) +
                      (result.data.breakdown[5]?.amountAnnual ?? 0) +
                      (result.data.breakdown[6]?.amountAnnual ?? 0) +
                      (result.data.breakdown[7]?.amountAnnual ?? 0) +
                      (result.data.breakdown[8]?.amountAnnual ?? 0) +
                      (result.data.breakdown[9]?.amountAnnual ?? 0),
                    color: 'text-slate-300',
                  },
                ].map((row) => (
                  <tr key={row.gl} className="hover:bg-slate-800/40">
                    <td className="py-2 pr-3 font-mono text-slate-400">{row.gl}</td>
                    <td className="py-2 pr-3 font-medium text-slate-200">{row.label}</td>
                    <td className={`py-2 pr-4 text-right font-semibold ${row.color}`}>
                      {formatEur(row.annual)}
                    </td>
                    {[...Array(12)].map((_, idx) => (
                      <td key={idx} className={`py-2 px-2 text-right ${row.color}`}>
                        {formatEur(row.annual / 12)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <div>
                <h3 className="text-sm font-medium text-slate-200">
                  OP-FIN-011: Materialized AI ROI Simulator (Zero Phantom Savings)
                </h3>
                <p className="text-xs text-slate-400">
                  Only Tag A (Productive @ CoS) and Tag B (Billable @ Sale Price) materialize; Tag C (Idle/Learning) = €0.
                </p>
              </div>
              <div className="flex gap-1 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setDeptTrack('time-writing');
                    setEvidenceRef('PRJ-DE-01');
                  }}
                  className={`px-2 py-1 rounded ${
                    deptTrack === 'time-writing'
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Time-Writing (ICT/Legal)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeptTrack('non-time-writing');
                    setEvidenceRef('23rd -> 3rd+ Close');
                  }}
                  className={`px-2 py-1 rounded ${
                    deptTrack === 'non-time-writing'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Non-Time-Writing (Fin/HR)
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <div>
                {deptTrack === 'time-writing'
                  ? 'Verification: Timesheet & IC Invoice Tie-Out (1300)'
                  : 'Verification: Deliverable / Close Checklist Proof (Flat Headcount)'}
                {' · '}
                <span className="text-slate-200 font-mono">{evidenceRef}</span>
              </div>
              <button
                type="button"
                onClick={() => setHitlApproved((v) => !v)}
                className={`px-2 py-1 rounded font-medium ${
                  hitlApproved
                    ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-700'
                    : 'bg-amber-900/60 text-amber-300 border border-amber-700'
                }`}
              >
                Manager HITL: {hitlApproved ? 'Approved' : 'Pending (Defaults to €0)'}
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <label className="block">
                <span className="text-xs text-slate-400">Tag A: Productive Hrs</span>
                <input
                  type="number"
                  min={0}
                  value={tagAHrs}
                  onChange={(e) => setTagAHrs(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded bg-slate-950 border border-slate-700 px-2.5 py-1.5 text-sm"
                />
              </label>
              <label className="block">
                <span className="text-xs text-slate-400">Tag B: Billable Hrs</span>
                <input
                  type="number"
                  min={0}
                  value={tagBHrs}
                  onChange={(e) => setTagBHrs(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded bg-slate-950 border border-slate-700 px-2.5 py-1.5 text-sm"
                />
              </label>
              <label className="block">
                <span className="text-xs text-slate-400">Tag C: Idle/Admin Hrs (€0)</span>
                <input
                  type="number"
                  min={0}
                  value={tagCHrs}
                  onChange={(e) => setTagCHrs(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded bg-slate-950 border border-slate-700 px-2.5 py-1.5 text-sm"
                />
              </label>
              <label className="block">
                <span className="text-xs text-slate-400">AI / Agent Cost (€/mo)</span>
                <input
                  type="number"
                  min={0}
                  value={aiCost}
                  onChange={(e) => setAiCost(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded bg-slate-950 border border-slate-700 px-2.5 py-1.5 text-sm"
                />
              </label>
            </div>
            {(() => {
              const roi = calculateMaterializedAiRoi({
                tagAProductiveHrs: hitlApproved ? tagAHrs : 0,
                tagBBillableHrs: hitlApproved ? tagBHrs : 0,
                tagCIdleHrs: hitlApproved ? tagCHrs : tagAHrs + tagBHrs + tagCHrs,
                cosHourlyRate: result.data.cosHourlyRate,
                externalSalePriceHourly: result.data.externalSalePriceHourly,
                aiMonthlyCost: aiCost,
              });
              return (
                <div className="grid grid-cols-3 gap-4 pt-2 border-t border-slate-800 text-sm">
                  <div>
                    <span className="text-xs text-slate-400 block">Gross Materialized Value</span>
                    <span className="font-semibold text-sky-400">
                      {formatEur(roi.grossMaterializedValue)}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Tag C Value (Excluded)</span>
                    <span className="font-semibold text-slate-500">€0.00</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Net Materialized ROI</span>
                    <span
                      className={`font-bold ${
                        roi.netMaterializedRoi >= 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {formatEur(roi.netMaterializedRoi)}
                    </span>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
