import React from 'react';

interface AdSenseSlotProps {
  slotId?: string;
  format?: 'leaderboard' | 'rectangle' | 'banner' | 'in-article';
  className?: string;
  label?: string;
}

export const AdSenseSlot: React.FC<AdSenseSlotProps> = ({
  slotId = 'default-slot',
  format = 'banner',
  className = '',
  label = 'ADVERTISEMENT'
}) => {
  // Dimension and styling mapping based on Google AdSense standards
  const getContainerStyle = () => {
    switch (format) {
      case 'leaderboard':
        return 'min-h-[90px] w-full max-w-[728px] mx-auto';
      case 'rectangle':
        return 'min-h-[250px] w-full max-w-[300px] mx-auto';
      case 'in-article':
        return 'min-h-[120px] w-full max-w-[680px] mx-auto my-8';
      case 'banner':
      default:
        return 'min-h-[100px] w-full max-w-4xl mx-auto my-6';
    }
  };

  return (
    <aside
      aria-label="Advertisement container"
      className={`ad-container no-print px-4 py-3 bg-slate-50/80 border border-slate-200/90 rounded-lg text-center flex flex-col items-center justify-center transition-all ${getContainerStyle()} ${className}`}
    >
      <div className="w-full flex items-center justify-between pb-1.5 border-b border-slate-200/60 mb-2">
        <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
          {label}
        </span>
        <span className="text-[10px] text-slate-400 font-mono">
          AdSense Slot #{slotId.slice(0, 8)}
        </span>
      </div>

      <div className="w-full flex-1 flex flex-col items-center justify-center py-2 text-slate-400">
        <div className="flex items-center gap-2 mb-1">
          <svg className="w-4 h-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <span className="text-xs font-medium text-slate-500">Google AdSense Responsive Unit</span>
        </div>
        <p className="text-[11px] text-slate-400 max-w-md">
          Clean non-intrusive ad placement reserved for Google Auto Ads &amp; Display Network
        </p>
      </div>
    </aside>
  );
};
