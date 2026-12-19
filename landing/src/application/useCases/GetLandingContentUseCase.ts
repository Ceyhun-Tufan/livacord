import type { LandingContent, LocaleCode } from '@domain/entities/LandingContent';
import type { LandingContentRepository } from '@domain/ports/LandingContentRepository';

export class GetLandingContentUseCase {
  constructor(private readonly repository: LandingContentRepository) {}

  execute(locale: LocaleCode): LandingContent {
    return this.repository.getContent(locale);
  }
}
