import React from 'react';
import { BlogArticle } from '../../types';
import { AdSenseSlot } from '../common/AdSenseSlot';

interface BlogPostProps {
  article: BlogArticle;
  onBack: () => void;
  onSelectTool?: (toolId: string) => void;
}

export const BlogPost: React.FC<BlogPostProps> = ({ article, onBack, onSelectTool }) => {
  // Simple markdown renderer for headers, tables, and paragraphs
  const renderFormattedContent = (content: string) => {
    const lines = content.trim().split('\n');
    const elements: React.ReactNode[] = [];
    let currentParagraph: string[] = [];
    let inTable = false;
    let tableRows: string[][] = [];
    let lineIdx = 0;

    const flushParagraph = () => {
      if (currentParagraph.length > 0) {
        const text = currentParagraph.join(' ').trim();
        if (text) {
          elements.push(
            <p key={`p-${lineIdx++}`} className="text-sm leading-relaxed text-slate-700 mb-4">
              {text}
            </p>
          );
        }
        currentParagraph = [];
      }
    };

    const flushTable = () => {
      if (tableRows.length > 0) {
        const headerRow = tableRows[0];
        const bodyRows = tableRows.slice(2); // Skip separator row
        elements.push(
          <div key={`table-${lineIdx++}`} className="my-6 overflow-x-auto">
            <table className="w-full text-xs text-left border border-slate-200 rounded-lg overflow-hidden">
              <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-[10px]">
                <tr>
                  {headerRow.map((cell, cIdx) => (
                    <th key={cIdx} className="p-3 border-b border-slate-200">
                      {cell.trim()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white font-mono">
                {bodyRows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50/60">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="p-3 text-slate-700">
                        {cell.trim()}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableRows = [];
        inTable = false;
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      // Check if entering or in a table
      if (line.startsWith('|') && line.endsWith('|')) {
        flushParagraph();
        inTable = true;
        const cols = line.split('|').slice(1, -1);
        tableRows.push(cols);
        continue;
      } else if (inTable) {
        flushTable();
      }

      // Headers
      if (line.startsWith('### ')) {
        flushParagraph();
        elements.push(
          <h3 key={`h3-${lineIdx++}`} className="text-lg font-bold text-slate-900 mt-6 mb-2 tracking-tight">
            {line.replace('### ', '')}
          </h3>
        );
      } else if (line.startsWith('## ')) {
        flushParagraph();
        elements.push(
          <h2 key={`h2-${lineIdx++}`} className="text-xl font-bold text-slate-900 mt-8 mb-3 tracking-tight">
            {line.replace('## ', '')}
          </h2>
        );
      } else if (line.startsWith('- ') || line.startsWith('• ')) {
        flushParagraph();
        elements.push(
          <li key={`li-${lineIdx++}`} className="text-sm text-slate-700 ml-4 list-disc leading-relaxed mb-1.5">
            {line.replace(/^[-•]\s*/, '')}
          </li>
        );
      } else if (line.match(/^\d+\.\s+/)) {
        flushParagraph();
        elements.push(
          <li key={`oli-${lineIdx++}`} className="text-sm text-slate-700 ml-4 list-decimal leading-relaxed mb-1.5">
            {line.replace(/^\d+\.\s*/, '')}
          </li>
        );
      } else if (line === '') {
        flushParagraph();
      } else {
        currentParagraph.push(line);
      }

      // Insert an in-article AdSense banner around 40% through the lines
      if (i === Math.floor(lines.length * 0.45)) {
        flushParagraph();
        elements.push(
          <AdSenseSlot key="in-article-ad" slotId={`article-${article.slug}-mid`} format="in-article" />
        );
      }
    }

    flushParagraph();
    flushTable();
    return elements;
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Navigation & Breadcrumbs */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 font-semibold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
        >
          ← Back to All Guides
        </button>
        <div className="flex items-center gap-2">
          <span>ToolNest</span>
          <span>/</span>
          <span>Guides</span>
          <span>/</span>
          <span className="text-slate-800 font-medium truncate max-w-[200px]">{article.title}</span>
        </div>
      </div>

      {/* Main Article Container */}
      <article className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-6 sm:p-10 space-y-6">
        {/* Article Meta Header */}
        <header className="space-y-4 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-blue-700">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>Published {article.publishDate}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {article.description}
          </p>

          <div className="flex items-center gap-3 pt-2">
            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-sm border border-slate-200">
              {article.author.name.charAt(0)}
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">{article.author.name}</div>
              <div className="text-[11px] text-slate-500">{article.author.role}</div>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        {article.featuredImage && (
          <div className="w-full aspect-video rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70">
            <img
              src={article.featuredImage}
              alt={article.title}
              referrerPolicy="no-referrer"
              onError={(e) => { (e.currentTarget as HTMLElement).style.display = 'none'; }}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Article Body */}
        <div className="prose prose-slate max-w-none pt-2">
          {renderFormattedContent(article.content)}
        </div>

        {/* Tags */}
        <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-400">Related Topics:</span>
          {article.tags.map((tag, tIdx) => (
            <span key={tIdx} className="text-xs text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
              #{tag}
            </span>
          ))}
        </div>

        {/* Interactive Tool Banner in Article */}
        <div className="mt-8 p-6 bg-blue-50/70 rounded-2xl border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm font-bold text-blue-900">
              Test your career materials with ToolNest Free Tools
            </h4>
            <p className="text-xs text-blue-700">
              Use our live ATS Resume Scanner or 2026 Salary Calculator to put these insights into practice.
            </p>
          </div>
          {onSelectTool && (
            <button
              onClick={() => onSelectTool('ats-checker')}
              className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs shrink-0 cursor-pointer"
            >
              Launch Free ATS Checker →
            </button>
          )}
        </div>
      </article>

      {/* Footer Ad Unit */}
      <AdSenseSlot slotId={`article-${article.slug}-bottom`} format="leaderboard" />
    </div>
  );
};
