import React, { useState, useMemo } from 'react';
import { SupportedCountry } from '../../types';
import { calculateSalaryTax } from '../../utils/taxCalculator';
import { AdSenseSlot } from '../common/AdSenseSlot';

export const SalaryCalculator: React.FC = () => {
  const [country, setCountry] = useState<SupportedCountry>('US');
  const [salaryInput, setSalaryInput] = useState<string>('120000');
  const [period, setPeriod] = useState<'annual' | 'monthly'>('annual');
  const [usState, setUsState] = useState<'CA' | 'NY' | 'TX' | 'FL' | 'WA' | 'IL' | 'NONE'>('CA');
  const [yearsInUae, setYearsInUae] = useState<number>(3);

  // Default salary presets when changing countries
  const handleCountryChange = (newCountry: SupportedCountry) => {
    setCountry(newCountry);
    if (newCountry === 'US') setSalaryInput('120000');
    else if (newCountry === 'UK') setSalaryInput('75000');
    else if (newCountry === 'UAE') setSalaryInput('360000');
    else if (newCountry === 'PK') setSalaryInput('3600000');
  };

  const numericSalary = parseFloat(salaryInput.replace(/[^0-9.]/g, '')) || 0;

  const result = useMemo(() => {
    return calculateSalaryTax(numericSalary, period, country, {
      usState,
      yearsInUae
    });
  }, [numericSalary, period, country, usState, yearsInUae]);

  // Comparative benchmarks across all 4 countries for equivalent salary
  const comparisons = useMemo(() => {
    // Let's normalize around USD equivalent ($100k)
    const baseUsd = country === 'US' ? numericSalary : 100000;
    const usResult = calculateSalaryTax(baseUsd, 'annual', 'US', { usState: 'TX' });
    const ukResult = calculateSalaryTax(baseUsd * 0.78, 'annual', 'UK');
    const uaeResult = calculateSalaryTax(baseUsd * 3.67, 'annual', 'UAE', { yearsInUae: 3 });
    const pkResult = calculateSalaryTax(baseUsd * 278, 'annual', 'PK');

    return [
      { name: 'United States (Texas 0% State)', currency: '$', gross: baseUsd, net: usResult.netAnnual, rate: usResult.effectiveTaxRatePercent },
      { name: 'United Kingdom (London)', currency: '£', gross: Math.round(baseUsd * 0.78), net: ukResult.netAnnual, rate: ukResult.effectiveTaxRatePercent },
      { name: 'United Arab Emirates (Dubai)', currency: 'AED ', gross: Math.round(baseUsd * 3.67), net: uaeResult.netAnnual, rate: 0 },
      { name: 'Pakistan (Islamabad/Karachi)', currency: 'PKR ', gross: Math.round(baseUsd * 278), net: pkResult.netAnnual, rate: pkResult.effectiveTaxRatePercent }
    ];
  }, [numericSalary, country]);

  return (
    <div className="w-full space-y-8">
      {/* Configuration Header Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <div>
          <h2 className="text-base font-bold text-slate-900 mb-1">
            2026 Global Take-Home Salary &amp; Statutory Tax Calculator
          </h2>
          <p className="text-xs text-slate-500">
            Simulate net take-home earnings with updated 2026 tax bands, national insurance, FICA, and state schedules.
          </p>
        </div>

        {/* Country Selector Tabs */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-2">
            Select Country / Tax Jurisdiction
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'US', label: 'United States', flag: '🇺🇸', sub: 'Federal + FICA + State' },
              { id: 'UK', label: 'United Kingdom', flag: '🇬🇧', sub: 'HMRC 2026 + NI' },
              { id: 'UAE', label: 'United Arab Emirates', flag: '🇦🇪', sub: '0% Personal Tax' },
              { id: 'PK', label: 'Pakistan', flag: '🇵🇰', sub: 'FBR Salaried Slabs' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => handleCountryChange(item.id as SupportedCountry)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  country === item.id
                    ? 'border-blue-600 bg-blue-50/70 text-blue-900 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{item.flag}</span>
                  <span className="text-xs font-bold">{item.label}</span>
                </div>
                <span className="text-[10px] text-slate-500 block">{item.sub}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Salary Input + Period Selector */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-6">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Gross Salary ({result.currencyCode})
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 font-mono">
                {result.currencySymbol}
              </span>
              <input
                type="text"
                value={salaryInput}
                onChange={e => setSalaryInput(e.target.value)}
                placeholder="e.g. 120,000"
                className="w-full text-base font-bold font-mono pl-12 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Payment Frequency
            </label>
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setPeriod('annual')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  period === 'annual' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Per Year
              </button>
              <button
                onClick={() => setPeriod('monthly')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  period === 'monthly' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Per Month
              </button>
            </div>
          </div>

          {/* Conditional Jurisdiction Selectors */}
          <div className="md:col-span-3">
            {country === 'US' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  State Residence
                </label>
                <select
                  value={usState}
                  onChange={e => setUsState(e.target.value as any)}
                  className="w-full text-xs font-medium px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="CA">California (~9.3% top)</option>
                  <option value="NY">New York (~6.85%)</option>
                  <option value="TX">Texas (0% State Tax)</option>
                  <option value="FL">Florida (0% State Tax)</option>
                  <option value="WA">Washington (0% State)</option>
                  <option value="IL">Illinois (Flat 4.95%)</option>
                  <option value="NONE">No State Tax (0%)</option>
                </select>
              </div>
            )}

            {country === 'UAE' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Years of Service (Gratuity)
                </label>
                <input
                  type="number"
                  min={1}
                  max={25}
                  value={yearsInUae}
                  onChange={e => setYearsInUae(parseInt(e.target.value) || 1)}
                  className="w-full text-xs font-medium px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            )}

            {country === 'UK' && (
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-600">
                UK 2026/27 Tax Year · Personal Allowance £12,570
              </div>
            )}

            {country === 'PK' && (
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-600">
                FBR 2025/26 Finance Act Slabs
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Primary Result Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Net Monthly Take-Home */}
        <div className="p-5 bg-white border border-emerald-200/80 rounded-2xl shadow-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-emerald-600" />
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Net Monthly Take-Home
          </span>
          <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 tabular-nums font-mono block">
            {result.currencySymbol}{result.netMonthly.toLocaleString()}
          </span>
          <span className="text-[11px] text-slate-500 mt-1 block">
            Direct deposit in your bank
          </span>
        </div>

        {/* Net Annual Take-Home */}
        <div className="p-5 bg-white border border-blue-200/80 rounded-2xl shadow-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-blue-600" />
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Net Annual Take-Home
          </span>
          <span className="text-2xl sm:text-3xl font-extrabold text-blue-700 tabular-nums font-mono block">
            {result.currencySymbol}{result.netAnnual.toLocaleString()}
          </span>
          <span className="text-[11px] text-slate-500 mt-1 block">
            Annual post-tax net
          </span>
        </div>

        {/* Total Annual Taxes & Deductions */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-rose-500" />
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Total Deductions
          </span>
          <span className="text-2xl sm:text-3xl font-extrabold text-rose-600 tabular-nums font-mono block">
            {result.currencySymbol}{result.totalDeductionsAnnual.toLocaleString()}
          </span>
          <span className="text-[11px] text-slate-500 mt-1 block">
            {result.currencySymbol}{result.totalDeductionsMonthly.toLocaleString()} / month
          </span>
        </div>

        {/* Effective Rate */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-slate-700" />
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Effective Tax Rate
          </span>
          <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums font-mono block">
            {result.effectiveTaxRatePercent}%
          </span>
          <span className="text-[11px] text-slate-500 mt-1 block">
            Percentage of gross deducted
          </span>
        </div>
      </div>

      {/* Detailed Breakdown & Visual Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Breakdown Table */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Detailed Statutory Pay Breakdown
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-semibold uppercase text-[10px]">
                  <th className="py-2">Line Item</th>
                  <th className="py-2 text-right">Annual</th>
                  <th className="py-2 text-right">Monthly</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                <tr>
                  <td className="py-2.5 font-sans font-bold text-slate-900">Gross Salary</td>
                  <td className="py-2.5 text-right font-bold text-slate-900">
                    {result.currencySymbol}{result.grossAnnual.toLocaleString()}
                  </td>
                  <td className="py-2.5 text-right font-bold text-slate-900">
                    {result.currencySymbol}{result.grossMonthly.toLocaleString()}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 font-sans text-rose-700">
                    Income Tax (Federal / HMRC / FBR)
                  </td>
                  <td className="py-2.5 text-right text-rose-700">
                    - {result.currencySymbol}{result.incomeTaxAnnual.toLocaleString()}
                  </td>
                  <td className="py-2.5 text-right text-rose-700">
                    - {result.currencySymbol}{result.incomeTaxMonthly.toLocaleString()}
                  </td>
                </tr>
                {result.socialOrNiAnnual > 0 && (
                  <tr>
                    <td className="py-2.5 font-sans text-amber-700">
                      Social Security / National Insurance (FICA/NI)
                    </td>
                    <td className="py-2.5 text-right text-amber-700">
                      - {result.currencySymbol}{result.socialOrNiAnnual.toLocaleString()}
                    </td>
                    <td className="py-2.5 text-right text-amber-700">
                      - {result.currencySymbol}{result.socialOrNiMonthly.toLocaleString()}
                    </td>
                  </tr>
                )}
                <tr className="bg-emerald-50/50 font-bold">
                  <td className="py-3 font-sans text-emerald-800">
                    Final Net Take-Home Pay
                  </td>
                  <td className="py-3 text-right text-emerald-800">
                    {result.currencySymbol}{result.netAnnual.toLocaleString()}
                  </td>
                  <td className="py-3 text-right text-emerald-800">
                    {result.currencySymbol}{result.netMonthly.toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Notes and Insights */}
          <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-xl space-y-1.5">
            <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
              Jurisdiction &amp; Statutory Notes
            </span>
            <ul className="space-y-1 text-xs text-slate-600">
              {result.notes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-blue-600 font-bold">·</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Global Multi-Country Comparison Card */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-1">
              Global Expat Retention Comparison
            </h3>
            <p className="text-xs text-slate-500">
              Comparing equivalent $100,000 USD purchasing power across premier international hubs:
            </p>
          </div>

          <div className="space-y-3">
            {comparisons.map((c, i) => (
              <div key={i} className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-800">{c.name}</span>
                  <span className="font-mono text-slate-500 text-[11px]">Tax: {c.rate}%</span>
                </div>
                {/* Visual Bar */}
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full ${
                      c.rate === 0
                        ? 'bg-emerald-500'
                        : c.rate < 25
                        ? 'bg-blue-600'
                        : 'bg-amber-500'
                    }`}
                    style={{ width: `${Math.max(10, 100 - c.rate)}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[11px] font-mono">
                  <span className="text-slate-400">Net Take-Home:</span>
                  <span className="font-bold text-slate-900">{c.currency}{c.net.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-[11px] text-slate-400 italic">
            *Exchange rates and purchasing power calibrated for 2026 economic baseline.
          </div>
        </div>
      </div>

      <AdSenseSlot slotId="salary-calc-mid" format="banner" />
    </div>
  );
};
