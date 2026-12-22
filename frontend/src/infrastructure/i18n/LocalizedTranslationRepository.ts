import type { TranslationDictionary } from '@application/dtos/TranslationDictionary';
import type { LocaleCode } from '@domain/entities/Preferences';
import type { TranslationRepositoryPort } from '@domain/ports/TranslationRepositoryPort';
import { commonMessagesEn } from './common.en';
import { commonMessagesTr } from './common.tr';
import { workspaceMessagesEn } from './workspace.en';
import { workspaceMessagesTr } from './workspace.tr';

const trDictionary: TranslationDictionary = {
  ...commonMessagesTr,
  ...workspaceMessagesTr,
};

const enDictionary: TranslationDictionary = {
  ...commonMessagesEn,
  ...workspaceMessagesEn,
};

export class LocalizedTranslationRepository
  implements TranslationRepositoryPort<TranslationDictionary>
{
  getDictionary(locale: LocaleCode): TranslationDictionary {
    return locale === 'en' ? enDictionary : trDictionary;
  }
}
