import React, { useState, useMemo } from 'react';
import { calculateFreelanceRates } from '../../utils/freelanceCalc';
import { AdSenseSlot } from '../common/AdSenseSlot';

export const FreelanceCalculator: React.FC = () => {
  const [targetNetIncome, setTargetNetIncome] = useState<number>(90000);
  const [weeksPerYear, setWeeksPerYear] = useState<number>(48);
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState<number>(25);
  const [annualExpenses, setAnnualExpenses] = useState<number>(6500);
  const [taxRatePercent, setTaxRatePercent] = useState<number>(28);
  const [profitMarginPercent, setProfitMarginPercent] = useState<number>(15);

  // Project pricing simulator
  const [projectHours, setProjectHours] = useState<number>(40);

  const rates = useMemo(() => {
    return calculateFreelanceRates({
      targetNetIncome,
      weeksPerYear,
      billableHoursPerWeek,
      annualExpenses,
      taxRatePercent,
      profitMarginPercent
    });
  }, [targetNetIncome, weeksPerYear, billableHoursPerWeek, annualExpenses, taxRatePercent, profitMarginPercent]);

  const simulatedProjectQuote = useMemo(() => {
    return Math.round(projectHours * rates.recommendedHourlyRate);
  }, [projectHours, rates.recommendedHourlyRate]);

  return (
    <div className="w-full space-y-8">
      {/* Input Form Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 mb-1">
            Freelance Hourly Rate &amp; Business Profit Calculator
          </h2>
          <p className="text-xs text-slate-500">
            Calculate your true billable hourly rate accounting for non-billable admin time, self-employment taxes, operational expenses, and profit margins.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Target Take-Home */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Target Annual Net Take-Home ($)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 font-mono">$</span>
              <input
                type="number"
                step="1000"
                min="10000"
                value={targetNetIncome}
                onChange={e => setTargetNetIncome(Number(e.target.value) || 0)}
                className="w-full text-xs font-bold font-mono pl-8 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <span className="text-[10px] text-slate-400 mt-1 block">Your personal living salary goal</span>
          </div>

          {/* Weekly Billable Hours */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Weekly Billable Hours (out of 40h)
            </label>
            <input
              type="number"
              min="5"
              max="45"
              value={billableHoursPerWeek}
              onChange={e => setBillableHoursPerWeek(Number(e.target.value) || 1)}
              className="w-full text-xs font-bold font-mono px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-[10px] text-slate-400 mt-1 block">Realistic client hours (typically 20–28h)</span>
          </div>

          {/* Weeks Worked */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Working Weeks / Year
            </label>
            <input
              type="number"
              min="30"
              max="52"
              value={weeksPerYear}
              onChange={e => setWeeksPerYear(Number(e.target.value) || 48)}
              className="w-full text-xs font-bold font-mono px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-[10px] text-slate-400 mt-1 block">48 weeks = 4 weeks paid leave / holidays</span>
          </div>

          {/* Annual Expenses */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Annual Software &amp; Overhead ($)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 font-mono">$</span>
              <input
                type="number"
                step="500"
                min="0"
                value={annualExpenses}
                onChange={e => setAnnualExpenses(Number(e.target.value) || 0)}
                className="w-full text-xs font-bold font-mono pl-8 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <span className="text-[10px] text-slate-400 mt-1 block">SaaS tools, hosting, gear, coworking, accountant</span>
          </div>

          {/* Estimated Tax % */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Estimated Tax Buffer Rate (%)
            </label>
            <div className="relative">
              <input
                type="number"
                min="5"
                max="50"
                value={taxRatePercent}
                onChange={e => setTaxRatePercent(Number(e.target.value) || 20)}
                className="w-full text-xs font-bold font-mono px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 font-mono">%</span>
            </div>
            <span className="text-[10px] text-slate-400 mt-1 block">Self-employment + income tax buffer (25-35%)</span>
          </div>

          {/* Profit Margin % */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Desired Business Margin (%)
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                max="50"
                value={profitMarginPercent}
                onChange={e => setProfitMarginPercent(Number(e.target.value) || 15)}
                className="w-full text-xs font-bold font-mono px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 font-mono">%</span>
            </div>
            <span className="text-[10px] text-slate-400 mt-1 block">Emergency bench fund &amp; business growth buffer</span>
          </div>
        </div>
      </div>

      {/* Primary Rate Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Recommended Rate */}
        <div className="p-5 bg-white border border-blue-200/90 rounded-2xl shadow-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-blue-600" />
          <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider block mb-1">
            Recommended Standard Rate
          </span>
          <span className="text-3xl font-extrabold text-blue-700 tabular-nums font-mono block">
            ${rates.recommendedHourlyRate} <span className="text-xs font-normal text-slate-500">/ hr</span>
          </span>
          <span className="text-[11px] text-slate-500 mt-1 block">
            Includes profit margin &amp; emergency reserves
          </span>
        </div>

        {/* Minimum Break-Even Rate */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-400" />
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Minimum Break-Even Rate
          </span>
          <span className="text-3xl font-extrabold text-slate-800 tabular-nums font-mono block">
            ${rates.minimumHourlyRate} <span className="text-xs font-normal text-slate-500">/ hr</span>
          </span>
          <span className="text-[11px] text-slate-500 mt-1 block">
            Bare baseline: Never quote below this figure
          </span>
        </div>

        {/* Premium / Rush Rate */}
        <div className="p-5 bg-white border border-emerald-200/90 rounded-2xl shadow-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-emerald-600" />
          <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block mb-1">
            Premium / Rush Rate
          </span>
          <span className="text-3xl font-extrabold text-emerald-600 tabular-nums font-mono block">
            ${rates.premiumHourlyRate} <span className="text-xs font-normal text-slate-500">/ hr</span>
          </span>
          <span className="text-[11px] text-slate-500 mt-1 block">
            For rapid turnaround or high-urgency sprints
          </span>
        </div>

        {/* Day Rate */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-indigo-600" />
          <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider block mb-1">
            Full Day Rate (7h)
          </span>
          <span className="text-3xl font-extrabold text-indigo-700 tabular-nums font-mono block">
            ${rates.dailyRate} <span className="text-xs font-normal text-slate-500">/ day</span>
          </span>
          <span className="text-[11px] text-slate-500 mt-1 block">
            Standard retainer day benchmark
          </span>
        </div>
      </div>

      {/* Revenue Breakdown & Project Estimator Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Annual Target Composition */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Annual Gross Revenue Target Blueprint
          </h3>
          <p className="text-xs text-slate-500">
            To reach <span className="font-bold text-slate-800">${targetNetIncome.toLocaleString()}</span> personal net income, your business must invoice:
          </p>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center text-slate-700">
              <span className="font-sans">1. Personal Take-Home Pay:</span>
              <span className="font-bold text-slate-900">${targetNetIncome.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-slate-700">
              <span className="font-sans">2. Estimated Tax Buffer:</span>
              <span className="font-bold text-amber-700">+ ${rates.taxBufferAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-slate-700">
              <span className="font-sans">3. Overhead &amp; Software Licenses:</span>
              <span className="font-bold text-slate-700">+ ${rates.totalOverhead.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-slate-700">
              <span className="font-sans">4. Business Profit &amp; Safety Cushion:</span>
              <span className="font-bold text-emerald-700">+ ${rates.profitReserveAmount.toLocaleString()}</span>
            </div>
            <div className="border-t border-slate-200 pt-2 flex justify-between items-center text-sm font-bold">
              <span className="font-sans text-slate-900">Total Annual Gross Needed:</span>
              <span className="text-blue-700">${rates.annualGrossNeeded.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-slate-500">
              <span className="font-sans">Monthly Invoicing Goal:</span>
              <span className="font-bold text-slate-800">${rates.monthlyGrossTarget.toLocaleString()} / mo</span>
            </div>
          </div>

          <div className="text-[11px] text-slate-500 space-y-1">
            <span className="font-semibold text-slate-700 block">Annual Billable Capacity:</span>
            <p>
              {weeksPerYear} active weeks × {billableHoursPerWeek} billable hours = <span className="font-mono font-bold text-slate-800">{rates.annualBillableHours} total billable client hours</span> per year.
            </p>
          </div>
        </div>

        {/* Instant Project Quote Simulator */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Client Project Quote Estimator
          </h3>
          <p className="text-xs text-slate-500">
            Estimate fixed project proposals without underselling your time:
          </p>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center text-xs font-semibold text-slate-700 mb-1">
                <span>Estimated Project Effort</span>
                <span className="font-mono text-blue-600 font-bold">{projectHours} Billable Hours</span>
              </div>
              <input
                type="range"
                min="5"
                max="160"
                step="5"
                value={projectHours}
                onChange={e => setProjectHours(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>5h (Quick Fix)</span>
                <span>40h (1-Week Sprint)</span>
                <span>80h (2-Week MVP)</span>
                <span>160h (Full Build)</span>
              </div>
            </div>

            <div className="p-5 bg-blue-50/60 border border-blue-200/80 rounded-xl space-y-2">
              <span className="text-[11px] font-bold text-blue-900 uppercase tracking-wider block">
                Recommended Client Quote
              </span>
              <div className="text-3xl font-extrabold text-blue-700 font-mono">
                ${simulatedProjectQuote.toLocaleString()}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Based on your standard rate of <span className="font-bold">${rates.recommendedHourlyRate}/hr</span>. For expedited rush delivery, consider quoting <span className="font-bold text-emerald-700">${Math.round(projectHours * rates.premiumHourlyRate).toLocaleString()}</span>.
              </p>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200/60 rounded-lg text-xs text-slate-600">
              <span className="font-bold text-slate-800 block mb-0.5">Value-Based Pricing Pro-Tip:</span>
              If this project delivers more than $50,000 in revenue or cost savings to the client, quote a value fee of $10,000–$15,000 regardless of hours.
            </div>
          </div>
        </div>
      </div>

      <AdSenseSlot slotId="freelance-calc-mid" format="banner" />
    </div>
  );
};
