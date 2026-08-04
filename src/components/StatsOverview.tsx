import React from 'react';
import { GoalStats } from '../types';
import { Target, CheckCircle2, TrendingUp, Flame } from 'lucide-react';

interface StatsOverviewProps {
  stats: GoalStats;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
      
      {/* Active Goals Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm transition-all hover:shadow-md">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Active Goals
          </span>
          <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Target className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline space-x-2">
          <span className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {stats.activeGoals}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            of {stats.totalGoals} total
          </span>
        </div>
      </div>

      {/* Average Overall Progress Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm transition-all hover:shadow-md">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Avg Progress
          </span>
          <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline space-x-2">
          <span className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {stats.overallProgressPercent}%
          </span>
        </div>
        {/* Mini background progress track */}
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
          <div
            className="bg-emerald-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(stats.overallProgressPercent, 100)}%` }}
          />
        </div>
      </div>

      {/* Completed Goals Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm transition-all hover:shadow-md">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Completed
          </span>
          <div className="w-8 h-8 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline space-x-2">
          <span className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {stats.completedGoals}
          </span>
          <span className="text-xs text-purple-600 dark:text-purple-400 font-medium">
            Achieved
          </span>
        </div>
      </div>

      {/* Daily Logs Activity Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm transition-all hover:shadow-md">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Logged Today
          </span>
          <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Flame className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline space-x-2">
          <span className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {stats.totalLogsToday}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {stats.totalLogsToday === 1 ? 'entry' : 'updates'}
          </span>
        </div>
      </div>

    </div>
  );
};
