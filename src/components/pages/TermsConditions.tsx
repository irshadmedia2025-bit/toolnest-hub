import React from 'react';
import { AdSenseSlot } from '../common/AdSenseSlot';

export const TermsConditions: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-xs space-y-6">
        <header className="border-b border-slate-100 pb-4">
          <div className="text-xs text-blue-600 font-bold uppercase tracking-wider mb-1">
            Legal Agreement
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Last Updated: January 1, 2026
          </p>
        </header>

        <div className="prose prose-slate text-xs sm:text-sm text-slate-700 space-y-4 leading-relaxed">
          <p>
            Welcome to <strong>ToolNest</strong>. By accessing or using our interactive tools, calculators, resume builders, and editorial guides, you agree to be bound by these Terms and Conditions.
          </p>

          <h2 className="text-base font-bold text-slate-900 pt-2">1. Use of Calculators &amp; Career Tools</h2>
          <p>
            ToolNest grants you a personal, non-exclusive, non-transferable license to access and use our web-based tools (including the AI Resume &amp; CV Builder, ATS Keyword Scanner, 2026 Global Take-Home Salary Calculator, AI Cover Letter Generator, and Freelance Rate Calculator) for personal, non-commercial, or independent professional evaluation purposes.
          </p>

          <h2 className="text-base font-bold text-slate-900 pt-2">2. Intellectual Property Rights</h2>
          <p>
            Unless otherwise stated, ToolNest and/or its licensors own the intellectual property rights for all software code, original design templates, interactive UI elements, and editorial guides published on ToolNest. All intellectual property rights are reserved. You must not:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Republish, scrape, or redistribute entire tools or algorithms without explicit written permission.</li>
            <li>Sell, sub-license, or commercialize ToolNest software calculators.</li>
            <li>Reverse-engineer or create automated programmatic clones of our proprietary ATS scoring formulas.</li>
          </ul>

          <h2 className="text-base font-bold text-slate-900 pt-2">3. User-Generated Content &amp; Resume Privacy</h2>
          <p>
            You retain 100% full legal ownership of the text, career achievements, and personal information you enter into our Resume Builder, ATS Scanner, and Cover Letter tools. ToolNest does not claim any copyright or ownership over documents you generate or export.
          </p>

          <h2 className="text-base font-bold text-slate-900 pt-2">4. Disclaimer of Calculator Accuracy</h2>
          <p>
            Our calculators are engineered according to official tax publications (e.g. IRS 2026 schedules, UK HMRC tax codes, UAE Federal Decree laws, Pakistan FBR Finance Acts). However, individual tax liabilities and ATS scores depend on numerous external variables. All calculations are provided &quot;as is&quot; without warranties of any kind.
          </p>

          <h2 className="text-base font-bold text-slate-900 pt-2">5. Limitation of Liability</h2>
          <p>
            In no event shall ToolNest, its founders, or contributors be held liable for any indirect, consequential, or punitive damages arising out of the use or inability to use our tools or reliance on salary projections.
          </p>

          <h2 className="text-base font-bold text-slate-900 pt-2">6. Modifications to Terms</h2>
          <p>
            ToolNest reserves the right to revise these Terms and Conditions at any time. By continuing to use the portal, you agree to be bound by the current version of these Terms.
          </p>
        </div>
      </div>

      <AdSenseSlot slotId="terms-bottom" format="banner" />
    </div>
  );
};
