import React, { useState } from 'react';
import { analyzeResumeATS, SAMPLE_JOB_DESCRIPTION, SAMPLE_RESUME_TEXT } from '../../utils/atsEngine';
import { AtsAnalysisResult } from '../../types';
import { AdSenseSlot } from '../common/AdSenseSlot';

export const AtsChecker: React.FC = () => {
  const [resumeText, setResumeText] = useState(SAMPLE_RESUME_TEXT);
  const [jobDescription, setJobDescription] = useState(SAMPLE_JOB_DESCRIPTION);
  const [result, setResult] = useState<AtsAnalysisResult>(() =>
    analyzeResumeATS(SAMPLE_RESUME_TEXT, SAMPLE_JOB_DESCRIPTION)
  );

  const handleAnalyze = () => {
    const analysis = analyzeResumeATS(resumeText, jobDescription);
    setResult(analysis);
  };

  const handleLoadSample = () => {
    setResumeText(SAMPLE_RESUME_TEXT);
    setJobDescription(SAMPLE_JOB_DESCRIPTION);
    setResult(analyzeResumeATS(SAMPLE_RESUME_TEXT, SAMPLE_JOB_DESCRIPTION));
  };

  const handleClear = () => {
    setResumeText('');
    setJobDescription('');
    setResult(analyzeResumeATS('', ''));
  };

  // Color helper based on score
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 stroke-emerald-600 bg-emerald-50 border-emerald-200';
    if (score >= 65) return 'text-blue-600 stroke-blue-600 bg-blue-50 border-blue-200';
    if (score >= 50) return 'text-amber-600 stroke-amber-600 bg-amber-50 border-amber-200';
    return 'text-rose-600 stroke-rose-600 bg-rose-50 border-rose-200';
  };

  return (
    <div className="w-full space-y-8">
      {/* Input Panes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Resume Text Area */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              1. Paste Your Resume Content
            </label>
            <span className="text-[11px] text-slate-500 font-mono">
              {resumeText.trim() ? resumeText.trim().split(/\s+/).length : 0} words
            </span>
          </div>
          <p className="text-xs text-slate-500 mb-3">
            Paste the raw text of your resume or CV. No special formatting needed.
          </p>
          <textarea
            rows={10}
            value={resumeText}
            onChange={e => setResumeText(e.target.value)}
            placeholder="Paste your resume text here (Summary, Skills, Work Experience, Education)..."
            className="flex-1 w-full text-xs font-mono p-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 leading-relaxed resize-y"
          />
        </div>

        {/* Job Description Text Area */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              2. Paste Target Job Description
            </label>
            <span className="text-[11px] text-slate-500 font-mono">
              {jobDescription.trim() ? jobDescription.trim().split(/\s+/).length : 0} words
            </span>
          </div>
          <p className="text-xs text-slate-500 mb-3">
            Paste the full requirements, qualifications, and role description from the job posting.
          </p>
          <textarea
            rows={10}
            value={jobDescription}
            onChange={e => setJobDescription(e.target.value)}
            placeholder="Paste target job post here (Requirements, Responsibilities, Desired Skills)..."
            className="flex-1 w-full text-xs font-mono p-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 leading-relaxed resize-y"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-50 border border-slate-200 rounded-xl">
        <div className="flex items-center gap-2">
          <button
            onClick={handleLoadSample}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
          >
            Load Sample Tech Role
          </button>
          <button
            onClick={handleClear}
            className="px-3.5 py-2 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors"
          >
            Clear Text
          </button>
        </div>

        <button
          onClick={handleAnalyze}
          className="flex items-center gap-2 px-6 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-all cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          Run Real-Time ATS Score Analysis
        </button>
      </div>

      {/* Analysis Results Display */}
      {result.totalJobWords > 0 && (
        <div className="space-y-6">
          {/* Top Score Banner */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Circular Gauge */}
            <div className="md:col-span-4 flex flex-col items-center justify-center p-4 border-b md:border-b-0 md:border-r border-slate-100">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="stroke-slate-100"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke={result.score >= 80 ? '#059669' : result.score >= 65 ? '#2563eb' : '#d97706'}
                    strokeWidth="8"
                    strokeDasharray={251.2}
                    strokeDashoffset={251.2 - (251.2 * result.score) / 100}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-3xl font-extrabold text-slate-900 tabular-nums">
                    {result.score}%
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Match Score
                  </span>
                </div>
              </div>
              <div className="mt-3 text-center">
                <span className={`inline-block px-3 py-1 text-xs font-bold rounded-md border ${getScoreColor(result.score)}`}>
                  Tier Rating: {result.grade}
                </span>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="md:col-span-8 space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  ATS Screening Compatibility Report
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {result.readabilityAssessment}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-lg">
                  <span className="text-[10px] text-slate-500 uppercase font-semibold block">Resume Words</span>
                  <span className="text-base font-bold text-slate-800 tabular-nums">{result.totalResumeWords}</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-lg">
                  <span className="text-[10px] text-slate-500 uppercase font-semibold block">Job Words</span>
                  <span className="text-base font-bold text-slate-800 tabular-nums">{result.totalJobWords}</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-lg">
                  <span className="text-[10px] text-slate-500 uppercase font-semibold block">Matched Terms</span>
                  <span className="text-base font-bold text-emerald-600 tabular-nums">{result.matchedKeywords.length}</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-lg">
                  <span className="text-[10px] text-slate-500 uppercase font-semibold block">Missing Skills</span>
                  <span className="text-base font-bold text-rose-600 tabular-nums">{result.missingKeywords.length}</span>
                </div>
              </div>

              {/* Actionable Recommendations */}
              <div className="space-y-1.5 pt-1">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Priority Action Checklist
                </span>
                <ul className="space-y-1 text-xs text-slate-600">
                  {result.recommendations.map((rec, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">›</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Keywords Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Matched Keywords */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <h4 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Matched Keywords ({result.matchedKeywords.length})
                </h4>
                <span className="text-[11px] text-slate-400">Found in resume</span>
              </div>
              {result.matchedKeywords.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No significant keyword matches detected.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {result.matchedKeywords.map((item, mIdx) => (
                    <span
                      key={mIdx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-emerald-50 text-emerald-800 rounded-md border border-emerald-200"
                    >
                      <span>{item.keyword}</span>
                      <span className="text-[10px] bg-emerald-200/70 text-emerald-900 px-1 rounded tabular-nums">
                        {item.count}×
                      </span>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Missing Keywords */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <h4 className="text-xs font-bold text-rose-700 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  Missing Keywords from Job Posting ({result.missingKeywords.length})
                </h4>
                <span className="text-[11px] text-slate-400">Recommended to add</span>
              </div>
              {result.missingKeywords.length === 0 ? (
                <p className="text-xs text-emerald-600 font-medium">Great job! All priority keywords are present.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {result.missingKeywords.map((item, mIdx) => (
                    <span
                      key={mIdx}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border ${
                        item.importance === 'High'
                          ? 'bg-rose-50 text-rose-800 border-rose-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      <span>{item.keyword}</span>
                      <span className="text-[9px] uppercase tracking-wider font-semibold opacity-75">
                        {item.importance}
                      </span>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* AdSense In-Between Unit */}
      <AdSenseSlot slotId="ats-checker-bottom" format="banner" />
    </div>
  );
};
