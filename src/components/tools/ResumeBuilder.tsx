import React, { useState } from 'react';
import { ResumeData, ResumeExperience, ResumeEducation } from '../../types';
import { AdSenseSlot } from '../common/AdSenseSlot';

const INITIAL_RESUME: ResumeData = {
  fullName: 'Sarah J. Jenkins',
  targetRole: 'Senior Full Stack Software Engineer',
  email: 'sarah.jenkins@example.com',
  phone: '+1 (555) 382-9012',
  location: 'New York, NY (Open to Remote)',
  linkedin: 'linkedin.com/in/sarahjenkins',
  website: 'github.com/sarahjenkins-dev',
  summary: 'Results-driven Senior Full Stack Engineer with 6+ years of experience engineering high-performance web applications in React, TypeScript, Node.js, and AWS cloud environments. Proven track record of boosting Core Web Vitals to 96+ and mentoring cross-functional squads to deliver mission-critical software.',
  skills: [
    'React', 'TypeScript', 'Node.js', 'Next.js', 'AWS Cloud', 'Docker',
    'PostgreSQL', 'Redis', 'REST & GraphQL APIs', 'Tailwind CSS',
    'CI/CD Pipelines', 'Agile & Scrum Leadership'
  ],
  experience: [
    {
      id: 'exp-1',
      role: 'Senior Full Stack Engineer',
      company: 'CloudScale Technologies',
      location: 'New York, NY',
      startDate: '2022',
      endDate: 'Present',
      current: true,
      highlights: [
        'Spearheaded frontend migration to React 18 & TypeScript, boosting Core Web Vitals from 68 to 96 and reducing load time by 38%.',
        'Architected high-throughput microservices in Node.js and PostgreSQL, processing 4.2M+ transactions monthly with 99.98% uptime.',
        'Mentored 5 associate software engineers, establishing automated CI/CD linting and integration testing frameworks with Jest.'
      ]
    },
    {
      id: 'exp-2',
      role: 'Software Engineer',
      company: 'Apex Digital Labs',
      location: 'Boston, MA',
      startDate: '2019',
      endDate: '2022',
      current: false,
      highlights: [
        'Engineered responsive customer onboarding workflows in React and Tailwind CSS, increasing new signup conversion by 24%.',
        'Integrated third-party payment gateways and CRM webhooks with fault-tolerant retry queues in Redis.',
        'Collaborated closely with UX designers in Figma to build an accessible component library adopted by 3 cross-functional squads.'
      ]
    }
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'B.S. in Computer Science',
      school: 'Columbia University',
      location: 'New York, NY',
      gradYear: '2019',
      details: 'Magna Cum Laude · Dean\'s Honors List'
    }
  ],
  certifications: [
    'AWS Certified Solutions Architect (Associate)',
    'Certified Kubernetes Application Developer (CKAD)'
  ],
  template: 'executive'
};

export const ResumeBuilder: React.FC = () => {
  const [resume, setResume] = useState<ResumeData>(INITIAL_RESUME);
  const [skillInput, setSkillInput] = useState('');
  const [certInput, setCertInput] = useState('');
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');

  const handlePrint = () => {
    window.print();
  };

  const handleAddSkill = () => {
    if (!skillInput.trim()) return;
    setResume(prev => ({
      ...prev,
      skills: [...prev.skills, skillInput.trim()]
    }));
    setSkillInput('');
  };

  const handleRemoveSkill = (index: number) => {
    setResume(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const handleAddCert = () => {
    if (!certInput.trim()) return;
    setResume(prev => ({
      ...prev,
      certifications: [...prev.certifications, certInput.trim()]
    }));
    setCertInput('');
  };

  const handleRemoveCert = (index: number) => {
    setResume(prev => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== index)
    }));
  };

  const handleAddExperience = () => {
    const newExp: ResumeExperience = {
      id: `exp-${Date.now()}`,
      role: 'Software Engineer',
      company: 'Company Name',
      location: 'City, State',
      startDate: '2023',
      endDate: 'Present',
      current: true,
      highlights: ['Delivered key product milestones resulting in measurable business efficiency.']
    };
    setResume(prev => ({
      ...prev,
      experience: [newExp, ...prev.experience]
    }));
  };

  const handleUpdateExperience = (id: string, field: keyof ResumeExperience, val: any) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.map(exp => exp.id === id ? { ...exp, [field]: val } : exp)
    }));
  };

  const handleRemoveExperience = (id: string) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const handleAddHighlight = (expId: string) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.map(exp => {
        if (exp.id === expId) {
          return {
            ...exp,
            highlights: [...exp.highlights, 'Quantified accomplishment: Achieved outcome by implementing initiative.']
          };
        }
        return exp;
      })
    }));
  };

  const handleUpdateHighlight = (expId: string, hIdx: number, val: string) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.map(exp => {
        if (exp.id === expId) {
          const updated = [...exp.highlights];
          updated[hIdx] = val;
          return { ...exp, highlights: updated };
        }
        return exp;
      })
    }));
  };

  const handleRemoveHighlight = (expId: string, hIdx: number) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.map(exp => {
        if (exp.id === expId) {
          return {
            ...exp,
            highlights: exp.highlights.filter((_, i) => i !== hIdx)
          };
        }
        return exp;
      })
    }));
  };

  const handleAddEducation = () => {
    const newEdu: ResumeEducation = {
      id: `edu-${Date.now()}`,
      degree: 'B.S. in Discipline',
      school: 'University Name',
      location: 'City, State',
      gradYear: '2023'
    };
    setResume(prev => ({
      ...prev,
      education: [...prev.education, newEdu]
    }));
  };

  const handleUpdateEducation = (id: string, field: keyof ResumeEducation, val: string) => {
    setResume(prev => ({
      ...prev,
      education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: val } : edu)
    }));
  };

  const handleRemoveEducation = (id: string) => {
    setResume(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const handleResetToSample = () => {
    setResume(INITIAL_RESUME);
  };

  return (
    <div className="w-full">
      {/* Controls Bar */}
      <div className="no-print mb-6 p-4 bg-white border border-slate-200 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('editor')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'editor' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Form Editor
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'preview' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Full Live Preview
            </button>
          </div>

          <div className="h-4 w-[1px] bg-slate-200 mx-1 hidden sm:block" />

          {/* Template Switcher */}
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <span className="font-medium text-slate-500">Style:</span>
            {(['executive', 'modern', 'minimal'] as const).map(t => (
              <button
                key={t}
                onClick={() => setResume(p => ({ ...p, template: t }))}
                className={`px-2.5 py-1 text-xs rounded border transition-colors capitalize ${
                  resume.template === t
                    ? 'border-blue-600 bg-blue-50 text-blue-700 font-semibold'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleResetToSample}
            className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Reset Sample
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Download / Print PDF
          </button>
        </div>
      </div>

      {/* Editor & Live Preview Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Editor Column (active if tab is editor or on large viewports) */}
        <div className={`no-print lg:col-span-6 space-y-6 ${activeTab === 'preview' ? 'hidden lg:block' : 'block'}`}>
          {/* Personal Info */}
          <section className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center justify-between">
              <span>Personal &amp; Contact Details</span>
              <span className="text-xs text-slate-400 font-normal">Step 1 of 4</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Full Name</label>
                <input
                  type="text"
                  value={resume.fullName}
                  onChange={e => setResume({ ...resume, fullName: e.target.value })}
                  className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Target Title / Role</label>
                <input
                  type="text"
                  value={resume.targetRole}
                  onChange={e => setResume({ ...resume, targetRole: e.target.value })}
                  className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Email Address</label>
                <input
                  type="email"
                  value={resume.email}
                  onChange={e => setResume({ ...resume, email: e.target.value })}
                  className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={resume.phone}
                  onChange={e => setResume({ ...resume, phone: e.target.value })}
                  className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Location / Mobility</label>
                <input
                  type="text"
                  value={resume.location}
                  onChange={e => setResume({ ...resume, location: e.target.value })}
                  className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">LinkedIn / Portfolio URL</label>
                <input
                  type="text"
                  value={resume.linkedin}
                  onChange={e => setResume({ ...resume, linkedin: e.target.value })}
                  className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="block text-xs font-medium text-slate-600 mb-1">Executive Summary</label>
              <textarea
                rows={3}
                value={resume.summary}
                onChange={e => setResume({ ...resume, summary: e.target.value })}
                className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </section>

          {/* Work Experience */}
          <section className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Work Experience</h3>
              <button
                type="button"
                onClick={handleAddExperience}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md"
              >
                + Add Role
              </button>
            </div>

            <div className="space-y-4">
              {resume.experience.map((exp, idx) => (
                <div key={exp.id} className="p-3 bg-slate-50 border border-slate-200/80 rounded-lg space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">Role #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveExperience(exp.id)}
                      className="text-xs text-red-500 hover:text-red-700 font-medium"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Job Title"
                      value={exp.role}
                      onChange={e => handleUpdateExperience(exp.id, 'role', e.target.value)}
                      className="text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded focus:ring-1 focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      placeholder="Company"
                      value={exp.company}
                      onChange={e => handleUpdateExperience(exp.id, 'company', e.target.value)}
                      className="text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded focus:ring-1 focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      placeholder="Location"
                      value={exp.location}
                      onChange={e => handleUpdateExperience(exp.id, 'location', e.target.value)}
                      className="text-xs px-2.5 py-1.5 bg-white border border-slate-200 rounded focus:ring-1 focus:ring-blue-500"
                    />
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        placeholder="Start"
                        value={exp.startDate}
                        onChange={e => handleUpdateExperience(exp.id, 'startDate', e.target.value)}
                        className="w-1/2 text-xs px-2 py-1.5 bg-white border border-slate-200 rounded focus:ring-1 focus:ring-blue-500"
                      />
                      <input
                        type="text"
                        placeholder="End (or Present)"
                        value={exp.endDate}
                        onChange={e => handleUpdateExperience(exp.id, 'endDate', e.target.value)}
                        className="w-1/2 text-xs px-2 py-1.5 bg-white border border-slate-200 rounded focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Bullet Points */}
                  <div className="mt-2 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                        Key Accomplishment Bullets
                      </label>
                      <button
                        type="button"
                        onClick={() => handleAddHighlight(exp.id)}
                        className="text-[11px] text-blue-600 font-medium hover:underline"
                      >
                        + Add Bullet
                      </button>
                    </div>
                    {exp.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-1.5">
                        <span className="text-slate-400 text-xs mt-1.5">·</span>
                        <textarea
                          rows={2}
                          value={h}
                          onChange={e => handleUpdateHighlight(exp.id, hIdx, e.target.value)}
                          className="flex-1 text-xs px-2 py-1 bg-white border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveHighlight(exp.id, hIdx)}
                          className="text-slate-400 hover:text-red-500 text-xs p-1"
                          title="Delete bullet"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills & Certifications */}
          <section className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3">Skills &amp; Competencies</h3>
            <div className="flex gap-2 mb-2.5">
              <input
                type="text"
                placeholder="Add skill (e.g., Python, AWS, Agile)"
                value={skillInput}
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                className="flex-1 text-xs px-3 py-1.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="px-3 py-1.5 text-xs font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {resume.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs bg-slate-100 text-slate-800 rounded-md border border-slate-200"
                >
                  {skill}
                  <button
                    onClick={() => handleRemoveSkill(sIdx)}
                    className="text-slate-400 hover:text-red-600 text-xs font-bold leading-none"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            {/* Certifications */}
            <div className="mt-4 pt-3 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Certifications</h4>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="e.g. AWS Solutions Architect"
                  value={certInput}
                  onChange={e => setCertInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddCert())}
                  className="flex-1 text-xs px-3 py-1.5 border border-slate-200 rounded-lg"
                />
                <button
                  type="button"
                  onClick={handleAddCert}
                  className="px-3 py-1.5 text-xs font-semibold bg-slate-900 text-white rounded-lg"
                >
                  Add
                </button>
              </div>
              <div className="space-y-1">
                {resume.certifications.map((cert, cIdx) => (
                  <div key={cIdx} className="flex items-center justify-between text-xs py-1 px-2 bg-slate-50 rounded border border-slate-200/60">
                    <span className="text-slate-700">{cert}</span>
                    <button onClick={() => handleRemoveCert(cIdx)} className="text-slate-400 hover:text-red-500">×</button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Education */}
          <section className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Education</h3>
              <button
                type="button"
                onClick={handleAddEducation}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md"
              >
                + Add Degree
              </button>
            </div>
            {resume.education.map((edu) => (
              <div key={edu.id} className="p-3 bg-slate-50 border border-slate-200/80 rounded-lg space-y-2 mb-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-700">{edu.degree || 'Degree'}</span>
                  <button onClick={() => handleRemoveEducation(edu.id)} className="text-xs text-red-500">Remove</button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Degree / Major"
                    value={edu.degree}
                    onChange={e => handleUpdateEducation(edu.id, 'degree', e.target.value)}
                    className="text-xs px-2 py-1 bg-white border border-slate-200 rounded"
                  />
                  <input
                    type="text"
                    placeholder="Institution"
                    value={edu.school}
                    onChange={e => handleUpdateEducation(edu.id, 'school', e.target.value)}
                    className="text-xs px-2 py-1 bg-white border border-slate-200 rounded"
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={edu.location}
                    onChange={e => handleUpdateEducation(edu.id, 'location', e.target.value)}
                    className="text-xs px-2 py-1 bg-white border border-slate-200 rounded"
                  />
                  <input
                    type="text"
                    placeholder="Grad Year"
                    value={edu.gradYear}
                    onChange={e => handleUpdateEducation(edu.id, 'gradYear', e.target.value)}
                    className="text-xs px-2 py-1 bg-white border border-slate-200 rounded"
                  />
                </div>
              </div>
            ))}
          </section>
        </div>

        {/* Live Preview Column (Always visible on desktop, or when preview tab active on mobile) */}
        <div className={`lg:col-span-6 ${activeTab === 'editor' ? 'hidden lg:block' : 'block'}`}>
          <div className="sticky top-20">
            <div className="no-print mb-2 flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-slate-700">A4 Live Document Preview</span>
              <span className="text-[11px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-medium">
                ATS-Optimized Clean Formatting
              </span>
            </div>

            {/* Resume Sheet Container */}
            <div
              id="resume-print-area"
              className={`bg-white rounded-xl shadow-lg border border-slate-200/80 p-8 sm:p-10 transition-all text-slate-800 ${
                resume.template === 'modern'
                  ? 'border-t-4 border-t-blue-600'
                  : resume.template === 'minimal'
                  ? 'font-serif border-t-2 border-t-slate-800'
                  : 'border-t-4 border-t-slate-800'
              }`}
              style={{ minHeight: '842px' }}
            >
              {/* Header */}
              <div className="border-b border-slate-200 pb-4 mb-5">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mb-1">
                  {resume.fullName || 'Your Name'}
                </h1>
                <p className="text-sm font-semibold text-blue-700 tracking-wide mb-2.5">
                  {resume.targetRole || 'Target Career Role'}
                </p>
                <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-slate-600">
                  {resume.email && <span>{resume.email}</span>}
                  {resume.phone && <span className="text-slate-300">·</span>}
                  {resume.phone && <span>{resume.phone}</span>}
                  {resume.location && <span className="text-slate-300">·</span>}
                  {resume.location && <span>{resume.location}</span>}
                  {resume.linkedin && <span className="text-slate-300">·</span>}
                  {resume.linkedin && <span className="text-blue-600">{resume.linkedin}</span>}
                </div>
              </div>

              {/* Summary */}
              {resume.summary && (
                <div className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 pb-1 border-b border-slate-100">
                    Professional Summary
                  </h2>
                  <p className="text-xs leading-relaxed text-slate-700 text-justify">
                    {resume.summary}
                  </p>
                </div>
              )}

              {/* Skills */}
              {resume.skills.length > 0 && (
                <div className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 pb-1 border-b border-slate-100">
                    Core Technical &amp; Strategic Competencies
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {resume.skills.map((s, idx) => (
                      <span key={idx} className="text-xs px-2 py-0.5 bg-slate-100 text-slate-800 rounded font-medium">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Work Experience */}
              <div className="mb-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 pb-1 border-b border-slate-100">
                  Work Experience
                </h2>
                <div className="space-y-4">
                  {resume.experience.map(exp => (
                    <div key={exp.id} className="space-y-1">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs font-bold text-slate-900">{exp.role}</span>
                        <span className="text-[11px] font-medium text-slate-500 tabular-nums">
                          {exp.startDate} — {exp.endDate}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between text-xs text-slate-600 mb-1.5">
                        <span className="font-semibold text-blue-700">{exp.company}</span>
                        <span className="text-[11px] text-slate-400">{exp.location}</span>
                      </div>
                      <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-slate-700 leading-normal">
                        {exp.highlights.map((h, hIdx) => (
                          <li key={hIdx}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              {resume.education.length > 0 && (
                <div className="mb-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 pb-1 border-b border-slate-100">
                    Education
                  </h2>
                  <div className="space-y-2">
                    {resume.education.map(edu => (
                      <div key={edu.id} className="flex items-baseline justify-between text-xs">
                        <div>
                          <span className="font-bold text-slate-900">{edu.degree}</span>
                          <span className="text-slate-400 mx-1">·</span>
                          <span className="text-slate-700">{edu.school}</span>
                          {edu.details && <span className="text-slate-500 text-[11px] block">{edu.details}</span>}
                        </div>
                        <span className="text-[11px] text-slate-500 tabular-nums">{edu.gradYear}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Certifications */}
              {resume.certifications.length > 0 && (
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 pb-1 border-b border-slate-100">
                    Certifications &amp; Credentials
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs text-slate-700">
                    {resume.certifications.map((c, i) => (
                      <span key={i} className="font-medium">
                        ✓ {c} {i < resume.certifications.length - 1 ? '·' : ''}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Ad container below preview */}
            <AdSenseSlot slotId="resume-builder-side" format="rectangle" className="mt-6" />
          </div>
        </div>
      </div>
    </div>
  );
};
