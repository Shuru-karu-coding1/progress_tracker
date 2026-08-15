import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { TaskCategory, TaskDifficulty } from '../../types';
import { AddTaskPayload } from '../../hooks/useTasks';
import { Button } from '../ui/Button';

interface GoalFormProps {
  onAdd: (payload: AddTaskPayload) => void;
}

const CATEGORIES: Array<{ value: TaskCategory; label: string; dotColor: string }> = [
  { value: 'mind',    label: 'Mind',    dotColor: 'bg-violet-500' },
  { value: 'body',    label: 'Body',    dotColor: 'bg-pink-500' },
  { value: 'craft',   label: 'Craft',   dotColor: 'bg-cyan-500' },
  { value: 'routine', label: 'Routine', dotColor: 'bg-emerald-500' },
];

const DIFFICULTIES: Array<{ value: TaskDifficulty; label: string }> = [
  { value: 'easy',   label: 'Easy'   },
  { value: 'medium', label: 'Medium' },
  { value: 'hard',   label: 'Hard'   },
];

export const GoalForm: React.FC<GoalFormProps> = ({ onAdd }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState('');
  const [category, setCategory] = useState<TaskCategory>('mind');
  const [difficulty, setDifficulty] = useState<TaskDifficulty>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd({ text: trimmed, category, difficulty });
    setText('');
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full flex items-center justify-between p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 hover:border-emerald-500/50 bg-slate-100/60 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-900/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-all duration-200 cursor-pointer group shadow-2xs"
        id="open-add-habit-btn"
      >
        <span className="flex items-center gap-2.5 text-sm font-semibold">
          <span className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Plus size={14} />
          </span>
          Add a new habit or focus goal…
        </span>
        <span className="text-xs font-semibold bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700">
          + Add Task
        </span>
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Add new habit"
      className="p-5 rounded-2xl surface-level-2 space-y-4 border-emerald-500/30"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-200">New Focus Goal</h3>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 font-semibold"
        >
          Cancel
        </button>
      </div>

      {/* Input */}
      <div>
        <label htmlFor="new-habit-input" className="sr-only">
          Habit title
        </label>
        <input
          id="new-habit-input"
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="E.g., Read 10 pages of book, run 5km, practice design…"
          maxLength={120}
          autoFocus
          className="w-full bg-white dark:bg-slate-950 text-sm border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 transition-colors font-medium"
        />
      </div>

      {/* Selectors */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1 text-xs">
        {/* Category */}
        <div className="flex items-center gap-2">
          <span className="text-slate-600 dark:text-slate-400 font-semibold">Category:</span>
          <div className="flex items-center gap-1 bg-slate-100/80 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
            {CATEGORIES.map(cat => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setCategory(cat.value)}
                aria-pressed={category === cat.value}
                className={[
                  'flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-all cursor-pointer font-semibold',
                  category === cat.value
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-2xs border border-slate-200 dark:border-slate-700'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200',
                ].join(' ')}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${cat.dotColor}`} />
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty */}
        <div className="flex items-center gap-2">
          <span className="text-slate-600 dark:text-slate-400 font-semibold">Difficulty:</span>
          <div className="flex items-center gap-1 bg-slate-100/80 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
            {DIFFICULTIES.map(diff => (
              <button
                key={diff.value}
                type="button"
                onClick={() => setDifficulty(diff.value)}
                aria-pressed={difficulty === diff.value}
                className={[
                  'px-2.5 py-1 rounded-lg transition-all cursor-pointer font-semibold capitalize',
                  difficulty === diff.value
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-2xs border border-slate-200 dark:border-slate-700'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200',
                ].join(' ')}
              >
                {diff.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800/80">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(false)}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          size="sm"
          id="add-habit-btn"
        >
          Save Habit
        </Button>
      </div>
    </form>
  );
};
