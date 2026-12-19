import type { LandingContent } from '@domain/entities/LandingContent';
import type { LandingContentRepository } from '@domain/ports/LandingContentRepository';

export class GetLandingContentUseCase {
  constructor(private readonly repository: LandingContentRepository) {}

  execute(): LandingContent {
    return this.repository.getContent();
  }
}
