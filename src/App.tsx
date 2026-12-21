import React, { useState, useEffect } from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { HeroSection } from './components/home/HeroSection';
import { ResumeBuilder } from './components/tools/ResumeBuilder';
import { AtsChecker } from './components/tools/AtsChecker';
import { SalaryCalculator } from './components/tools/SalaryCalculator';
import { CoverLetterGenerator } from './components/tools/CoverLetterGenerator';
import { FreelanceCalculator } from './components/tools/FreelanceCalculator';
import { BlogList } from './components/pages/BlogList';
import { BlogPost } from './components/pages/BlogPost';
import { PrivacyPolicy } from './components/pages/PrivacyPolicy';
import { TermsConditions } from './components/pages/TermsConditions';
import { Disclaimer } from './components/pages/Disclaimer';
import { AboutUs } from './components/pages/AboutUs';
import { ContactUs } from './components/pages/ContactUs';
import { BLOG_ARTICLES } from './data/blogArticles';
import { BlogArticle } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  // Helper to parse route from current window.location.pathname and hash
  const parseCurrentLocation = () => {
    // Strip leading and trailing slashes
    let path = window.location.pathname.replace(/^\/+|\/+$/g, '').trim();

    // Fallback to hash if pathname is empty (root) but hash exists
    if (!path && window.location.hash) {
      path = window.location.hash.replace(/^#\/?/, '').trim();
    }

    if (!path || path === '' || path === 'home') {
      return { tab: 'home', article: null };
    }

    if (path.startsWith('blog/')) {
      const slug = path.replace('blog/', '').trim();
      const found = BLOG_ARTICLES.find(a => a.slug === slug);
      if (found) {
        return { tab: 'blog', article: found };
      }
      return { tab: 'blog', article: null };
    }

    const validTabs = [
      'resume-builder',
      'ats-checker',
      'salary-calculator',
      'cover-letter-prep',
      'freelance-calculator',
      'blog',
      'privacy-policy',
      'terms',
      'disclaimer',
      'about',
      'contact'
    ];

    if (validTabs.includes(path)) {
      return { tab: path, article: null };
    }

    return { tab: 'home', article: null };
  };

  // Sync state with URL pathname & browser history
  useEffect(() => {
    const handleLocationChange = () => {
      const { tab, article } = parseCurrentLocation();
      setCurrentTab(tab);
      setSelectedArticle(article);
    };

    // Initial check on mount
    handleLocationChange();

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  // Update document title for SEO across client-side routes
  useEffect(() => {
    if (selectedArticle) {
      document.title = `${selectedArticle.title} — ToolNest`;
    } else {
      const titles: Record<string, string> = {
        'home': 'ToolNest — Smart Career, AI Resume & Global Finance Calculator Hub',
        'resume-builder': 'AI Resume & CV Builder (Live Preview + PDF) — ToolNest',
        'ats-checker': 'ATS Resume Keyword & Score Checker — ToolNest',
        'salary-calculator': '2026 Global Take-Home Salary & Tax Calculator — ToolNest',
        'cover-letter-prep': 'AI Cover Letter & Interview Prep Generator — ToolNest',
        'freelance-calculator': 'Freelance Hourly Rate & Profit Calculator — ToolNest',
        'blog': 'Career, Tax & Remote Work Guides (2026) — ToolNest',
        'privacy-policy': 'Privacy Policy (Google AdSense & GDPR) — ToolNest',
        'terms': 'Terms & Conditions — ToolNest',
        'disclaimer': 'Financial & Career Advice Disclaimer — ToolNest',
        'about': 'About Us & Editorial Standards — ToolNest',
        'contact': 'Contact Us & Inquiries — ToolNest'
      };
      document.title = titles[currentTab] || 'ToolNest — Smart Career & Finance Hub';
    }
  }, [currentTab, selectedArticle]);

  const navigateTo = (tab: string) => {
    const targetPath = tab === 'home' ? '/' : `/${tab}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setCurrentTab(tab);
    setSelectedArticle(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArticle = (article: BlogArticle) => {
    const targetPath = `/blog/${article.slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setSelectedArticle(article);
    setCurrentTab('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToBlog = () => {
    if (window.location.pathname !== '/blog') {
      window.history.pushState(null, '', '/blog');
    }
    setSelectedArticle(null);
    setCurrentTab('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Navigation */}
      <Navbar currentTab={currentTab} onNavigate={navigateTo} />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {currentTab === 'home' && (
          <HeroSection onSelectTool={navigateTo} />
        )}

        {currentTab === 'resume-builder' && (
          <div className="space-y-6">
            <div className="no-print border-b border-slate-200 pb-4">
              <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
                Career Document Studio
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                AI Resume &amp; CV Builder
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Design ATS-optimized, single-column resumes with real-time formatting preview and direct print / PDF download.
              </p>
            </div>
            <ResumeBuilder />
          </div>
        )}

        {currentTab === 'ats-checker' && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
                Algorithmic Screening Optimization
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                ATS Resume Keyword &amp; Score Checker
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Paste your resume alongside the target job description to compute your match score (0–100%) and uncover missing keywords.
              </p>
            </div>
            <AtsChecker />
          </div>
        )}

        {currentTab === 'salary-calculator' && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
                Global Wealth &amp; Compensation
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                2026 Global Take-Home Salary &amp; Tax Calculator
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Simulate real net income across the United States, United Kingdom, United Arab Emirates (0% tax), and Pakistan.
              </p>
            </div>
            <SalaryCalculator />
          </div>
        )}

        {currentTab === 'cover-letter-prep' && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">
                Application &amp; Interview Acceleration
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                AI Cover Letter &amp; Interview Prep Generator
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Generate customized cover letters and 5 role-specific behavioral questions with structured STAR-method answers.
              </p>
            </div>
            <CoverLetterGenerator />
          </div>
        )}

        {currentTab === 'freelance-calculator' && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <div className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">
                Independent Business Profitability
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Freelance Hourly Rate &amp; Profit Calculator
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Accurately price your consulting services accounting for billable hours, self-employment taxes, overhead, and margin.
              </p>
            </div>
            <FreelanceCalculator />
          </div>
        )}

        {currentTab === 'blog' && (
          selectedArticle ? (
            <BlogPost article={selectedArticle} onBack={handleBackToBlog} onSelectTool={navigateTo} />
          ) : (
            <BlogList onSelectArticle={handleSelectArticle} />
          )
        )}

        {currentTab === 'privacy-policy' && <PrivacyPolicy />}
        {currentTab === 'terms' && <TermsConditions />}
        {currentTab === 'disclaimer' && <Disclaimer />}
        {currentTab === 'about' && <AboutUs onSelectTool={navigateTo} />}
        {currentTab === 'contact' && <ContactUs />}
      </main>

      {/* Footer */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
}
