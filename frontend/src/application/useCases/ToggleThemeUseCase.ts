import type { ThemeMode } from '@domain/entities/Preferences';
import type { ThemeStoragePort } from '@domain/ports/ThemeStoragePort';

export class ToggleThemeUseCase {
  constructor(private readonly themeStorage: ThemeStoragePort) {}

  getInitialTheme(override?: ThemeMode): ThemeMode {
    return override ?? this.themeStorage.getSavedTheme();
  }

  setTheme(next: ThemeMode): ThemeMode {
    this.themeStorage.saveTheme(next);
    return next;
  }

  toggle(current: ThemeMode): ThemeMode {
    const next: ThemeMode = current === 'dark' ? 'light' : 'dark';
    this.themeStorage.saveTheme(next);
    return next;
  }
}
