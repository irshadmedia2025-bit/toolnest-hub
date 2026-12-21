import { FreelanceCalculationResult } from '../types';

export interface FreelanceCalcParams {
  targetNetIncome: number;
  weeksPerYear: number;
  billableHoursPerWeek: number;
  annualExpenses: number;
  taxRatePercent: number;
  profitMarginPercent: number;
}

export function calculateFreelanceRates(params: FreelanceCalcParams): FreelanceCalculationResult {
  const {
    targetNetIncome,
    weeksPerYear = 48,
    billableHoursPerWeek = 25,
    annualExpenses = 6000,
    taxRatePercent = 25,
    profitMarginPercent = 15
  } = params;

  // Annual billable hours
  const annualBillableHours = Math.max(1, weeksPerYear * billableHoursPerWeek);

  // To achieve target net income after taxes:
  // Net = (Gross - Expenses - ProfitReserve) * (1 - TaxRate)
  // Let BasePostTax = targetNetIncome
  // Income pre-tax needed = targetNetIncome / (1 - (taxRatePercent / 100))
  const taxMultiplier = 1 - Math.min(0.6, Math.max(0.05, taxRatePercent / 100));
  const preTaxIncomeNeeded = targetNetIncome / taxMultiplier;
  const taxBufferAmount = Math.round(preTaxIncomeNeeded - targetNetIncome);

  // Subtotal before profit margin
  const costBasisAnnual = preTaxIncomeNeeded + annualExpenses;

  // Profit margin cushion for business growth & emergency fund
  const marginDecimal = Math.max(0, profitMarginPercent / 100);
  const profitReserveAmount = Math.round(costBasisAnnual * marginDecimal);

  // Gross revenue required
  const annualGrossNeeded = Math.round(costBasisAnnual + profitReserveAmount);
  const monthlyGrossTarget = Math.round(annualGrossNeeded / 12);

  // Minimum break-even hourly rate (covers only expenses + taxes + baseline take-home without profit)
  const minimumHourlyRate = Math.round(costBasisAnnual / annualBillableHours);

  // Recommended standard hourly rate (includes healthy profit margin and business sustainability)
  const recommendedHourlyRate = Math.round(annualGrossNeeded / annualBillableHours);

  // Premium / Urgent rate (typically 30-35% premium for expedited timelines or specialized niche work)
  const premiumHourlyRate = Math.round(recommendedHourlyRate * 1.35);

  // Standard Day rate (typically based on 7 hours per day)
  const dailyRate = Math.round(recommendedHourlyRate * 7);

  return {
    minimumHourlyRate,
    recommendedHourlyRate,
    premiumHourlyRate,
    dailyRate,
    annualGrossNeeded,
    monthlyGrossTarget,
    annualBillableHours,
    weeklyBillableHours: billableHoursPerWeek,
    totalOverhead: annualExpenses,
    taxBufferAmount,
    profitReserveAmount
  };
}
