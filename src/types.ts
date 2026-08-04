export type GoalCategory = 'Health & Fitness' | 'Learning & Reading' | 'Career & Skills' | 'Finance' | 'Personal Development' | 'Other';

export type GoalStatus = 'active' | 'completed' | 'archived';

export interface ProgressLog {
  id: string;
  goalId: string;
  changeAmount: number; // positive for addition, negative for subtraction
  newValue: number;
  note?: string;
  timestamp: string; // ISO date string
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  targetValue: number;
  currentValue: number;
  unit: string; // e.g. "pages", "kg", "tasks", "hours", "$"
  category: GoalCategory;
  deadline?: string; // ISO date format YYYY-MM-DD
  status: GoalStatus;
  createdAt: string;
  updatedAt: string;
  color?: string; // hex color for custom card accent
}

export interface TimeBlock {
  id: string;
  goalId?: string;
  title: string;
  startTime: string; // e.g. "07:00" or "13:00"
  durationMinutes: number; // e.g. 30, 150
  completed: boolean;
  colorTheme: 'green' | 'red' | 'purple' | 'indigo' | 'amber';
}

export type CategoryFilter = 'All' | GoalCategory;
export type StatusFilter = 'all' | GoalStatus;
export type SortOption = 'recently_updated' | 'progress_desc' | 'progress_asc' | 'deadline' | 'title';

export interface GoalStats {
  totalGoals: number;
  activeGoals: number;
  completedGoals: number;
  archivedGoals: number;
  overallProgressPercent: number;
  totalLogsToday: number;
}

export interface UserProfile {
  name: string;
  phoneNumber: string; // with country code, e.g. "+91 98765 43210"
  loggedInAt: string;  // ISO date string
}
