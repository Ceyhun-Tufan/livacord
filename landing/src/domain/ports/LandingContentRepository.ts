import type { LandingContent, LocaleCode } from '@domain/entities/LandingContent';

export interface LandingContentRepository {
  getContent(locale: LocaleCode): LandingContent;
}
