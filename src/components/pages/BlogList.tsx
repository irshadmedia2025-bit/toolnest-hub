import React, { useState } from 'react';
import { BLOG_ARTICLES } from '../../data/blogArticles';
import { BlogArticle } from '../../types';
import { AdSenseSlot } from '../common/AdSenseSlot';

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
            {article.featuredImage && (
              <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                <img
                  src={article.featuredImage}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => { (e.currentTarget as HTMLElement).style.display = 'none'; }}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                />
              </div>
            )}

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
