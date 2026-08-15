import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, Flame } from 'lucide-react';
import { TaskStats } from '../../types';

interface StatCardsProps {
  stats: TaskStats;
}

export const StatCards: React.FC<StatCardsProps> = ({ stats }) => {
  const { completed, total, pending, maxStreak } = stats;

  return (
    <div
      aria-label="Summary statistics"
      className="grid grid-cols-1 sm:grid-cols-3 gap-4"
    >
      {/* Stat 1: Completed Today */}
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="surface-level-2 p-5 flex items-center gap-4 cursor-default transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700/80 min-h-[88px]"
      >
        <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 shrink-0">
          <CheckCircle2 size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold block">
            Completed
          </span>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
              {completed}
            </span>
            <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold">of {total} habits</span>
          </div>
        </div>
      </motion.div>

      {/* Stat 2: Remaining */}
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="surface-level-2 p-5 flex items-center gap-4 cursor-default transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700/80 min-h-[88px]"
      >
        <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60 shrink-0">
          <Clock size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold block">
            Remaining
          </span>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
              {pending}
            </span>
            <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold">pending habits</span>
          </div>
        </div>
      </motion.div>

      {/* Stat 3: Peak Streak */}
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="surface-level-2 p-5 flex items-center gap-4 border-amber-200 dark:border-amber-500/20 cursor-default transition-all duration-200 hover:border-amber-300 dark:hover:border-amber-500/40 min-h-[88px]"
      >
        <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20 shrink-0">
          <Flame size={20} className="fill-amber-500/30 dark:fill-amber-400/30" />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold block">
            Peak Streak
          </span>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400">
              {maxStreak}
            </span>
            <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold">days active</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
