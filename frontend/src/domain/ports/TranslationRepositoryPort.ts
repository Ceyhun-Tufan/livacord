import type { LocaleCode } from '@domain/entities/Preferences';

export interface TranslationRepositoryPort<TDictionary> {
  getDictionary(locale: LocaleCode): TDictionary;
}
