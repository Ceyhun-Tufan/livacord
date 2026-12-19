import type { LocaleCode } from '@domain/entities/LandingContent';
import type { LocaleStoragePort } from '@domain/ports/LocaleStoragePort';

export class SwitchLocaleUseCase {
  constructor(private readonly storage: LocaleStoragePort) {}

  getInitialLocale(): LocaleCode {
    return this.storage.getSavedLocale();
  }

  switchTo(locale: LocaleCode): LocaleCode {
    this.storage.saveLocale(locale);
    return locale;
  }
}
