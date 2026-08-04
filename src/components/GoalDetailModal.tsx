import React, { useState } from 'react';
import { Goal, ProgressLog } from '../types';
import { calculatePercentage, getProgressColorInfo, formatDate, formatNumber } from '../utils/formatters';
import { ProgressChart } from './ProgressChart';
import {
  X,
  Plus,
  History,
  TrendingUp,
  Trash2,
  Calendar,
  CheckCircle,
  FileText,
  Clock
} from 'lucide-react';

interface GoalDetailModalProps {
  goal: Goal | null;
  logs: ProgressLog[];
  onClose: () => void;
  onOpenLogModal: (goal: Goal) => void;
  onDeleteLog: (logId: string) => void;
}

export const GoalDetailModal: React.FC<GoalDetailModalProps> = ({
  goal,
  logs,
  onClose,
  onOpenLogModal,
  onDeleteLog
}) => {
  if (!goal) return null;

  const [activeTab, setActiveTab] = useState<'analytics' | 'history'>('analytics');

  const goalLogs = logs
    .filter(l => l.goalId === goal.id)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const percentage = calculatePercentage(goal.currentValue, goal.targetValue);
  const colorInfo = getProgressColorInfo(percentage);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-6 max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {goal.category}
              </span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${colorInfo.badgeBg}`}>
                {percentage}% ({colorInfo.label})
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {goal.title}
            </h2>
            {goal.description && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {goal.description}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Summary Cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 text-center">
            <span className="text-[10px] font-semibold uppercase text-slate-400">Current</span>
            <div className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {formatNumber(goal.currentValue)}
            </div>
            <span className="text-[10px] text-slate-500">{goal.unit}</span>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 text-center">
            <span className="text-[10px] font-semibold uppercase text-slate-400">Target</span>
            <div className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {formatNumber(goal.targetValue)}
            </div>
            <span className="text-[10px] text-slate-500">{goal.unit}</span>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 text-center">
            <span className="text-[10px] font-semibold uppercase text-slate-400">Logs Recorded</span>
            <div className="font-display text-lg font-bold text-indigo-600 dark:text-indigo-400">
              {goalLogs.length}
            </div>
            <span className="text-[10px] text-slate-500">entries</span>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
              activeTab === 'analytics'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Progress Chart</span>
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
              activeTab === 'history'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Logged History ({goalLogs.length})</span>
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-4">
          
          {activeTab === 'analytics' ? (
            <ProgressChart goal={goal} logs={logs} />
          ) : (
            <div className="space-y-2">
              {goalLogs.length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-xs">
                  No log entries recorded yet. Click "Log Progress" to make your first update!
                </div>
              ) : (
                goalLogs.map((log) => {
                  const isPositive = log.changeAmount >= 0;
                  return (
                    <div
                      key={log.id}
                      className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 hover:bg-slate-100/80 dark:hover:bg-slate-800 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold ${
                            isPositive
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                              : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          }`}
                        >
                          {isPositive ? `+${log.changeAmount}` : log.changeAmount}
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-slate-900 dark:text-white flex items-center space-x-2">
                            <span>
                              Result Total: {formatNumber(log.newValue)} {goal.unit}
                            </span>
                          </div>
                          {log.note && (
                            <p className="text-xs text-slate-500 dark:text-slate-400 italic mt-0.5">
                              "{log.note}"
                            </p>
                          )}
                          <div className="text-[10px] text-slate-400 flex items-center mt-1">
                            <Clock className="w-3 h-3 mr-1" />
                            {formatDate(log.timestamp)}
                          </div>
                        </div>
                      </div>

                      {/* Delete Log Button */}
                      <button
                        onClick={() => onDeleteLog(log.id)}
                        title="Delete log entry"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )}

        </div>

        {/* Modal Footer Actions */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <button
            onClick={() => {
              onClose();
              onOpenLogModal(goal);
            }}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/20 flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Log New Progress</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
