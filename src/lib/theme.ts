/* Day and night view.
 *
 * The choice lives in the settings. On the website a copy is also kept under its own name, so the
 * guide and privacy pages (plain pages, outside the app) can follow it and change it too.
 */
import type { ThemeKind } from './types';

const KEY = 'calmtide-theme';
const web = import.meta.env.MODE === 'web';

/** What is actually on screen for a given setting. */
export function shownTheme(choice: ThemeKind): 'dark' | 'light' {
  if (choice === 'system') return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  return choice;
}

export function applyTheme(choice: ThemeKind): void {
  const theme = shownTheme(choice);
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'light' ? '#f4f1ea' : '#10151c');
  if (!web) return;
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Storage can be unavailable (private browsing); the view still changes for this visit.
  }
}

/** A choice made on a guide page since the app was last open, if any. */
export function themeChosenElsewhere(): ThemeKind | null {
  if (!web) return null;
  try {
    const value = localStorage.getItem(KEY);
    return value === 'dark' || value === 'light' || value === 'system' ? value : null;
  } catch {
    return null;
  }
}
