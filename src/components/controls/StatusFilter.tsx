import React from 'react';
import { StatusFilter } from '../../types';

interface StatusFilterProps {
  active: StatusFilter;
  onChange: (status: StatusFilter) => void;
}

const STATUS_OPTIONS: Array<{ value: StatusFilter; label: string }> = [
  { value: 'all',       label: 'All'       },
  { value: 'pending',   label: 'Pending'   },
  { value: 'completed', label: 'Completed' },
  { value: 'archived',  label: 'Archived'  },
];

export const StatusFilterControl: React.FC<StatusFilterProps> = ({ active, onChange }) => {
  return (
    <div
      role="group"
      aria-label="Filter by status"
      className="flex items-center gap-1 bg-slate-100/90 dark:bg-slate-900/90 p-1 rounded-xl border border-slate-200/80 dark:border-slate-800"
    >
      {STATUS_OPTIONS.map(opt => {
        const isActive = active === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={isActive}
            aria-label={`Show ${opt.label} habits`}
            className={[
              'text-xs px-3 py-1 rounded-lg transition-all duration-150 cursor-pointer font-semibold select-none',
              isActive
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs border border-slate-200 dark:border-slate-700/80'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-transparent',
            ].join(' ')}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};
