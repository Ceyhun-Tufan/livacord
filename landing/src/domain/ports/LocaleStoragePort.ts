import type { LocaleCode } from '@domain/entities/LandingContent';

export interface LocaleStoragePort {
  getSavedLocale(): LocaleCode;
  saveLocale(locale: LocaleCode): void;
}
