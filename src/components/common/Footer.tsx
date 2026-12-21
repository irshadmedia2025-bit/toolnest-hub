import React from 'react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="no-print bg-slate-900 text-slate-300 border-t border-slate-800 mt-20 pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-extrabold text-sm shadow-xs">
                TN
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                ToolNest
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Smart Career, AI Resume &amp; Global Finance Calculator Hub. Inspired by the utility transparency of Omni Calculator and Jobscan. Designed for job seekers, remote employees, expats, and freelancers worldwide.
            </p>
            <div className="text-[11px] text-slate-500">
              Client-side calculations · 2026 Statutory Tax Updates · Zero forced paywalls
            </div>
          </div>

          {/* Interactive Tools Col */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Career &amp; Finance Tools
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="/resume-builder"
                  onClick={(e) => { e.preventDefault(); onNavigate('resume-builder'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  AI Resume &amp; CV Builder
                </a>
              </li>
              <li>
                <a
                  href="/ats-checker"
                  onClick={(e) => { e.preventDefault(); onNavigate('ats-checker'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  ATS Keyword &amp; Score Scanner
                </a>
              </li>
              <li>
                <a
                  href="/salary-calculator"
                  onClick={(e) => { e.preventDefault(); onNavigate('salary-calculator'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  2026 Global Salary &amp; Tax
                </a>
              </li>
              <li>
                <a
                  href="/cover-letter-prep"
                  onClick={(e) => { e.preventDefault(); onNavigate('cover-letter-prep'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  Cover Letter &amp; Interview Prep
                </a>
              </li>
              <li>
                <a
                  href="/freelance-calculator"
                  onClick={(e) => { e.preventDefault(); onNavigate('freelance-calculator'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  Freelance Hourly Rate &amp; Profit
                </a>
              </li>
            </ul>
          </div>

          {/* SEO Guides & Blog Col */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Popular 2026 Guides
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a
                  href="/blog"
                  onClick={(e) => { e.preventDefault(); onNavigate('blog'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  Pass ATS Resume Scanners
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => { e.preventDefault(); onNavigate('blog'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  UAE vs UK vs USA Expat Tax
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => { e.preventDefault(); onNavigate('blog'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  Top Remote Jobs in 2026
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => { e.preventDefault(); onNavigate('blog'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  Price Freelance Without Undercharging
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => { e.preventDefault(); onNavigate('blog'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left text-blue-400 font-medium block"
                >
                  View All 8 In-Depth Guides →
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance Col */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Legal &amp; Support
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => { e.preventDefault(); onNavigate('privacy-policy'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  Privacy Policy (AdSense &amp; GDPR)
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => { e.preventDefault(); onNavigate('terms'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a
                  href="/disclaimer"
                  onClick={(e) => { e.preventDefault(); onNavigate('disclaimer'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  Financial &amp; Career Disclaimer
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => { e.preventDefault(); onNavigate('about'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  About ToolNest
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}
                  className="hover:text-white transition-colors cursor-pointer text-left block"
                >
                  Contact Us &amp; Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 ToolNest. All rights reserved. Built for career and financial clarity.
          </div>
          <div className="flex items-center gap-4">
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300">
              Sitemap.xml
            </a>
            <span>·</span>
            <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300">
              Robots.txt
            </a>
            <span>·</span>
            <span className="text-slate-600">AdSense Ready (ads.txt)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
