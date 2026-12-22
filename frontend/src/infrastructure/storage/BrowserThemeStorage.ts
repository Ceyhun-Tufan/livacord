import type { ThemeMode } from '@domain/entities/Preferences';
import type { ThemeStoragePort } from '@domain/ports/ThemeStoragePort';

const THEME_STORAGE_KEY = 'livacord_workspace_theme';

export class BrowserThemeStorage implements ThemeStoragePort {
  getSavedTheme(): ThemeMode {
    if (typeof window === 'undefined') {
      return 'dark';
    }
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
    return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  saveTheme(theme: ThemeMode): void {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
  }
}
