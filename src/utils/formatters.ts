/**
 * Format progress percentage from 0 to 100%
 */
export function calculatePercentage(current: number, target: number): number {
  if (!target || target <= 0) return 0;
  const pct = (current / target) * 100;
  return Math.min(Math.max(Math.round(pct * 10) / 10, 0), 100);
}

/**
 * Returns Tailwind CSS color classes based on progress percentage
 * Specs:
 * - Red under 33%
 * - Yellow 33-66%
 * - Green above 66%
 */
export function getProgressColorInfo(percentage: number) {
  if (percentage < 33) {
    return {
      barBg: 'bg-rose-500',
      badgeBg: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800/40',
      text: 'text-rose-600 dark:text-rose-400',
      ring: 'focus:ring-rose-500',
      gradient: 'from-rose-500 to-rose-600',
      label: 'Needs Focus'
    };
  } else if (percentage <= 66) {
    return {
      barBg: 'bg-amber-500',
      badgeBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800/40',
      text: 'text-amber-600 dark:text-amber-400',
      ring: 'focus:ring-amber-500',
      gradient: 'from-amber-500 to-amber-600',
      label: 'On Track'
    };
  } else {
    return {
      barBg: 'bg-emerald-500',
      badgeBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/40',
      text: 'text-emerald-600 dark:text-emerald-400',
      ring: 'focus:ring-emerald-500',
      gradient: 'from-emerald-500 to-emerald-600',
      label: percentage >= 100 ? 'Completed!' : 'Great Progress'
    };
  }
}

/**
 * Format date string into human readable format (e.g. "Jul 25, 2026 at 4:30 PM")
 */
export function formatDate(isoString: string): string {
  try {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return isoString;
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    }).format(date);
  } catch {
    return isoString;
  }
}

/**
 * Format date into short date format (e.g. "Jul 25")
 */
export function formatShortDate(isoString: string): string {
  try {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return isoString;
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric'
    }).format(date);
  } catch {
    return isoString;
  }
}

/**
 * Calculate days remaining until deadline
 */
export function getDaysRemaining(deadlineStr?: string): { text: string; isOverdue: boolean } | null {
  if (!deadlineStr) return null;
  const deadline = new Date(deadlineStr);
  if (isNaN(deadline.getTime())) return null;

  const now = new Date();
  // Strip time for accurate day count
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const targetDate = new Date(deadline.getFullYear(), deadline.getMonth(), deadline.getDate());

  const diffTime = targetDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { text: `${Math.abs(diffDays)} days overdue`, isOverdue: true };
  } else if (diffDays === 0) {
    return { text: 'Due today', isOverdue: false };
  } else if (diffDays === 1) {
    return { text: 'Due tomorrow', isOverdue: false };
  } else {
    return { text: `${diffDays} days left`, isOverdue: false };
  }
}

/**
 * Format numerical numbers nicely with commas if needed
 */
export function formatNumber(val: number): string {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(val);
}
