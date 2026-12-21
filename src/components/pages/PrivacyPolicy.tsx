import React from 'react';
import { AdSenseSlot } from '../common/AdSenseSlot';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-xs space-y-6">
        <header className="border-b border-slate-100 pb-4">
          <div className="text-xs text-blue-600 font-bold uppercase tracking-wider mb-1">
            Legal &amp; Compliance Center
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Last Updated: January 1, 2026 · Effective Immediately
          </p>
        </header>

        <div className="prose prose-slate text-xs sm:text-sm text-slate-700 space-y-4 leading-relaxed">
          <p>
            At <strong>ToolNest</strong> (accessible from https://toolnest.app), the privacy of our visitors is of paramount importance to us. This Privacy Policy document outlines the types of personal information received and collected by ToolNest and how it is utilized.
          </p>

          <h2 className="text-base font-bold text-slate-900 pt-2">1. Google AdSense &amp; Third-Party Advertising Cookies</h2>
          <p>
            ToolNest uses Google AdSense and third-party vendor networks to serve contextual advertisements when you visit our website.
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Google DART Cookies:</strong> Google, as a third-party vendor, uses cookies to serve ads on ToolNest. Google&apos;s use of the DART cookie enables it to serve ads to users based on their visit to ToolNest and other sites on the Internet.
            </li>
            <li>
              <strong>Opting Out:</strong> Users may opt out of personalized advertising by visiting the{' '}
              <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                Google Ads Settings
              </a>{' '}
              or by visiting the Network Advertising Initiative opt-out page at{' '}
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                www.aboutads.info
              </a>.
            </li>
            <li>
              Third-party ad servers or ad networks use technology that sends advertisements and links directly to your browser. They automatically receive your IP address when this occurs. Other technologies (such as cookies, JavaScript, or Web Beacons) may also be used by third-party ad networks to measure the effectiveness of their advertisements and personalize advertising content.
            </li>
          </ul>

          <h2 className="text-base font-bold text-slate-900 pt-2">2. Client-Side Tool Processing &amp; Data Security</h2>
          <p>
            ToolNest prioritizes absolute confidentiality for sensitive career and financial calculations:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>ATS Resume Analysis &amp; Resume Builder:</strong> All resume parsing, keyword extraction, and PDF generation occur directly within your web browser. ToolNest does not permanently store, sell, or index your personal resume contents, phone numbers, or work experience on our servers.
            </li>
            <li>
              <strong>Salary &amp; Tax Calculators:</strong> Salary figures entered into the 2026 Global Tax Calculator or Freelance Calculator are computed client-side. We do not link salary inputs to personally identifiable records.
            </li>
          </ul>

          <h2 className="text-base font-bold text-slate-900 pt-2">3. Log Files</h2>
          <p>
            Like most standard website servers, ToolNest utilizes log files. These files merely log visitors to the site—usually a standard procedure for hosting services and analytics. The information inside the log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date/time stamps, referring/exit pages, and possibly the number of clicks. This information is used to analyze trends, administer the site, track user movement, and gather broad demographic data. IP addresses are not linked to any information that is personally identifiable.
          </p>

          <h2 className="text-base font-bold text-slate-900 pt-2">4. GDPR Data Protection Rights (European Users)</h2>
          <p>
            If you reside within the European Economic Area (EEA), you possess defined data protection rights under the General Data Protection Regulation (GDPR), including:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>The right to access, rectify, or erase any personal data we hold.</li>
            <li>The right to restrict or object to the processing of your personal data.</li>
            <li>The right to data portability.</li>
          </ul>

          <h2 className="text-base font-bold text-slate-900 pt-2">5. California Consumer Privacy Act (CCPA / CPRA)</h2>
          <p>
            Under the California Consumer Privacy Act, California consumers have the right to:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Request disclosure of categories and specific pieces of personal data collected.</li>
            <li>Request deletion of any personal data collected.</li>
            <li>Request that a business does not sell the consumer&apos;s personal data (ToolNest does not sell personal data).</li>
          </ul>

          <h2 className="text-base font-bold text-slate-900 pt-2">6. Contact Information</h2>
          <p>
            If you have any questions or require more information about our Privacy Policy, please feel free to contact us via our Contact form or via email at{' '}
            <span className="font-mono text-blue-600">privacy@toolnest.app</span>.
          </p>
        </div>
      </div>

      <AdSenseSlot slotId="privacy-bottom" format="banner" />
    </div>
  );
};
