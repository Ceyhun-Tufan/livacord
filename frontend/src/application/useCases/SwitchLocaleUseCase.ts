import type { LocaleCode } from '@domain/entities/Preferences';
import type { LocaleStoragePort } from '@domain/ports/LocaleStoragePort';

export class SwitchLocaleUseCase {
  constructor(private readonly localeStorage: LocaleStoragePort) {}

  getInitialLocale(override?: LocaleCode): LocaleCode {
    return override ?? this.localeStorage.getSavedLocale();
  }

  switchTo(next: LocaleCode): LocaleCode {
    this.localeStorage.saveLocale(next);
    return next;
  }

  toggle(current: LocaleCode): LocaleCode {
    const next: LocaleCode = current === 'tr' ? 'en' : 'tr';
    this.localeStorage.saveLocale(next);
    return next;
  }
}
