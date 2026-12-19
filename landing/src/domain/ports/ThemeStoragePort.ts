import type { ThemeMode } from '@domain/entities/LandingContent';

export interface ThemeStoragePort {
  getSavedTheme(): ThemeMode;
  saveTheme(theme: ThemeMode): void;
}
