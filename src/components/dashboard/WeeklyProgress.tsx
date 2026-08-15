import React from 'react';
import { TrendingUp, Sparkles } from 'lucide-react';
import { WeeklyDayLog } from '../../types';

interface WeeklyProgressProps {
  currentPercentage: number;
}

export const WeeklyProgress: React.FC<WeeklyProgressProps> = ({ currentPercentage }) => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const todayIndex = (new Date().getDay() + 6) % 7;

  const simulatedPercentages = [65, 80, 75, 85, 90, 70, currentPercentage];

  const weeklyLogs: WeeklyDayLog[] = days.map((dayLabel, idx) => {
    const isToday = idx === todayIndex;
    const percentage = isToday ? currentPercentage : simulatedPercentages[idx];
    return {
      dayLabel,
      fullDate: dayLabel,
      percentage,
      completed: Math.round((percentage / 100) * 5),
      total: 5,
      isToday,
    };
  });

  const avgPercentage = Math.round(
    weeklyLogs.reduce((sum, d) => sum + d.percentage, 0) / 7
  );

  let momentumStatus = "Building momentum";
  let momentumDesc = "Consistency grows day by day. Keep going!";

  if (avgPercentage >= 80) {
    momentumStatus = "Outstanding momentum";
    momentumDesc = "You are in flow state! Great consistency.";
  } else if (avgPercentage >= 60) {
    momentumStatus = "Steady progress";
    momentumDesc = "Solid streak active. You can continue anytime.";
  }

  return (
    <div
      aria-label="Weekly progress overview"
      className="surface-level-2 p-5 rounded-3xl space-y-4"
    >
      {/* Header & Momentum Indicator */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
            <TrendingUp size={16} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-200">Weekly Progress</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold">7-day habit completion trend</p>
          </div>
        </div>

        {/* Momentum Badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-slate-900/90 border border-emerald-200 dark:border-slate-800 text-xs font-semibold text-emerald-700 dark:text-emerald-400 self-start sm:self-auto">
          <Sparkles size={12} className="text-emerald-600 dark:text-emerald-400" />
          <span>{momentumStatus}</span>
        </div>
      </div>

      {/* 7-Day Visual Bars */}
      <div className="grid grid-cols-7 gap-2 pt-2 items-end h-28">
        {weeklyLogs.map(log => (
          <div key={log.dayLabel} className="flex flex-col items-center gap-1.5 h-full justify-end group">
            {/* Percentage tooltip */}
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
              {log.percentage}%
            </span>

            {/* Vertical Bar Track */}
            <div className="w-full max-w-[28px] bg-slate-100 dark:bg-slate-900/90 rounded-xl h-20 p-1 flex items-end border border-slate-200 dark:border-slate-800">
              <div
                className={`w-full rounded-lg transition-all duration-500 ${
                  log.isToday
                    ? 'bg-gradient-to-t from-emerald-600 to-emerald-400 shadow-sm shadow-emerald-500/30'
                    : log.percentage > 0
                    ? 'bg-emerald-500/30 dark:bg-emerald-500/30 group-hover:bg-emerald-500/50'
                    : 'bg-slate-200 dark:bg-slate-800'
                }`}
                style={{ height: `${Math.max(8, log.percentage)}%` }}
              />
            </div>

            {/* Day Label */}
            <span
              className={`text-xs font-semibold ${
                log.isToday ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-600 dark:text-slate-500'
              }`}
            >
              {log.dayLabel}
            </span>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-400 italic pt-1 border-t border-slate-200 dark:border-slate-800/60 font-medium">
        "{momentumDesc}"
      </p>
    </div>
  );
};
