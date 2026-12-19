import type { ThemeMode } from '@domain/entities/LandingContent';
import type { ThemeStoragePort } from '@domain/ports/ThemeStoragePort';

export class ToggleThemeUseCase {
  constructor(private readonly storage: ThemeStoragePort) {}

  getInitialTheme(): ThemeMode {
    return this.storage.getSavedTheme();
  }

  toggle(current: ThemeMode): ThemeMode {
    const next: ThemeMode = current === 'dark' ? 'light' : 'dark';
    this.storage.saveTheme(next);
    return next;
  }
}
