import React, { useState } from 'react';
import { 
  FileCheck2, 
  Calculator, 
  Laptop, 
  DollarSign, 
  PenTool, 
  PieChart, 
  FileWarning, 
  TrendingUp 
} from 'lucide-react';
import { BLOG_ARTICLES } from '../../data/blogArticles';
import { BlogArticle } from '../../types';
import { AdSenseSlot } from '../common/AdSenseSlot';

function getArticleGradient(category: string): string {
  switch (category) {
    case 'Career & ATS':
      return 'bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-900';
    case 'Global Tax & Finance':
      return 'bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900';
    case 'Freelance & Remote':
      return 'bg-gradient-to-br from-indigo-700 via-purple-700 to-slate-900';
    case 'Salary Negotiation':
      return 'bg-gradient-to-br from-blue-700 via-emerald-600 to-slate-900';
    default:
      return 'bg-gradient-to-br from-slate-800 to-slate-950';
  }
}

function getArticleIcon(slug: string) {
  switch (slug) {
    case 'how-to-pass-ai-ats-resume-scanners-2026':
      return <FileCheck2 className="w-5 h-5 text-white" />;
    case 'uae-vs-uk-vs-usa-2026-expat-take-home-salary-tax-guide':
      return <Calculator className="w-5 h-5 text-white" />;
    case 'top-high-paying-remote-jobs-2026-how-to-land-them':
      return <Laptop className="w-5 h-5 text-white" />;
    case 'how-to-price-freelance-services-without-undercharging':
      return <DollarSign className="w-5 h-5 text-white" />;
    case 'complete-guide-writing-winning-cover-letter-ai':
      return <PenTool className="w-5 h-5 text-white" />;
    case 'smart-tax-planning-tips-remote-workers-freelancers':
      return <PieChart className="w-5 h-5 text-white" />;
    case 'top-10-resume-mistakes-cv-rejected-instantly':
      return <FileWarning className="w-5 h-5 text-white" />;
    case 'how-to-negotiate-higher-starting-salary-2026':
      return <TrendingUp className="w-5 h-5 text-white" />;
    default:
      return <FileCheck2 className="w-5 h-5 text-white" />;
  }
}

interface BlogListProps {
  onSelectArticle: (article: BlogArticle) => void;
}

export const BlogList: React.FC<BlogListProps> = ({ onSelectArticle }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Career & ATS', 'Global Tax & Finance', 'Freelance & Remote', 'Salary Negotiation'];

  const filteredArticles = BLOG_ARTICLES.filter(article => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full space-y-8">
      {/* Blog Hero Header */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs text-center max-w-4xl mx-auto space-y-3">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Career, Tax &amp; Global Compensation Intelligence
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Comprehensive, evidence-based guides written by seasoned technical recruiters, international tax specialists, and career strategists for the 2026 job landscape.
        </p>

        {/* Search Bar */}
        <div className="max-w-md mx-auto pt-2">
          <input
            type="text"
            placeholder="Search guides (e.g., ATS, Dubai tax, freelance pricing)..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full text-xs px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 pt-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Top AdSense Container */}
      <AdSenseSlot slotId="blog-index-top" format="leaderboard" />

      {/* Article Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map(article => (
          <article
            key={article.slug}
            onClick={() => onSelectArticle(article)}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col overflow-hidden cursor-pointer group"
          >
            {/* Visual Banner with CSS Gradient and Lucide Icon */}
            <div className={`relative h-36 w-full overflow-hidden ${getArticleGradient(article.category)} p-4 flex flex-col justify-between text-white`}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/20 backdrop-blur-xs text-white">
                  {article.category}
                </span>
                <span className="text-[11px] text-white/80 font-mono">{article.readTime}</span>
              </div>
              <div className="flex items-end justify-between">
                <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-xs">
                  {getArticleIcon(article.slug)}
                </div>
                <span className="text-[10px] text-white/70 font-medium">2026 Guide</span>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                {/* Clean unboxed metadata with dot separators - strictly adhering to frontend design constitution */}
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <span className="font-semibold text-blue-700">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishDate}</span>
                </div>

                <h2 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                  {article.title}
                </h2>

                <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                  {article.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-medium text-slate-700">{article.author.name}</span>
                <span className="text-blue-600 font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  Read Guide →
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
          <p className="text-sm text-slate-500">No articles matched your search. Try resetting the category filter.</p>
        </div>
      )}

      {/* Bottom AdSense Container */}
      <AdSenseSlot slotId="blog-index-bottom" format="banner" />
    </div>
  );
};
