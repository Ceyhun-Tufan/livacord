import type { ThemeMode } from '@domain/entities/Preferences';

export interface ThemeStoragePort {
  getSavedTheme(): ThemeMode;
  saveTheme(theme: ThemeMode): void;
}
