import React from 'react';
import { AdSenseSlot } from '../common/AdSenseSlot';

interface AboutUsProps {
  onSelectTool?: (toolId: string) => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onSelectTool }) => {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Hero Header */}
      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-xs space-y-4">
        <div className="text-xs text-blue-600 font-bold uppercase tracking-wider">
          Our Mission &amp; Editorial Standards
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          About ToolNest
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Inspired by the functional transparency of <strong>Omni Calculator</strong> and the precision career analytics of <strong>Jobscan</strong>, ToolNest was created to democratize career growth, international tax calculations, and freelance compensation modeling.
        </p>
      </div>

      {/* Core Values Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            01
          </div>
          <h3 className="text-sm font-bold text-slate-900">Zero Paywall Friction</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Essential career tools like resume builders, ATS score checkers, and tax calculators should be immediately accessible to every job seeker and freelancer without predatory subscriptions or credit card gates.
          </p>
        </div>

        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            02
          </div>
          <h3 className="text-sm font-bold text-slate-900">Privacy-First Processing</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Your career documents and financial figures are your business. We engineer our calculators and parsing engines to process text client-side in the browser, safeguarding confidential data from being harvested or sold.
          </p>
        </div>

        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            03
          </div>
          <h3 className="text-sm font-bold text-slate-900">2026 Statutory Rigor</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Outdated tax brackets lead to painful surprises. Our finance modules are strictly audited for the 2026 calendar year across the US, UK, UAE, and Pakistan, providing realistic take-home projections.
          </p>
        </div>
      </div>

      {/* Editorial Methodology */}
      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-xs space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          Editorial &amp; Computational Methodology
        </h2>
        <div className="text-xs sm:text-sm text-slate-700 space-y-3 leading-relaxed">
          <p>
            Every guide published on ToolNest undergoes multi-stage technical and editorial review. Our articles on ATS optimization, compensation negotiation, and freelance rate formulation are authored by certified recruiters and experienced financial analysts.
          </p>
          <p>
            We adhere to strict anti-slop guidelines: our content is original, rich in quantifiable examples, and structured around real-world data rather than automated buzzword regurgitation.
          </p>
        </div>

        <div className="pt-4 flex flex-wrap gap-3">
          {onSelectTool && (
            <>
              <button
                onClick={() => onSelectTool('resume-builder')}
                className="px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors cursor-pointer"
              >
                Explore Resume Builder →
              </button>
              <button
                onClick={() => onSelectTool('salary-calculator')}
                className="px-4 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors cursor-pointer"
              >
                Launch Salary Calculator →
              </button>
            </>
          )}
        </div>
      </div>

      <AdSenseSlot slotId="about-bottom" format="banner" />
    </div>
  );
};
