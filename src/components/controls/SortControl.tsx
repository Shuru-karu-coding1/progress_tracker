import React from 'react';
import { ArrowUpDown } from 'lucide-react';
import { SortOption } from '../../types';

interface SortControlProps {
  value: SortOption;
  onChange: (sort: SortOption) => void;
}

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'default',      label: 'Default' },
  { value: 'recent',       label: 'Recently Added' },
  { value: 'alphabetical', label: 'Alphabetical (A–Z)' },
  { value: 'difficulty',   label: 'Highest Load/Difficulty' },
  { value: 'streak',       label: 'Highest Streak' },
];

export const SortControl: React.FC<SortControlProps> = ({ value, onChange }) => {
  return (
    <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900/90 p-1 rounded-xl border border-slate-200 dark:border-slate-800 shrink-0 shadow-2xs">
      <div className="pl-2 pr-1 text-slate-400 dark:text-slate-500 flex items-center" aria-hidden>
        <ArrowUpDown size={13} />
      </div>
      <label htmlFor="sort-dropdown" className="sr-only">
        Sort habits
      </label>
      <select
        id="sort-dropdown"
        value={value}
        onChange={e => onChange(e.target.value as SortOption)}
        aria-label="Sort habits by"
        className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-none focus:text-slate-900 dark:focus:text-white cursor-pointer pr-2 py-1"
      >
        {SORT_OPTIONS.map(opt => (
          <option key={opt.value} value={opt.value} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-200">
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};
