import React, { useState } from 'react';
import { Goal } from '../types';
import {
  calculatePercentage,
  getProgressColorInfo,
  formatNumber,
  getDaysRemaining,
  formatShortDate
} from '../utils/formatters';
import {
  Plus,
  BarChart2,
  Calendar,
  MoreVertical,
  CheckCircle,
  Archive,
  Edit2,
  Trash2,
  RotateCcw,
  Sparkles
} from 'lucide-react';

interface GoalCardProps {
  goal: Goal;
  onLogProgress: (goal: Goal) => void;
  onViewDetails: (goal: Goal) => void;
  onEdit: (goal: Goal) => void;
  onDelete: (id: string) => void;
  onSetStatus: (id: string, status: Goal['status']) => void;
}

export const GoalCard: React.FC<GoalCardProps> = ({
  goal,
  onLogProgress,
  onViewDetails,
  onEdit,
  onDelete,
  onSetStatus
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const percentage = calculatePercentage(goal.currentValue, goal.targetValue);
  const colorInfo = getProgressColorInfo(percentage);
  const deadlineInfo = getDaysRemaining(goal.deadline);

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden">
      
      {/* Top Card Accent Bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1.5 transition-all"
        style={{ backgroundColor: goal.color || '#6366f1' }}
      />

      {/* Main Content Area */}
      <div>
        
        {/* Card Header: Category Tag, Status & Action Menu */}
        <div className="flex items-center justify-between mb-3 pt-1">
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              {goal.category}
            </span>
            {goal.status === 'completed' && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                <CheckCircle className="w-3 h-3 mr-1" />
                Done
              </span>
            )}
            {goal.status === 'archived' && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-200 dark:bg-slate-800 text-slate-500">
                Archived
              </span>
            )}
          </div>

          {/* Context Dropdown Menu */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {showMenu && (
              <>
                {/* Backdrop dismiss */}
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowMenu(false)}
                />
                
                <div className="absolute right-0 top-8 z-20 w-44 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-1 text-xs text-slate-700 dark:text-slate-200">
                  
                  {goal.status !== 'completed' && (
                    <button
                      onClick={() => {
                        onSetStatus(goal.id, 'completed');
                        setShowMenu(false);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-700/60 flex items-center space-x-2 text-emerald-600 dark:text-emerald-400"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Mark Completed</span>
                    </button>
                  )}

                  {goal.status === 'completed' && (
                    <button
                      onClick={() => {
                        onSetStatus(goal.id, 'active');
                        setShowMenu(false);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-700/60 flex items-center space-x-2 text-indigo-600 dark:text-indigo-400"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reopen Goal</span>
                    </button>
                  )}

                  {goal.status !== 'archived' ? (
                    <button
                      onClick={() => {
                        onSetStatus(goal.id, 'archived');
                        setShowMenu(false);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-700/60 flex items-center space-x-2"
                    >
                      <Archive className="w-3.5 h-3.5" />
                      <span>Archive Goal</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        onSetStatus(goal.id, 'active');
                        setShowMenu(false);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-700/60 flex items-center space-x-2"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Unarchive Goal</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      onEdit(goal);
                      setShowMenu(false);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-700/60 flex items-center space-x-2"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit Goal</span>
                  </button>

                  <div className="my-1 border-t border-slate-100 dark:border-slate-700" />

                  <button
                    onClick={() => {
                      onDelete(goal.id);
                      setShowMenu(false);
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center space-x-2"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete Goal</span>
                  </button>

                </div>
              </>
            )}
          </div>
        </div>

        {/* Title and Description */}
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug line-clamp-1 mb-1">
          {goal.title}
        </h3>
        {goal.description && (
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
            {goal.description}
          </p>
        )}

        {/* Values and Percentage Header */}
        <div className="flex items-baseline justify-between mt-3 mb-1.5">
          <div className="flex items-baseline space-x-1">
            <span className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {formatNumber(goal.currentValue)}
            </span>
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              / {formatNumber(goal.targetValue)} {goal.unit}
            </span>
          </div>

          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border ${colorInfo.badgeBg}`}
          >
            {percentage}%
          </span>
        </div>

        {/* Progress Bar Container */}
        <div className="relative w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-3">
          <div
            className={`h-full rounded-full transition-all duration-500 ${colorInfo.barBg}`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>

        {/* Deadline Indicator */}
        {goal.deadline && (
          <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-4">
            <Calendar className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
            <span>Target: {formatShortDate(goal.deadline)}</span>
            {deadlineInfo && (
              <span
                className={`ml-2 px-1.5 py-0.2 rounded font-medium ${
                  deadlineInfo.isOverdue
                    ? 'bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400'
                    : 'text-slate-500'
                }`}
              >
                ({deadlineInfo.text})
              </span>
            )}
          </div>
        )}

      </div>

      {/* Card Action Footer */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center space-x-2 mt-2">
        
        {/* Log Progress Button */}
        <button
          onClick={() => onLogProgress(goal)}
          className="flex-1 inline-flex items-center justify-center space-x-1 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 transition-all shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Log Progress</span>
        </button>

        {/* History / Chart Button */}
        <button
          onClick={() => onViewDetails(goal)}
          title="View History & Analytics"
          className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center space-x-1"
        >
          <BarChart2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">History</span>
        </button>

      </div>

    </div>
  );
};
