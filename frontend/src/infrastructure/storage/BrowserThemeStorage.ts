import type { ThemeMode } from '@domain/entities/Preferences';
import type { ThemeStoragePort } from '@domain/ports/ThemeStoragePort';

const THEME_STORAGE_KEY = 'livacord_workspace_theme';

export class BrowserThemeStorage implements ThemeStoragePort {
  getSavedTheme(): ThemeMode {
    if (typeof window === 'undefined') {
      return 'dark';
    }
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === 'dark' || stored === 'light') {
        return stored;
      }
    } catch {
      // Fall back to media preference when storage access is restricted (e.g. SecurityError).
    }
    return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  saveTheme(theme: ThemeMode): void {
    if (typeof window === 'undefined') {
      return;
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors in restricted browsing contexts.
    }
  }
}
