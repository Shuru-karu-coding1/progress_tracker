import React from 'react';
import { Flame, Trash2, Pencil, Archive, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { Task } from '../../types';
import { Checkbox } from '../ui/Checkbox';
import { getCategoryDotMeta } from '../controls/CategoryFilter';

interface GoalCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  onArchive: (id: string) => void;
  onUnarchive: (id: string) => void;
}

const difficultyLabel: Record<Task['difficulty'], string> = {
  easy:   'Easy',
  medium: 'Medium',
  hard:   'Hard',
};

export const GoalCard: React.FC<GoalCardProps> = ({
  task,
  onToggle,
  onDelete,
  onEdit,
  onArchive,
  onUnarchive,
}) => {
  const { dotColor, label } = getCategoryDotMeta(task.category);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      id={`task-item-${task.id}`}
      aria-label={`Habit: ${task.text}. ${task.completed ? 'Completed' : 'Pending'}.`}
      className={[
        'group flex items-center gap-3 sm:gap-4 p-4 rounded-2xl border transition-all duration-200 min-h-[64px]',
        task.completed
          ? 'bg-emerald-50/60 dark:bg-emerald-950/15 border-emerald-200/80 dark:border-emerald-900/40 text-slate-600 dark:text-slate-400 shadow-2xs'
          : 'surface-level-1',
      ].join(' ')}
    >
      {/* Checkbox trigger with satisfaction feedback */}
      <div className="shrink-0">
        <Checkbox
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          id={`checkbox-${task.id}`}
          aria-label={`Mark "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <p
          className={[
            'text-base font-semibold leading-relaxed truncate transition-all duration-200',
            task.completed
              ? 'line-through text-slate-600 dark:text-slate-400 font-medium'
              : 'text-slate-900 dark:text-slate-100',
          ].join(' ')}
        >
          {task.text}
        </p>

        {/* Metadata Row: Category dot + Difficulty + Streak */}
        <div className="flex items-center gap-2.5 sm:gap-3 mt-1 flex-wrap text-xs text-slate-500 dark:text-slate-400 font-medium">
          {/* Category Dot + Text */}
          <span className="flex items-center gap-1.5 font-medium">
            <span className={`w-2 h-2 rounded-full ${dotColor}`} aria-hidden />
            <span>{label}</span>
          </span>

          <span className="text-slate-400 dark:text-slate-600" aria-hidden>•</span>

          {/* Difficulty */}
          <span className="text-slate-500 dark:text-slate-400 font-medium">
            {difficultyLabel[task.difficulty]}
          </span>

          {/* Streak Badge */}
          {task.streak > 0 && (
            <>
              <span className="text-slate-400 dark:text-slate-600" aria-hidden>•</span>
              <motion.span
                key={task.streak}
                initial={{ scale: 0.9, opacity: 0.8 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, type: 'spring', stiffness: 350 }}
                className="inline-flex items-center gap-1 font-bold text-amber-800 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md shadow-2xs"
              >
                <Flame size={12} className="text-amber-600 dark:text-amber-400 fill-amber-500/30 dark:fill-amber-400" />
                <span>{task.streak}d streak</span>
              </motion.span>
            </>
          )}
        </div>
      </div>

      {/* Action Buttons Group */}
      <div className="flex items-center gap-1 shrink-0 opacity-90 sm:opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-150">
        {/* Edit Action */}
        {!task.archived && (
          <button
            type="button"
            onClick={() => onEdit(task)}
            aria-label={`Edit habit: ${task.text}`}
            title="Edit habit"
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer font-medium"
          >
            <Pencil size={15} />
          </button>
        )}

        {/* Archive / Restore Action */}
        {task.archived ? (
          <button
            type="button"
            onClick={() => onUnarchive(task.id)}
            aria-label={`Restore habit: ${task.text}`}
            title="Restore from archive"
            className="p-2 rounded-xl text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors cursor-pointer font-medium"
          >
            <RotateCcw size={15} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onArchive(task.id)}
            aria-label={`Archive habit: ${task.text}`}
            title="Archive habit"
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer font-medium"
          >
            <Archive size={15} />
          </button>
        )}

        {/* Delete Action */}
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete habit: ${task.text}`}
          title="Delete habit"
          id={`delete-btn-${task.id}`}
          className="p-2 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors cursor-pointer font-medium"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </motion.article>
  );
};
