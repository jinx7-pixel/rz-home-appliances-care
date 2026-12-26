import { useState } from 'react';

// The page is dark unless the visitor picks light. The choice stays in this browser only.
export type Theme = 'dark' | 'light';

const storageKey = 'rz-theme';
const root = document.documentElement;

function readTheme(): Theme {
  try {
    return window.localStorage.getItem(storageKey) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function applyTheme(theme: Theme) {
  root.dataset.rzTheme = theme;
}

// Runs when the script loads, before anything is drawn, so a saved light page never flashes dark.
applyTheme(readTheme());

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (root.dataset.rzTheme === 'light' ? 'light' : 'dark'));

  const toggleTheme = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    try {
      window.localStorage.setItem(storageKey, next);
    } catch {
      // Private browsing can refuse storage; the page still changes.
    }
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm || typeof document.startViewTransition !== 'function') {
      applyTheme(next);
      return;
    }
    // A second click during the fade skips the first one; that is not an error.
    document.startViewTransition(() => applyTheme(next)).ready.catch(() => undefined);
  };

  return { theme, toggleTheme };
}
