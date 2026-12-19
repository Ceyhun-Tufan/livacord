import type { ThemeMode } from '@domain/entities/LandingContent';
import type { ThemeStoragePort } from '@domain/ports/ThemeStoragePort';

const STORAGE_KEY = 'livacord_landing_theme';

export class BrowserThemeStorage implements ThemeStoragePort {
  getSavedTheme(): ThemeMode {
    if (typeof window === 'undefined') {
      return 'dark';
    }
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
    return 'dark';
  }

  saveTheme(theme: ThemeMode): void {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, theme);
    }
  }
}
