import { useState, useEffect, useCallback } from 'react';
import { ThemeMode, THEME_KEY } from '../types';
import { readStorage, writeStorage } from '../utils/storageUtils';

/**
 * Returns the system color-scheme preference.
 */
function getSystemTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Applies the theme to the <html> element synchronously by toggling the
 * 'dark' class. Tailwind's darkMode: 'class' strategy relies on this.
 * We also set a data-theme attribute for CSS custom-property targeting.
 */
function applyTheme(theme: ThemeMode): void {
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.setAttribute('data-theme', theme);
}

export interface UseThemeReturn {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
}

export function useTheme(): UseThemeReturn {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    // Priority: persisted choice → system preference.
    const persisted = readStorage<ThemeMode>(THEME_KEY);
    if (persisted === 'dark' || persisted === 'light') return persisted;
    return getSystemTheme();
  });

  // Apply theme to DOM whenever it changes.
  useEffect(() => {
    applyTheme(theme);
    writeStorage(THEME_KEY, theme);
  }, [theme]);

  // Also apply immediately on first mount to prevent flash.
  useEffect(() => {
    applyTheme(theme);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState(prev => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggleTheme, setTheme };
}
