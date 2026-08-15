import React from 'react';
import { Sparkles, FilterX, SearchX, CheckCircle2, ArchiveX } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { Task, StatusFilter } from '../../types';
import { GoalCard } from './GoalCard';

interface GoalListProps {
  tasks: Task[];
  totalTasksCount: number;
  activeStatus: StatusFilter;
  hasSearchQuery: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  onArchive: (id: string) => void;
  onUnarchive: (id: string) => void;
}

type EmptyStateKind = 'no-tasks' | 'search-empty' | 'filter-empty' | 'all-completed' | 'archived-empty';

interface EmptyStateProps {
  kind: EmptyStateKind;
}

const EmptyState: React.FC<EmptyStateProps> = ({ kind }) => {
  if (kind === 'no-tasks') {
    return (
      <div className="text-center py-16 px-4 surface-level-2 border-dashed border-slate-800 rounded-3xl space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-2">
          <Sparkles size={22} />
        </div>
        <h3 className="text-base font-display font-semibold text-slate-200">
          Your day is wide open.
        </h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Add your first focus goal or habit above to start building momentum.
        </p>
      </div>
    );
  }

  if (kind === 'search-empty') {
    return (
      <div className="text-center py-16 px-4 surface-level-2 border-dashed border-slate-800 rounded-3xl space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-slate-700/80 text-slate-400 flex items-center justify-center mx-auto mb-2">
          <SearchX size={22} />
        </div>
        <h3 className="text-base font-display font-semibold text-slate-200">
          No habits match your search.
        </h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Check spelling or try searching for a different keyword.
        </p>
      </div>
    );
  }

  if (kind === 'all-completed') {
    return (
      <div className="text-center py-16 px-4 surface-level-2 border-dashed border-emerald-900/40 bg-emerald-950/10 rounded-3xl space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-2">
          <CheckCircle2 size={22} />
        </div>
        <h3 className="text-base font-display font-semibold text-slate-200">
          All habits completed!
        </h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Incredible focus today. Take time to relax and celebrate your progress.
        </p>
      </div>
    );
  }

  if (kind === 'archived-empty') {
    return (
      <div className="text-center py-16 px-4 surface-level-2 border-dashed border-slate-800 rounded-3xl space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-slate-700/80 text-slate-400 flex items-center justify-center mx-auto mb-2">
          <ArchiveX size={22} />
        </div>
        <h3 className="text-base font-display font-semibold text-slate-200">
          No archived habits yet.
        </h3>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Habits you archive will appear here so you can restore them anytime.
        </p>
      </div>
    );
  }

  return (
    <div className="text-center py-16 px-4 surface-level-2 border-dashed border-slate-800 rounded-3xl space-y-3">
      <div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-slate-700/80 text-slate-400 flex items-center justify-center mx-auto mb-2">
        <FilterX size={22} />
      </div>
      <h3 className="text-base font-display font-semibold text-slate-200">
        No habits match these filters.
      </h3>
      <p className="text-xs text-slate-400 max-w-sm mx-auto">
        Try clearing category or status filters to view all your goals.
      </p>
    </div>
  );
};

export const GoalList: React.FC<GoalListProps> = ({
  tasks,
  totalTasksCount,
  activeStatus,
  hasSearchQuery,
  onToggle,
  onDelete,
  onEdit,
  onArchive,
  onUnarchive,
}) => {
  let emptyKind: EmptyStateKind = 'filter-empty';

  if (totalTasksCount === 0) {
    emptyKind = 'no-tasks';
  } else if (activeStatus === 'archived' && tasks.length === 0) {
    emptyKind = 'archived-empty';
  } else if (hasSearchQuery && tasks.length === 0) {
    emptyKind = 'search-empty';
  } else if (activeStatus === 'pending' && tasks.length === 0) {
    emptyKind = 'all-completed';
  }

  return (
    <section
      aria-label="Habits list"
      aria-live="polite"
      aria-relevant="additions removals"
      className="space-y-3"
    >
      <AnimatePresence initial={false} mode="sync">
        {tasks.length === 0 ? (
          <EmptyState key="empty" kind={emptyKind} />
        ) : (
          tasks.map(task => (
            <GoalCard
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
              onArchive={onArchive}
              onUnarchive={onUnarchive}
            />
          ))
        )}
      </AnimatePresence>
    </section>
  );
};
