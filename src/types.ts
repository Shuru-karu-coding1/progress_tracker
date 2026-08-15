// ─── Core Task Model ─────────────────────────────────────────────────────────

export interface Task {
  id: string;
  text: string;
  category: TaskCategory;
  difficulty: TaskDifficulty;
  completed: boolean;
  streak: number;
  /** ISO date string (YYYY-MM-DD) of the last day this task was completed. */
  completedDate?: string;
  /** ISO timestamp of when the task was created. */
  createdAt?: string;
  /** Whether the task has been archived. */
  archived?: boolean;
}

// ─── Enumerations ─────────────────────────────────────────────────────────────

export type TaskCategory = 'mind' | 'body' | 'craft' | 'routine';

export type TaskDifficulty = 'easy' | 'medium' | 'hard';

export type CategoryFilterValue = 'all' | TaskCategory;

export type StatusFilter = 'all' | 'pending' | 'completed' | 'archived';

export type SortOption = 'default' | 'recent' | 'alphabetical' | 'difficulty' | 'streak';

export type ThemeMode = 'dark' | 'light';

// ─── Branding (used in the header logo / identity) ───────────────────────────

export interface BrandingColor {
  name: string;
  role: string;
  hex: string;
  className: string;
}

// ─── Derived / Computed State ─────────────────────────────────────────────────

export interface TaskStats {
  total: number;
  completed: number;
  pending: number;
  archived: number;
  completionPercentage: number;
  maxStreak: number;
}

export interface WeeklyDayLog {
  dayLabel: string;
  fullDate: string;
  percentage: number;
  completed: number;
  total: number;
  isToday: boolean;
}

// ─── Storage ─────────────────────────────────────────────────────────────────

export const STORAGE_KEY = 'progresspulse_tasks_v1';
export const THEME_KEY = 'progresspulse_theme_v1';
