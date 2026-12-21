import { SupportedCountry, TaxCalculationResult } from '../types';

export interface UsTaxOptions {
  state: 'CA' | 'NY' | 'TX' | 'FL' | 'WA' | 'IL' | 'NONE';
  filingStatus: 'single' | 'married';
}

export function calculateSalaryTax(
  grossAmount: number,
  period: 'annual' | 'monthly',
  country: SupportedCountry,
  options?: {
    usState?: 'CA' | 'NY' | 'TX' | 'FL' | 'WA' | 'IL' | 'NONE';
    yearsInUae?: number;
  }
): TaxCalculationResult {
  const grossAnnual = period === 'monthly' ? grossAmount * 12 : grossAmount;
  const grossMonthly = period === 'monthly' ? grossAmount : grossAmount / 12;

  switch (country) {
    case 'US': {
      const state = options?.usState || 'CA';
      // 2026 Federal Brackets (Single)
      const standardDeduction = 15000;
      const taxableIncome = Math.max(0, grossAnnual - standardDeduction);

      let federalTax = 0;
      const brackets = [
        { max: 11925, rate: 0.10 },
        { max: 48475, rate: 0.12 },
        { max: 103350, rate: 0.22 },
        { max: 197300, rate: 0.24 },
        { max: 250525, rate: 0.32 },
        { max: 626350, rate: 0.35 },
        { max: Infinity, rate: 0.37 },
      ];

      let previousLimit = 0;
      for (const b of brackets) {
        if (taxableIncome > previousLimit) {
          const taxableInBracket = Math.min(taxableIncome, b.max) - previousLimit;
          federalTax += taxableInBracket * b.rate;
          previousLimit = b.max;
        } else {
          break;
        }
      }

      // FICA: Social Security (6.2% up to $176,100 wage cap)
      const ssCap = 176100;
      const socialSecurity = Math.min(grossAnnual, ssCap) * 0.062;

      // Medicare (1.45% base + 0.9% over $200k)
      let medicare = grossAnnual * 0.0145;
      if (grossAnnual > 200000) {
        medicare += (grossAnnual - 200000) * 0.009;
      }
      const totalFica = socialSecurity + medicare;

      // State Tax Estimates
      let stateTax = 0;
      if (state === 'CA') {
        // Approximate California progressive brackets (~6.5% effective on median)
        if (taxableIncome > 70000) stateTax = taxableIncome * 0.075;
        else if (taxableIncome > 35000) stateTax = taxableIncome * 0.045;
        else stateTax = taxableIncome * 0.02;
      } else if (state === 'NY') {
        if (taxableIncome > 80000) stateTax = taxableIncome * 0.06;
        else stateTax = taxableIncome * 0.04;
      } else if (state === 'IL') {
        stateTax = taxableIncome * 0.0495; // Illinois flat rate
      } else {
        // TX, FL, WA have 0% personal income tax
        stateTax = 0;
      }

      const totalIncomeTaxAnnual = Math.round(federalTax + stateTax);
      const socialOrNiAnnual = Math.round(totalFica);
      const totalDeductionsAnnual = totalIncomeTaxAnnual + socialOrNiAnnual;
      const netAnnual = Math.max(0, Math.round(grossAnnual - totalDeductionsAnnual));
      const netMonthly = Math.round(netAnnual / 12);
      const effectiveRate = grossAnnual > 0 ? (totalDeductionsAnnual / grossAnnual) * 100 : 0;

      const notes = [
        `2026 Federal Standard Deduction applied: $${standardDeduction.toLocaleString()}.`,
        `FICA includes Social Security ($${Math.round(socialSecurity).toLocaleString()}) and Medicare ($${Math.round(medicare).toLocaleString()}).`,
        state === 'TX' || state === 'FL' || state === 'WA'
          ? `Selected state (${state}) levies 0% personal income tax.`
          : `State tax estimated for ${state} based on 2026 progressive schedules.`
      ];

      return {
        country: 'US',
        currencySymbol: '$',
        currencyCode: 'USD',
        grossAnnual: Math.round(grossAnnual),
        grossMonthly: Math.round(grossMonthly),
        incomeTaxAnnual: totalIncomeTaxAnnual,
        incomeTaxMonthly: Math.round(totalIncomeTaxAnnual / 12),
        socialOrNiAnnual,
        socialOrNiMonthly: Math.round(socialOrNiAnnual / 12),
        totalDeductionsAnnual,
        totalDeductionsMonthly: Math.round(totalDeductionsAnnual / 12),
        netAnnual,
        netMonthly,
        effectiveTaxRatePercent: Number(effectiveRate.toFixed(1)),
        notes
      };
    }

    case 'UK': {
      // UK 2026 Tax Year
      // Personal Allowance: £12,570. Tapers £1 for every £2 above £100,000
      let personalAllowance = 12570;
      if (grossAnnual > 100000) {
        const reduction = Math.floor((grossAnnual - 100000) / 2);
        personalAllowance = Math.max(0, personalAllowance - reduction);
      }

      const taxableIncome = Math.max(0, grossAnnual - personalAllowance);
      let incomeTax = 0;

      // Basic rate: £12,571 to £50,270 (up to £37,700 taxable at 20%)
      const basicBandLimit = 37700;
      const higherBandLimit = 125140 - 12570; // £112,570 taxable cap before Additional rate

      if (taxableIncome > 0) {
        const basicTaxable = Math.min(taxableIncome, basicBandLimit);
        incomeTax += basicTaxable * 0.20;

        if (taxableIncome > basicBandLimit) {
          const higherTaxable = Math.min(taxableIncome, higherBandLimit) - basicBandLimit;
          incomeTax += higherTaxable * 0.40;

          if (taxableIncome > higherBandLimit) {
            const additionalTaxable = taxableIncome - higherBandLimit;
            incomeTax += additionalTaxable * 0.45;
          }
        }
      }

      // National Insurance (Employee Class 1: 8% on £12,570 to £50,270, 2% above £50,270)
      let nationalInsurance = 0;
      if (grossAnnual > 12570) {
        const niPrimaryTaxable = Math.min(grossAnnual, 50270) - 12570;
        nationalInsurance += niPrimaryTaxable * 0.08;

        if (grossAnnual > 50270) {
          const niUpperTaxable = grossAnnual - 50270;
          nationalInsurance += niUpperTaxable * 0.02;
        }
      }

      const totalIncomeTaxAnnual = Math.round(incomeTax);
      const socialOrNiAnnual = Math.round(nationalInsurance);
      const totalDeductionsAnnual = totalIncomeTaxAnnual + socialOrNiAnnual;
      const netAnnual = Math.max(0, Math.round(grossAnnual - totalDeductionsAnnual));
      const netMonthly = Math.round(netAnnual / 12);
      const effectiveRate = grossAnnual > 0 ? (totalDeductionsAnnual / grossAnnual) * 100 : 0;

      const notes = [
        `Personal Allowance of £${personalAllowance.toLocaleString()} accounted for.${grossAnnual > 100000 ? ' (Allowance tapered due to income over £100k).' : ''}`,
        `Employee National Insurance calculated at 8% main rate and 2% above the Upper Earnings Limit (£50,270).`,
        `Student loan repayments or workplace pension schemes (auto-enrolment typically 5%) are excluded from this baseline.`
      ];

      return {
        country: 'UK',
        currencySymbol: '£',
        currencyCode: 'GBP',
        grossAnnual: Math.round(grossAnnual),
        grossMonthly: Math.round(grossMonthly),
        incomeTaxAnnual: totalIncomeTaxAnnual,
        incomeTaxMonthly: Math.round(totalIncomeTaxAnnual / 12),
        socialOrNiAnnual,
        socialOrNiMonthly: Math.round(socialOrNiAnnual / 12),
        totalDeductionsAnnual,
        totalDeductionsMonthly: Math.round(totalDeductionsAnnual / 12),
        netAnnual,
        netMonthly,
        effectiveTaxRatePercent: Number(effectiveRate.toFixed(1)),
        notes
      };
    }

    case 'UAE': {
      // UAE: 0% Personal Income Tax
      const years = options?.yearsInUae || 3;
      // Gratuity calculation (UAE Labour Law):
      // First 5 years: 21 days basic salary per year.
      // After 5 years: 30 days basic salary per year.
      // Basic is roughly 60% of total package.
      const estimatedBasicMonthly = grossMonthly * 0.60;
      const dailyBasic = estimatedBasicMonthly / 30;

      let estimatedGratuity = 0;
      if (years <= 5) {
        estimatedGratuity = years * (21 * dailyBasic);
      } else {
        estimatedGratuity = (5 * 21 * dailyBasic) + ((years - 5) * 30 * dailyBasic);
      }

      const notes = [
        'United Arab Emirates enforces 0% Personal Income Tax on employment wages.',
        'No social security deductions apply for expatriate workers (Emirati nationals have GPSSA pension).',
        `Estimated End-of-Service Gratuity after ${years} years: AED ${Math.round(estimatedGratuity).toLocaleString()} (based on standard 60% basic pay ratio).`
      ];

      return {
        country: 'UAE',
        currencySymbol: 'AED ',
        currencyCode: 'AED',
        grossAnnual: Math.round(grossAnnual),
        grossMonthly: Math.round(grossMonthly),
        incomeTaxAnnual: 0,
        incomeTaxMonthly: 0,
        socialOrNiAnnual: 0,
        socialOrNiMonthly: 0,
        totalDeductionsAnnual: 0,
        totalDeductionsMonthly: 0,
        netAnnual: Math.round(grossAnnual),
        netMonthly: Math.round(grossMonthly),
        effectiveTaxRatePercent: 0,
        notes,
        gratuityOrPerks: `Estimated End-of-Service Gratuity: AED ${Math.round(estimatedGratuity).toLocaleString()} after ${years} years.`
      };
    }

    case 'PK': {
      // Pakistan: FBR 2025-2026 Salaried Tax Slabs
      let annualTax = 0;
      if (grossAnnual <= 600000) {
        annualTax = 0;
      } else if (grossAnnual <= 1200000) {
        annualTax = (grossAnnual - 600000) * 0.05;
      } else if (grossAnnual <= 2200000) {
        annualTax = 30000 + (grossAnnual - 1200000) * 0.15;
      } else if (grossAnnual <= 3200000) {
        annualTax = 180000 + (grossAnnual - 2200000) * 0.25;
      } else if (grossAnnual <= 4100000) {
        annualTax = 430000 + (grossAnnual - 3200000) * 0.30;
      } else {
        annualTax = 700000 + (grossAnnual - 4100000) * 0.35;
      }

      const totalIncomeTaxAnnual = Math.round(annualTax);
      const totalDeductionsAnnual = totalIncomeTaxAnnual;
      const netAnnual = Math.max(0, Math.round(grossAnnual - totalDeductionsAnnual));
      const netMonthly = Math.round(netAnnual / 12);
      const effectiveRate = grossAnnual > 0 ? (totalDeductionsAnnual / grossAnnual) * 100 : 0;

      const notes = [
        'Calculated under Pakistan Federal Board of Revenue (FBR) 2025–2026 Salaried Tax Slabs.',
        'Tax exemption applies to annual salaried earnings up to PKR 600,000.',
        'High earner surcharges may apply for taxable income exceeding PKR 10 Million.'
      ];

      return {
        country: 'PK',
        currencySymbol: 'PKR ',
        currencyCode: 'PKR',
        grossAnnual: Math.round(grossAnnual),
        grossMonthly: Math.round(grossMonthly),
        incomeTaxAnnual: totalIncomeTaxAnnual,
        incomeTaxMonthly: Math.round(totalIncomeTaxAnnual / 12),
        socialOrNiAnnual: 0,
        socialOrNiMonthly: 0,
        totalDeductionsAnnual,
        totalDeductionsMonthly: Math.round(totalDeductionsAnnual / 12),
        netAnnual,
        netMonthly,
        effectiveTaxRatePercent: Number(effectiveRate.toFixed(1)),
        notes
      };
    }
  }
}
