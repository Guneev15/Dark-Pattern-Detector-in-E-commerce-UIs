import React from 'react';

const BRAND_COLORS: Record<string, { bg: string; text: string; short: string }> = {
  amazon: { bg: 'bg-amber-500', text: 'text-slate-950', short: 'AZ' },
  'amazon india': { bg: 'bg-amber-500', text: 'text-slate-950', short: 'AZ' },
  flipkart: { bg: 'bg-blue-600', text: 'text-white', short: 'FK' },
  myntra: { bg: 'bg-pink-600', text: 'text-white', short: 'MY' },
  croma: { bg: 'bg-teal-600', text: 'text-white', short: 'CR' },
  'reliance digital': { bg: 'bg-red-600', text: 'text-white', short: 'RD' },
  'vijay sales': { bg: 'bg-orange-600', text: 'text-white', short: 'VS' },
  meesho: { bg: 'bg-fuchsia-700', text: 'text-white', short: 'MS' },
  'tata cliq': { bg: 'bg-slate-900', text: 'text-white', short: 'TC' },
  nykaa: { bg: 'bg-rose-500', text: 'text-white', short: 'NY' },
  ajio: { bg: 'bg-slate-800', text: 'text-white', short: 'AJ' },
  swiggy: { bg: 'bg-orange-500', text: 'text-white', short: 'SW' },
  zomato: { bg: 'bg-red-500', text: 'text-white', short: 'ZM' },
  blinkit: { bg: 'bg-yellow-400', text: 'text-slate-950', short: 'BL' },
  zepto: { bg: 'bg-purple-700', text: 'text-white', short: 'ZP' },
  indigo: { bg: 'bg-indigo-700', text: 'text-white', short: '6E' },
  'air india': { bg: 'bg-red-700', text: 'text-white', short: 'AI' },
};

interface StoreBadgeProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const StoreBadge: React.FC<StoreBadgeProps> = ({ name, size = 'md', className = '' }) => {
  const key = name.trim().toLowerCase();
  const style = BRAND_COLORS[key] || {
    bg: 'bg-indigo-600',
    text: 'text-white',
    short: name.trim().slice(0, 2).toUpperCase() || 'ST',
  };

  const dims =
    size === 'sm'
      ? 'w-7 h-7 text-[10px] rounded-lg'
      : size === 'lg'
      ? 'w-11 h-11 text-sm rounded-2xl'
      : 'w-9 h-9 text-xs rounded-xl';

  return (
    <div
      className={`${dims} ${style.bg} ${style.text} font-black tracking-tight flex items-center justify-center shadow-xs shrink-0 select-none ${className}`}
      aria-label={name}
    >
      {style.short}
    </div>
  );
};
