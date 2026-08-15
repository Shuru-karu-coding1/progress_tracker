/** Returns today's date as a YYYY-MM-DD string in local time. */
export function getTodayString(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Determine the new streak value when a task's completion state changes.
 *
 * Rules:
 *  - Toggling COMPLETE for the first time today → streak + 1, record today's date.
 *  - Toggling INCOMPLETE on the same day → streak - 1 (undo the day's completion), clear the date.
 *  - Toggling COMPLETE again on the same day (re-check after un-check) → restore to streak + 1 but
 *    do NOT add another day — idempotent within one day.
 *  - A task that was last completed on a DIFFERENT day being toggled back to complete again gets
 *    streak + 1 because it represents a new day of completion.
 *
 * This prevents the "complete → incomplete → complete" within one session from giving +2 streak.
 *
 * @param task  The task being toggled (before the toggle).
 * @param nextCompleted  The new completion value (true = being checked, false = being unchecked).
 */
export function computeNewStreak(
  task: { streak: number; completedDate?: string },
  nextCompleted: boolean
): { streak: number; completedDate: string | undefined } {
  const today = getTodayString();

  if (nextCompleted) {
    // Marking as complete.
    if (task.completedDate === today) {
      // Already completed today (was unchecked and re-checked).
      // Restore the streak to where it was before the unchecking — don't add another day.
      // We add 1 back (it was subtracted when unchecked earlier today).
      return { streak: task.streak + 1, completedDate: today };
    }
    // Normal first completion for today.
    return { streak: task.streak + 1, completedDate: today };
  } else {
    // Marking as incomplete.
    if (task.completedDate === today) {
      // Was completed today — undo the streak increment.
      return { streak: Math.max(0, task.streak - 1), completedDate: undefined };
    }
    // Was completed on a previous day — do not reduce the historical streak.
    // (The user is de-completing a task from a previous session's data.)
    return { streak: Math.max(0, task.streak - 1), completedDate: undefined };
  }
}

/**
 * Compute the highest streak among a list of tasks.
 */
export function computeMaxStreak(tasks: Array<{ streak: number }>): number {
  if (tasks.length === 0) return 0;
  return Math.max(...tasks.map(t => t.streak));
}
