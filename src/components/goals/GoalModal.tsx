import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Pencil } from 'lucide-react';
import { Task, TaskCategory, TaskDifficulty } from '../../types';
import { AddTaskPayload, UpdateTaskPayload } from '../../hooks/useTasks';
import { Button } from '../ui/Button';

interface GoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  taskToEdit?: Task | null;
  onAdd?: (payload: AddTaskPayload) => void;
  onUpdate?: (id: string, payload: UpdateTaskPayload) => void;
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

export const GoalModal: React.FC<GoalModalProps> = ({
  isOpen,
  onClose,
  taskToEdit,
  onAdd,
  onUpdate,
}) => {
  const isEditing = !!taskToEdit;
  const [text, setText] = useState('');
  const [category, setCategory] = useState<TaskCategory>('mind');
  const [difficulty, setDifficulty] = useState<TaskDifficulty>('medium');

  useEffect(() => {
    if (taskToEdit) {
      setText(taskToEdit.text);
      setCategory(taskToEdit.category);
      setDifficulty(taskToEdit.difficulty);
    } else {
      setText('');
      setCategory('mind');
      setDifficulty('medium');
    }
  }, [taskToEdit, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    if (isEditing && taskToEdit && onUpdate) {
      onUpdate(taskToEdit.id, { text: trimmed, category, difficulty });
    } else if (onAdd) {
      onAdd({ text: trimmed, category, difficulty });
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          {/* Glass Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden
            className="fixed inset-0 bg-slate-900/40 dark:bg-slate-950/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="goal-modal-title"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className="relative w-full max-w-lg surface-level-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl z-10 space-y-5"
          >
            {/* Mobile Drag Handle */}
            <div className="w-12 h-1.5 bg-slate-300 dark:bg-slate-700/60 rounded-full mx-auto sm:hidden mb-2" aria-hidden />

            {/* Header */}
            <div className="flex items-center justify-between">
              <h3 id="goal-modal-title" className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                {isEditing ? (
                  <>
                    <Pencil size={18} className="text-emerald-600 dark:text-emerald-400" />
                    Edit Habit
                  </>
                ) : (
                  <>
                    <Plus size={18} className="text-emerald-600 dark:text-emerald-400" />
                    Add Focus Goal
                  </>
                )}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Habit Text Input */}
              <div>
                <label htmlFor="modal-habit-input" className="block text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-1.5">
                  Habit Title
                </label>
                <input
                  id="modal-habit-input"
                  type="text"
                  value={text}
                  onChange={e => setText(e.target.value)}
                  placeholder="E.g., Meditate 15 min, run 5km, read 10 pages…"
                  maxLength={120}
                  autoFocus
                  className="w-full bg-white dark:bg-slate-950 text-sm border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 transition-colors font-medium"
                />
              </div>

              {/* Category Select */}
              <div>
                <span className="block text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-1.5">
                  Category
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => setCategory(cat.value)}
                      aria-pressed={category === cat.value}
                      className={[
                        'flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer justify-center',
                        category === cat.value
                          ? 'bg-slate-900 dark:bg-slate-800 text-white border-slate-900 dark:border-slate-700 shadow-2xs'
                          : 'bg-slate-100/70 dark:bg-slate-950/60 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-850 hover:text-slate-900 dark:hover:text-slate-200',
                      ].join(' ')}
                    >
                      <span className={`w-2 h-2 rounded-full ${cat.dotColor}`} aria-hidden />
                      <span>{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty Select */}
              <div>
                <span className="block text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-1.5">
                  Difficulty
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {DIFFICULTIES.map(diff => (
                    <button
                      key={diff.value}
                      type="button"
                      onClick={() => setDifficulty(diff.value)}
                      aria-pressed={difficulty === diff.value}
                      className={[
                        'px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer capitalize text-center',
                        difficulty === diff.value
                          ? 'bg-slate-900 dark:bg-slate-800 text-white border-slate-900 dark:border-slate-700 shadow-2xs'
                          : 'bg-slate-100/70 dark:bg-slate-950/60 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-850 hover:text-slate-900 dark:hover:text-slate-200',
                      ].join(' ')}
                    >
                      {diff.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800/80">
                <Button
                  type="button"
                  variant="ghost"
                  size="md"
                  onClick={onClose}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                >
                  {isEditing ? 'Save Changes' : 'Add Habit'}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
