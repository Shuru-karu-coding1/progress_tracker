import { Task, STORAGE_KEY } from '../types';

/**
 * Safely read a JSON value from localStorage.
 * Returns `null` if the key is missing, empty, or contains malformed JSON.
 */
export function readStorage<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    // Malformed JSON — treat as if no data exists.
    return null;
  }
}

/**
 * Safely write a JSON value to localStorage.
 * Silently swallows storage errors (e.g. private-browsing quota exceeded).
 */
export function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable — no-op.
  }
}

/**
 * Remove a key from localStorage safely.
 */
export function removeStorage(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // No-op.
  }
}

/**
 * Validate and coerce a raw parsed value into a Task array.
 * Strips out any items that are obviously malformed so a corrupt
 * single entry doesn't wipe out the entire list.
 */
export function coerceTasks(raw: unknown): Task[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((item): item is Task => {
    return (
      item !== null &&
      typeof item === 'object' &&
      typeof (item as Task).id === 'string' &&
      typeof (item as Task).text === 'string' &&
      typeof (item as Task).completed === 'boolean'
    );
  });
}

/**
 * Load tasks from localStorage using the versioned storage key.
 * Returns `null` if no persisted data exists (first-time user).
 */
export function loadPersistedTasks(): Task[] | null {
  const raw = readStorage<unknown>(STORAGE_KEY);
  if (raw === null) return null;
  const tasks = coerceTasks(raw);
  return tasks;
}

/**
 * Persist the current task list to localStorage.
 */
export function persistTasks(tasks: Task[]): void {
  writeStorage(STORAGE_KEY, tasks);
}
