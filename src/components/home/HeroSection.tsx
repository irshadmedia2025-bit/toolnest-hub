import React from 'react';
import { FileCheck2, Calculator, DollarSign, Sparkles, CheckCircle2 } from 'lucide-react';
import { AdSenseSlot } from '../common/AdSenseSlot';

interface HeroSectionProps {
  onSelectTool: (toolId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectTool }) => {
  const tools = [
    {
      id: 'resume-builder',
      title: 'AI Resume & CV Builder',
      badge: 'Live Preview + PDF',
      description: 'Build professional, single-column resumes optimized for ATS parsers with real-time formatting and instant PDF download.',
      accent: 'blue',
      cta: 'Build My Resume'
    },
    {
      id: 'ats-checker',
      title: 'ATS Keyword & Score Checker',
      badge: '0–100% Score',
      description: 'Compare your resume against any job description. Uncover missing hard skills, keyword frequency, and screening tier.',
      accent: 'emerald',
      cta: 'Scan Resume ATS'
    },
    {
      id: 'salary-calculator',
      title: '2026 Global Salary & Tax Calculator',
      badge: 'US, UK, UAE, PK',
      description: 'Simulate net monthly and annual take-home pay with updated 2026 statutory tax bands, FICA, HMRC NI, and UAE 0% tax.',
      accent: 'slate',
      cta: 'Calculate Take-Home'
    },
    {
      id: 'cover-letter-prep',
      title: 'AI Cover Letter & Interview Prep',
      badge: 'STAR Method',
      description: 'Generate targeted cover letters and 5 role-specific interview behavioral questions with structured STAR model answers.',
      accent: 'indigo',
      cta: 'Generate Letter & Prep'
    },
    {
      id: 'freelance-calculator',
      title: 'Freelance Rate & Profit Calculator',
      badge: 'Hourly & Project',
      description: 'Find your true hourly and day rate accounting for non-billable client time, self-employment taxes, and software overhead.',
      accent: 'amber',
      cta: 'Calculate Rate'
    }
  ];

  return (
    <div className="w-full space-y-12">
      {/* Top Header AdSense Leaderboard Slot */}
      <AdSenseSlot slotId="header-leaderboard" format="leaderboard" className="mb-2" />

      {/* Main Hero Banner Card */}
      <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-bold text-blue-700 uppercase tracking-wider">
                All-In-One Career &amp; Finance Engine
              </span>
              <span aria-hidden="true">·</span>
              <span>Updated for 2026</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight text-balance">
              Smart Career, AI Resume &amp; Global Finance Calculator Hub
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Inspired by the mathematical clarity of <strong>Omni Calculator</strong> and the recruiting precision of <strong>Jobscan</strong>. Build ATS-friendly resumes, compute 2026 global take-home pay, analyze job keywords, and calculate freelance rates without paywalls or logins.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onSelectTool('resume-builder')}
              className="px-6 py-3 text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              Launch Resume Builder
            </button>
            <button
              onClick={() => onSelectTool('salary-calculator')}
              className="px-6 py-3 text-xs sm:text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              2026 Salary Tax Tool
            </button>
            <button
              onClick={() => onSelectTool('ats-checker')}
              className="px-6 py-3 text-xs sm:text-sm font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors cursor-pointer"
            >
              ATS Score Scanner
            </button>
          </div>

          {/* Trust markers */}
          <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-500">
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <span className="text-emerald-600 font-bold">✓</span> 100% Free &amp; Instant
            </span>
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <span className="text-emerald-600 font-bold">✓</span> Browser-Side Privacy
            </span>
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <span className="text-emerald-600 font-bold">✓</span> 2026 Tax Schedules
            </span>
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <span className="text-emerald-600 font-bold">✓</span> Standard PDF Export
            </span>
          </div>
        </div>

        {/* Hero Visual Column (Clean CSS Gradient + Lucide Icons) */}
        <div className="lg:col-span-5 relative bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
          {/* Subtle background glow effect */}
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Top Pill */}
          <div className="relative flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-[11px] font-semibold border border-blue-400/20">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              Live Interactive Hub
            </span>
            <span className="text-[10px] text-slate-400 font-mono">2026 Engine</span>
          </div>

          {/* Feature Highlight Cards */}
          <div className="relative space-y-3 my-auto">
            {/* Card 1: ATS Scanner */}
            <div className="p-3.5 rounded-xl bg-slate-800/80 backdrop-blur-md border border-slate-700/60 shadow-lg text-white">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <FileCheck2 className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold">ATS Resume Score Scanner</span>
                </div>
                <span className="text-[11px] font-bold text-emerald-400 font-mono">94% Match</span>
              </div>
              <div className="w-full bg-slate-700/60 rounded-full h-1.5 overflow-hidden">
                <div className="bg-emerald-500 h-full w-[94%]" />
              </div>
            </div>

            {/* Card 2: 2026 Global Tax */}
            <div className="p-3.5 rounded-xl bg-slate-800/80 backdrop-blur-md border border-slate-700/60 shadow-lg text-white">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                    <Calculator className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold">2026 Global Take-Home</span>
                </div>
                <span className="text-[11px] font-bold text-blue-400 font-mono">0% Tax UAE</span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>US · UK · UAE · Pakistan</span>
                <span className="text-slate-300">Net Pay Instant Breakdown</span>
              </div>
            </div>

            {/* Card 3: Freelance Pricing */}
            <div className="p-3.5 rounded-xl bg-slate-800/80 backdrop-blur-md border border-slate-700/60 shadow-lg text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">Freelance Rate &amp; Profit</div>
                    <div className="text-[10px] text-slate-400">Target Take-Home &amp; Expenses</div>
                  </div>
                </div>
                <span className="text-xs font-bold text-amber-400 font-mono">$135/hr</span>
              </div>
            </div>
          </div>

          {/* Bottom Trust Note */}
          <div className="relative pt-4 mt-4 border-t border-slate-700/60 flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              100% Client-Side Privacy
            </span>
            <span className="text-slate-500">Zero Login Required</span>
          </div>
        </div>
      </section>

      {/* 5 Trending Interactive Tools Bento Grid */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              5 Trending Interactive Career &amp; Finance Tools
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Engineered for instantaneous execution with zero registration hurdles.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, idx) => (
            <div
              key={tool.id}
              className={`bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all p-6 flex flex-col justify-between space-y-5 ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-blue-700">
                    Tool 0{idx + 1}
                  </span>
                  <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                    {tool.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 leading-snug">
                  {tool.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {tool.description}
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onSelectTool(tool.id)}
                  className="w-full py-2.5 px-4 text-xs font-bold text-slate-800 bg-slate-50 hover:bg-blue-600 hover:text-white border border-slate-200 hover:border-blue-600 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer group"
                >
                  <span>{tool.cta}</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mid-Page AdSense Unit */}
      <AdSenseSlot slotId="home-tools-divider" format="banner" />
    </div>
  );
};
