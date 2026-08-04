import React, { useState } from 'react';
import { Goal } from '../types';
import { calculatePercentage, getProgressColorInfo, formatNumber } from '../utils/formatters';
import { X, Plus, Minus, Check, Clock, FileText } from 'lucide-react';

interface LogProgressModalProps {
  goal: Goal | null;
  onClose: () => void;
  onSaveLog: (goalId: string, amount: number, note?: string, timestamp?: string) => void;
}

export const LogProgressModal: React.FC<LogProgressModalProps> = ({
  goal,
  onClose,
  onSaveLog
}) => {
  if (!goal) return null;

  const [mode, setMode] = useState<'add' | 'subtract'>('add');
  const [amount, setAmount] = useState<string>('1');
  const [note, setNote] = useState<string>('');
  const [customDate, setCustomDate] = useState<string>('');

  const numericAmount = Math.max(0, parseFloat(amount) || 0);
  const signedAmount = mode === 'add' ? numericAmount : -numericAmount;

  const newCurrentValue = Math.max(0, goal.currentValue + signedAmount);
  const oldPct = calculatePercentage(goal.currentValue, goal.targetValue);
  const newPct = calculatePercentage(newCurrentValue, goal.targetValue);
  const newColorInfo = getProgressColorInfo(newPct);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (numericAmount <= 0) return;

    let timestamp: string | undefined = undefined;
    if (customDate) {
      timestamp = new Date(customDate).toISOString();
    }

    onSaveLog(goal.id, signedAmount, note.trim() || undefined, timestamp);
    onClose();
  };

  const presetValues = [1, 5, 10, 25, 50];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 transform transition-all">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Log Progress Update
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Goal: <span className="text-slate-700 dark:text-slate-200 font-bold">{goal.title}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selector (Add vs Subtract) */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
          <button
            type="button"
            onClick={() => setMode('add')}
            className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center space-x-1 transition-all ${
              mode === 'add'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Add Progress</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('subtract')}
            className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center space-x-1 transition-all ${
              mode === 'subtract'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Minus className="w-4 h-4" />
            <span>Subtract / Correct</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Quick Presets */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
              Quick Increment Shortcuts
            </label>
            <div className="flex items-center space-x-2">
              {presetValues.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(val.toString())}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    amount === val.toString()
                      ? 'bg-indigo-50 dark:bg-indigo-950 border-indigo-500 text-indigo-600 dark:text-indigo-300'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                  }`}
                >
                  +{val}
                </button>
              ))}
            </div>
          </div>

          {/* Amount Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Amount ({goal.unit})
            </label>
            <div className="relative">
              <input
                type="number"
                step="any"
                min="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter value"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-lg font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                {goal.unit}
              </span>
            </div>
          </div>

          {/* Optional Note */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Optional Log Note
            </label>
            <div className="relative">
              <FileText className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., Read chapter 4, Morning run in park..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Custom Date / Time (Optional) */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Log Date (Optional, defaults to now)
            </label>
            <div className="relative">
              <Clock className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="datetime-local"
                value={customDate}
                onChange={(e) => setCustomDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Live Progress Preview */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-500 dark:text-slate-400">Progress Impact:</span>
              <div className="space-x-1.5">
                <span className="text-slate-500 line-through">{oldPct}%</span>
                <span className="text-slate-400">→</span>
                <span className={`font-bold ${newColorInfo.text}`}>{newPct}%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
              <span>New Total Value:</span>
              <span className="font-bold text-slate-900 dark:text-white">
                {formatNumber(newCurrentValue)} / {formatNumber(goal.targetValue)} {goal.unit}
              </span>
            </div>

            {/* Progress preview bar */}
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${newColorInfo.barBg}`}
                style={{ width: `${Math.min(newPct, 100)}%` }}
              />
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-2 flex items-center space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center space-x-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Confirm Log</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
