import type { LocaleCode, TranslationDictionary } from '@domain/entities/Preferences';

export interface TranslationRepositoryPort {
  getDictionary(locale: LocaleCode): TranslationDictionary;
}
