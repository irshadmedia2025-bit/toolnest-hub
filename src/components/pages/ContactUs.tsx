import React, { useState } from 'react';
import { AdSenseSlot } from '../common/AdSenseSlot';

export const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Feedback',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate instantaneous clean client-side submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      subject: 'General Feedback',
      message: ''
    });
    setSubmitted(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-xs space-y-3 text-center sm:text-left">
        <div className="text-xs text-blue-600 font-bold uppercase tracking-wider">
          Get In Touch
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Contact ToolNest Team
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
          Have feedback on a calculator, an inquiry about Google AdSense advertising partnerships, or an idea for a new career tool? We read every submission.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Contact Form */}
        <div className="md:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-xs">
          {submitted ? (
            <div className="p-8 text-center space-y-4">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                ✓
              </div>
              <h3 className="text-lg font-bold text-slate-900">Message Received</h3>
              <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
                Thank you for contacting ToolNest, <span className="font-semibold text-slate-800">{formData.name}</span>! Our editorial and engineering support team will review your message and reply to <span className="font-mono text-slate-800">{formData.email}</span> shortly.
              </p>
              <button
                onClick={handleReset}
                className="mt-2 px-4 py-2 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. David Miller"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. david.miller@example.com"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Inquiry Topic
                </label>
                <select
                  value={formData.subject}
                  onChange={e => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full text-xs font-medium px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="General Feedback">General Feedback &amp; Suggestions</option>
                  <option value="Calculator Bug or Tax Rate Update">Calculator Bug or Tax Rate Update</option>
                  <option value="Advertising & AdSense Partnerships">Advertising &amp; AdSense Partnerships</option>
                  <option value="Editorial Contribution">Editorial &amp; Author Pitch</option>
                  <option value="Privacy or Legal Question">Privacy or Legal Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Message Details
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="How can we assist you today? Please provide any details or URLs relevant to your feedback..."
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full text-xs p-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      <span>Submitting Message...</span>
                    </>
                  ) : (
                    <span>Submit Message to ToolNest</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Contact Info & Direct Channels */}
        <div className="md:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Direct Communication
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <span className="font-semibold text-slate-700 block mb-0.5">Support &amp; Feedback:</span>
                <span className="font-mono text-blue-600">contact@toolnest.app</span>
              </div>
              <div>
                <span className="font-semibold text-slate-700 block mb-0.5">Editorial &amp; Guides:</span>
                <span className="font-mono text-blue-600">editorial@toolnest.app</span>
              </div>
              <div>
                <span className="font-semibold text-slate-700 block mb-0.5">Privacy &amp; Compliance:</span>
                <span className="font-mono text-blue-600">privacy@toolnest.app</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
              <span className="font-semibold text-slate-700 block mb-1">Response Time:</span>
              Our support team strives to answer all user inquiries within 24 to 48 business hours.
            </div>
          </div>

          {/* Quick FAQ Box */}
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 space-y-3 text-xs">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider">
              Frequently Asked Questions
            </h4>
            <div className="space-y-2 text-slate-600">
              <div>
                <span className="font-semibold text-slate-800 block">Are ToolNest tools really 100% free?</span>
                Yes, our resume builder, tax calculators, and ATS tools are completely free with zero hidden credit card signups.
              </div>
              <div>
                <span className="font-semibold text-slate-800 block">Does ToolNest save my resume content?</span>
                No. All ATS keyword matching and resume PDF generation happen locally in your browser.
              </div>
            </div>
          </div>
        </div>
      </div>

      <AdSenseSlot slotId="contact-bottom" format="banner" />
    </div>
  );
};
