import { useState, useEffect, useCallback } from 'react';
import { Task, TaskCategory, TaskDifficulty, TaskStats } from '../types';
import { loadPersistedTasks, persistTasks } from '../utils/storageUtils';
import { computeNewStreak, computeMaxStreak, getTodayString } from '../utils/taskUtils';

// ─── Default demo tasks (shown only to first-time users) ─────────────────────

const DEMO_TASKS: Task[] = [
  {
    id: '1',
    text: 'Meditate for 15 minutes',
    category: 'mind',
    completed: true,
    streak: 8,
    difficulty: 'easy',
    completedDate: getTodayString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    text: 'Run 5 kilometers',
    category: 'body',
    completed: false,
    streak: 3,
    difficulty: 'hard',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    text: 'Design the logo presentation screen',
    category: 'craft',
    completed: true,
    streak: 12,
    difficulty: 'medium',
    completedDate: getTodayString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    text: 'Refactor state logic and typescript interfaces',
    category: 'craft',
    completed: false,
    streak: 0,
    difficulty: 'medium',
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    text: 'Read 10 pages of my book',
    category: 'mind',
    completed: true,
    streak: 15,
    difficulty: 'easy',
    completedDate: getTodayString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    text: "Plan tomorrow's focus goals",
    category: 'routine',
    completed: false,
    streak: 21,
    difficulty: 'easy',
    createdAt: new Date().toISOString(),
  },
];

// ─── Hook ─────────────────────────────────────────────────────────────────────

export interface AddTaskPayload {
  text: string;
  category: TaskCategory;
  difficulty: TaskDifficulty;
}

export interface UpdateTaskPayload {
  text?: string;
  category?: TaskCategory;
  difficulty?: TaskDifficulty;
}

export function useTasks() {
  const [tasks, setTasksInternal] = useState<Task[]>(() => {
    const persisted = loadPersistedTasks();
    if (persisted !== null) {
      return persisted;
    }
    return DEMO_TASKS;
  });

  useEffect(() => {
    persistTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    const persisted = loadPersistedTasks();
    if (persisted === null) {
      persistTasks(DEMO_TASKS);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setTasks = useCallback((updater: Task[] | ((prev: Task[]) => Task[])) => {
    setTasksInternal(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      return next;
    });
  }, []);

  // ── CRUD Operations ───────────────────────────────────────────────────────

  const addTask = useCallback((payload: AddTaskPayload): void => {
    const task: Task = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text: payload.text.trim(),
      category: payload.category,
      difficulty: payload.difficulty,
      completed: false,
      streak: 0,
      createdAt: new Date().toISOString(),
      archived: false,
    };
    setTasks(prev => [task, ...prev]);
  }, [setTasks]);

  const deleteTask = useCallback((id: string): void => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, [setTasks]);

  const updateTask = useCallback((id: string, changes: UpdateTaskPayload): void => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, ...changes } : t))
    );
  }, [setTasks]);

  const archiveTask = useCallback((id: string): void => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, archived: true } : t))
    );
  }, [setTasks]);

  const unarchiveTask = useCallback((id: string): void => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, archived: false } : t))
    );
  }, [setTasks]);

  const toggleTask = useCallback((id: string): void => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id !== id) return t;
        const nextCompleted = !t.completed;
        const { streak, completedDate } = computeNewStreak(t, nextCompleted);
        return { ...t, completed: nextCompleted, streak, completedDate };
      })
    );
  }, [setTasks]);

  const resetToDemo = useCallback((): void => {
    setTasks(DEMO_TASKS);
  }, [setTasks]);

  // ── Derived stats (computed on non-archived tasks by default) ─────────────

  const stats: TaskStats = (() => {
    const activeTasks = tasks.filter(t => !t.archived);
    const archivedTasks = tasks.filter(t => t.archived);
    const total = activeTasks.length;
    const completed = activeTasks.filter(t => t.completed).length;
    const pending = total - completed;
    const archived = archivedTasks.length;
    const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    const maxStreak = computeMaxStreak(activeTasks);
    return { total, completed, pending, archived, completionPercentage, maxStreak };
  })();

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    archiveTask,
    unarchiveTask,
    toggleTask,
    resetToDemo,
    stats,
  } as const;
}
