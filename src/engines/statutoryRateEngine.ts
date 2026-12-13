/**
 * 7-Layer Statutory Rate Engine & Layer 1 OECD BEPS Action 10 OTP Logic
 *
 * Productizes CBa Consult's Financial Truth (`OP-FIN-010` / `OP-FIN-009`)
 * Employment Cost of Sales (CoS) Hourly Rate and Operational Transfer Pricing (OTP)
 * calculation model.
 *
 * Baseline: 1,500 productive hours/year, aligned to a 4-4-5 fiscal calendar.
 */

export const PRODUCTIVE_HOURS_PER_YEAR = 1500;

/** 4-4-5 fiscal calendar weeks per month in a quarter (13 weeks total). */
export const FISCAL_445_WEEKS = [4, 4, 5] as const;

export interface StatutoryLayerConfig {
  /** Layer 1: OECD BEPS Action 10 intercompany cost-plus markup (e.g. 0.08 = 8%). */
  otpGlobalMarkupRate: number;
  /** Layer 2: Country statutory employer social security & payroll tax rate. */
  countryStatutoryRate: number;
  /** Layer 3: Sector-specific risk & insurance premium rate. */
  sectorPremiumRate: number;
  /** Layer 4: CLA / CAO collective labor agreement load (holiday allowance, etc.). */
  claLoadRate: number;
  /** Layer 5: Legal employing entity identifier & entity-level overhead rate. */
  entityId: string;
  entityOverheadRate: number;
  /** Layer 6: Department / cost center identifier & allocation factor. */
  departmentId: string;
  departmentAllocationRate: number;
  /** Layer 7: Employment contract type & FTE factor (0 < fte <= 1). */
  contractType: 'indefinite' | 'fixed' | 'part-time';
  fte: number;
}

export interface DirectOverheadMarkups {
  /** Amortized endpoint hardware, peripherals, and MDM/MSP support (annual). */
  laptopAnnual: number;
  /** Annual upskilling, certifications, and mandatory compliance training budget. */
  studyAnnual: number;
  /** Per-seat SaaS / M365 / Copilot / ERP user licenses (annual). */
  licensesAnnual: number;
  /** Company car / mobility allowance (annual, e.g. €700/mo = €8,400/yr). */
  companyCarAnnual?: number;
}

export interface RateEngineInput {
  employeeId: string;
  roleTitle: string;
  baseGrossSalaryAnnual: number;
  layers: StatutoryLayerConfig;
  overheads: DirectOverheadMarkups;
}

export interface LayerBreakdown {
  layer: string;
  amountAnnual: number;
  rateApplied: number;
}

export interface OtpChargebackResult {
  /** Total loaded employment cost before OTP markup. */
  costBaseAnnual: number;
  /** Layer 1 OECD BEPS Action 10 arm's-length intercompany markup. */
  otpMarkupAnnual: number;
  /** Total arm's-length intercompany chargeback (costBase + otpMarkup). */
  totalChargebackAnnual: number;
  /** Effective Productive Hours (1,500 * FTE). */
  productiveHoursAnnual: number;
  /** Fully loaded Employment CoS Hourly Rate. */
  cosHourlyRate: number;
  /** External Sale Price Hourly Rate at target gross margin (default 50% = 2 × CoS). */
  externalSalePriceHourly: number;
  /** 4-4-5 quarterly accrual schedule (Month 1: 4 wks, Month 2: 4 wks, Month 3: 5 wks). */
  quarterly445Accruals: {
    month1_4wks: number;
    month2_4wks: number;
    month3_5wks: number;
    quarterTotal: number;
  };
  /** Audit-ready breakdown of all 7 layers + direct overheads. */
  breakdown: LayerBreakdown[];
}

/**
 * Computes the 7-Layer Statutory Rate, Direct Overheads, and Layer 1 OECD BEPS
 * Action 10 Operational Transfer Pricing (OTP) chargeback.
 */
export function calculateStatutoryRateAndOtp(input: RateEngineInput): OtpChargebackResult {
  const { baseGrossSalaryAnnual, layers, overheads } = input;

  if (baseGrossSalaryAnnual < 0) {
    throw new Error('baseGrossSalaryAnnual must be non-negative');
  }
  if (layers.fte <= 0 || layers.fte > 1) {
    throw new Error('layers.fte must be in the range (0, 1]');
  }

  const productiveHoursAnnual = PRODUCTIVE_HOURS_PER_YEAR * layers.fte;

  // Calculate statutory & organizational loads (Layers 2–6) on base gross salary
  const countryLoad = baseGrossSalaryAnnual * layers.countryStatutoryRate;
  const sectorLoad = baseGrossSalaryAnnual * layers.sectorPremiumRate;
  const claLoad = baseGrossSalaryAnnual * layers.claLoadRate;
  const entityLoad = baseGrossSalaryAnnual * layers.entityOverheadRate;
  const departmentLoad = baseGrossSalaryAnnual * layers.departmentAllocationRate;

  const statutoryAndOrgLoad = countryLoad + sectorLoad + claLoad + entityLoad + departmentLoad;
  const companyCarAnnual = overheads.companyCarAnnual ?? 0;
  const directOverheadsTotal =
    overheads.laptopAnnual +
    overheads.studyAnnual +
    overheads.licensesAnnual +
    companyCarAnnual;

  // Cost base before Layer 1 OTP Global markup
  const costBaseAnnual = baseGrossSalaryAnnual + statutoryAndOrgLoad + directOverheadsTotal;

  // Layer 1: OECD BEPS Action 10 arm's-length cost-plus markup
  const otpMarkupAnnual = costBaseAnnual * layers.otpGlobalMarkupRate;
  const totalChargebackAnnual = costBaseAnnual + otpMarkupAnnual;

  const cosHourlyRate = totalChargebackAnnual / productiveHoursAnnual;
  const externalSalePriceHourly = cosHourlyRate / (1 - 0.5);

  // 4-4-5 Fiscal Calendar quarterly accrual (annual / 4 quarters, distributed 4-4-5)
  const quarterTotal = totalChargebackAnnual / 4;
  const weeklyRate = quarterTotal / 13;

  const breakdown: LayerBreakdown[] = [
    { layer: 'Base Gross Salary', amountAnnual: baseGrossSalaryAnnual, rateApplied: 1 },
    { layer: 'Layer 2: Country Statutory', amountAnnual: countryLoad, rateApplied: layers.countryStatutoryRate },
    { layer: 'Layer 3: Sector Premium', amountAnnual: sectorLoad, rateApplied: layers.sectorPremiumRate },
    { layer: 'Layer 4: CLA / CAO Load', amountAnnual: claLoad, rateApplied: layers.claLoadRate },
    { layer: `Layer 5: Entity (${layers.entityId})`, amountAnnual: entityLoad, rateApplied: layers.entityOverheadRate },
    { layer: `Layer 6: Department (${layers.departmentId})`, amountAnnual: departmentLoad, rateApplied: layers.departmentAllocationRate },
    { layer: 'Overhead: Laptop / Hardware', amountAnnual: overheads.laptopAnnual, rateApplied: 0 },
    { layer: 'Overhead: Study / Training', amountAnnual: overheads.studyAnnual, rateApplied: 0 },
    { layer: 'Overhead: Licenses (SaaS/M365)', amountAnnual: overheads.licensesAnnual, rateApplied: 0 },
    { layer: 'Overhead: Company Car / Mobility', amountAnnual: companyCarAnnual, rateApplied: 0 },
    { layer: 'Layer 1: OTP Global (BEPS Action 10)', amountAnnual: otpMarkupAnnual, rateApplied: layers.otpGlobalMarkupRate },
  ];

  return {
    costBaseAnnual: round2(costBaseAnnual),
    otpMarkupAnnual: round2(otpMarkupAnnual),
    totalChargebackAnnual: round2(totalChargebackAnnual),
    productiveHoursAnnual: round2(productiveHoursAnnual),
    cosHourlyRate: round2(cosHourlyRate),
    externalSalePriceHourly: round2(externalSalePriceHourly),
    quarterly445Accruals: {
      month1_4wks: round2(weeklyRate * FISCAL_445_WEEKS[0]),
      month2_4wks: round2(weeklyRate * FISCAL_445_WEEKS[1]),
      month3_5wks: round2(weeklyRate * FISCAL_445_WEEKS[2]),
      quarterTotal: round2(quarterTotal),
    },
    breakdown: breakdown.map((b) => ({
      ...b,
      amountAnnual: round2(b.amountAnnual),
    })),
  };
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export interface MaterializedAiRoiInput {
  tagAProductiveHrs: number;
  tagBBillableHrs: number;
  tagCIdleHrs: number;
  cosHourlyRate: number;
  externalSalePriceHourly: number;
  aiMonthlyCost: number;
}

export interface MaterializedAiRoiResult {
  tagAValue: number;
  tagBValue: number;
  tagCValue: number;
  grossMaterializedValue: number;
  netMaterializedRoi: number;
}

/**
 * OP-FIN-011 Pillar 2: Enforces the Materialization Rule.
 * Only Tag A (Productive) and Tag B (Billable) generate financial ROI; Tag C is €0.
 */
export function calculateMaterializedAiRoi(
  input: MaterializedAiRoiInput
): MaterializedAiRoiResult {
  const tagAValue = input.tagAProductiveHrs * input.cosHourlyRate;
  const tagBValue = input.tagBBillableHrs * input.externalSalePriceHourly;
  const tagCValue = 0;
  const grossMaterializedValue = tagAValue + tagBValue;
  const netMaterializedRoi = grossMaterializedValue - input.aiMonthlyCost;

  return {
    tagAValue: round2(tagAValue),
    tagBValue: round2(tagBValue),
    tagCValue,
    grossMaterializedValue: round2(grossMaterializedValue),
    netMaterializedRoi: round2(netMaterializedRoi),
  };
}
