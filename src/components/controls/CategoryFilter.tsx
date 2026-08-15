import React from 'react';
import type { TaskCategory, CategoryFilterValue } from '../../types';

interface CategoryFilterProps {
  active: CategoryFilterValue;
  onChange: (category: CategoryFilterValue) => void;
}

interface CategoryOption {
  value: CategoryFilterValue;
  label: string;
  dotColor?: string;
}

const CATEGORIES: CategoryOption[] = [
  { value: 'all',     label: 'All' },
  { value: 'mind',    label: 'Mind',    dotColor: 'bg-violet-500' },
  { value: 'body',    label: 'Body',    dotColor: 'bg-pink-500' },
  { value: 'craft',   label: 'Craft',   dotColor: 'bg-cyan-500' },
  { value: 'routine', label: 'Routine', dotColor: 'bg-emerald-500' },
];

export function getCategoryDotMeta(category: TaskCategory): {
  dotColor: string;
  label: string;
} {
  const map: Record<TaskCategory, { dotColor: string; label: string }> = {
    mind:    { dotColor: 'bg-violet-500', label: 'Mind' },
    body:    { dotColor: 'bg-pink-500',   label: 'Body' },
    craft:   { dotColor: 'bg-cyan-500',   label: 'Craft' },
    routine: { dotColor: 'bg-emerald-500', label: 'Routine' },
  };
  return map[category];
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ active, onChange }) => {
  return (
    <div
      role="group"
      aria-label="Filter habits by category"
      className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
    >
      {CATEGORIES.map(cat => {
        const isActive = active === cat.value;
        return (
          <button
            key={cat.value}
            type="button"
            onClick={() => onChange(cat.value)}
            aria-pressed={isActive}
            aria-label={`Filter: ${cat.label}`}
            className={[
              'flex items-center gap-2 text-xs px-3.5 py-1.5 rounded-full border shrink-0',
              'transition-all duration-150 cursor-pointer font-semibold select-none',
              isActive
                ? 'bg-slate-900 dark:bg-slate-800 text-white border-slate-900 dark:border-slate-700 shadow-xs'
                : 'bg-slate-100/80 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800/80 hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700',
            ].join(' ')}
          >
            {cat.dotColor && (
              <span
                className={`w-2 h-2 rounded-full ${cat.dotColor} ${isActive ? 'ring-2 ring-white/20' : 'opacity-80'}`}
                aria-hidden
              />
            )}
            <span>{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
};
