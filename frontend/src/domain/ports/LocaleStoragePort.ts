import type { LocaleCode } from '@domain/entities/Preferences';

export interface LocaleStoragePort {
  getSavedLocale(): LocaleCode;
  saveLocale(locale: LocaleCode): void;
}
