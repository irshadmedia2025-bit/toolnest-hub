import React, { useState } from 'react';
import { generateCoverLetterAndPrep } from '../../utils/coverLetterGen';
import { CoverLetterResult } from '../../types';
import { AdSenseSlot } from '../common/AdSenseSlot';

export const CoverLetterGenerator: React.FC = () => {
  const [candidateName, setCandidateName] = useState('Sarah Jenkins');
  const [jobTitle, setJobTitle] = useState('Lead Product Engineer');
  const [companyName, setCompanyName] = useState('Stripe');
  const [skills, setSkills] = useState('React, TypeScript, Scalable Cloud Architecture');
  const [tone, setTone] = useState<'Professional' | 'Confident' | 'Modern' | 'Enthusiastic'>('Confident');
  const [experienceLevel, setExperienceLevel] = useState<'Entry-Level' | 'Mid-Level' | 'Senior' | 'Executive'>('Senior');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const [output, setOutput] = useState<CoverLetterResult | null>(null);

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsGenerating(true);
    try {
      const res = await generateCoverLetterAndPrep({
        candidateName,
        jobTitle,
        companyName,
        skills,
        tone,
        experienceLevel
      });
      setOutput(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output.coverLetterText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    if (!output) return;
    const element = document.createElement('a');
    const file = new Blob([output.coverLetterText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${companyName.replace(/\s+/g, '_')}_Cover_Letter.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="w-full space-y-8">
      {/* Input Form Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 mb-1">
            AI Cover Letter &amp; Interview Prep Generator
          </h2>
          <p className="text-xs text-slate-500">
            Generate a targeted, high-impact cover letter and 5 STAR-method interview response guides tailored to your exact target role.
          </p>
        </div>

        <form onSubmit={handleGenerate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
              <input
                type="text"
                required
                value={candidateName}
                onChange={e => setCandidateName(e.target.value)}
                placeholder="e.g. Sarah Jenkins"
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Target Job Title</label>
              <input
                type="text"
                required
                value={jobTitle}
                onChange={e => setJobTitle(e.target.value)}
                placeholder="e.g. Lead Product Engineer"
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Company / Organization</label>
              <input
                type="text"
                required
                value={companyName}
                onChange={e => setCompanyName(e.target.value)}
                placeholder="e.g. Stripe"
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Top 3 Key Skills / Competencies
              </label>
              <input
                type="text"
                required
                value={skills}
                onChange={e => setSkills(e.target.value)}
                placeholder="e.g. React, TypeScript, Cloud Architecture"
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Tone of Voice</label>
              <select
                value={tone}
                onChange={e => setTone(e.target.value as any)}
                className="w-full text-xs font-medium px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              >
                <option value="Professional">Professional &amp; Balanced</option>
                <option value="Confident">Confident &amp; Executive</option>
                <option value="Modern">Modern &amp; Conversational</option>
                <option value="Enthusiastic">High Energy &amp; Passionate</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Experience Level</label>
              <select
                value={experienceLevel}
                onChange={e => setExperienceLevel(e.target.value as any)}
                className="w-full text-xs font-medium px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
              >
                <option value="Entry-Level">Entry-Level / Early Career</option>
                <option value="Mid-Level">Mid-Level (3-5 Years)</option>
                <option value="Senior">Senior Specialist (5-8 Years)</option>
                <option value="Executive">Lead / Director / Executive</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={isGenerating}
              className="flex items-center gap-2 px-6 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-all disabled:opacity-50 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  <span>Synthesizing Cover Letter &amp; Prep...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Generate Tailored Cover Letter &amp; Interview Questions</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Generated Results */}
      {output && (
        <div className="space-y-8">
          {/* Cover Letter Section */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Tailored Cover Letter
                </h3>
                <span className="text-xs text-slate-500">
                  Targeted to {jobTitle} at {companyName}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="px-3.5 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors cursor-pointer"
                >
                  {copied ? '✓ Copied to Clipboard!' : 'Copy Text'}
                </button>
                <button
                  onClick={handleDownloadTxt}
                  className="px-3.5 py-1.5 text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors cursor-pointer"
                >
                  Download .TXT
                </button>
              </div>
            </div>

            <textarea
              rows={12}
              value={output.coverLetterText}
              onChange={e => setOutput({ ...output, coverLetterText: e.target.value })}
              className="w-full text-xs font-sans leading-relaxed text-slate-800 p-4 bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
            />
          </div>

          {/* Interview Prep Questions Section */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                5 Role-Specific Interview Questions &amp; STAR Model Answers
              </h3>
              <p className="text-xs text-slate-500">
                Use the STAR (Situation, Task, Action, Result) framework to prepare compelling verbal answers during recruiter &amp; hiring manager interviews.
              </p>
            </div>

            <div className="space-y-6">
              {output.interviewQuestions.map((q, idx) => (
                <div key={idx} className="p-5 bg-slate-50 border border-slate-200/80 rounded-xl space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-xs font-bold text-slate-900 leading-snug">
                      <span className="text-blue-600 font-mono mr-1.5">Q{idx + 1}.</span>
                      {q.question}
                    </h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600 shrink-0">
                      {q.category}
                    </span>
                  </div>

                  {/* STAR Breakdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 bg-white rounded-lg border border-slate-200/60">
                      <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider block mb-0.5">
                        Situation &amp; Context
                      </span>
                      <p className="text-slate-600">{q.starAnswer.situation}</p>
                    </div>
                    <div className="p-2.5 bg-white rounded-lg border border-slate-200/60">
                      <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider block mb-0.5">
                        Task &amp; Objective
                      </span>
                      <p className="text-slate-600">{q.starAnswer.task}</p>
                    </div>
                    <div className="p-2.5 bg-white rounded-lg border border-slate-200/60">
                      <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block mb-0.5">
                        Action Taken
                      </span>
                      <p className="text-slate-600">{q.starAnswer.action}</p>
                    </div>
                    <div className="p-2.5 bg-white rounded-lg border border-slate-200/60">
                      <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider block mb-0.5">
                        Quantifiable Result
                      </span>
                      <p className="text-slate-600">{q.starAnswer.result}</p>
                    </div>
                  </div>

                  {/* Interviewer Tip */}
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1 border-t border-slate-200/60">
                    <span className="font-semibold text-slate-700">Recruiter Evaluation Focus:</span>
                    <span>{q.interviewerTip}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* In-Between AdSense Slot */}
      <AdSenseSlot slotId="cover-letter-bottom" format="banner" />
    </div>
  );
};
