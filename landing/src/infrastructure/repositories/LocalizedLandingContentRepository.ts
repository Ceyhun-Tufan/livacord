import type { LandingContent, LocaleCode } from '@domain/entities/LandingContent';
import type { LandingContentRepository } from '@domain/ports/LandingContentRepository';
import { CONTENT_EN } from '@infrastructure/repositories/content.en';
import { CONTENT_TR } from '@infrastructure/repositories/content.tr';

const CONTENT_BY_LOCALE: Record<LocaleCode, LandingContent> = {
  tr: CONTENT_TR,
  en: CONTENT_EN,
};

export class LocalizedLandingContentRepository implements LandingContentRepository {
  getContent(locale: LocaleCode): LandingContent {
    return CONTENT_BY_LOCALE[locale] ?? CONTENT_TR;
  }
}
