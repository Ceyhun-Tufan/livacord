import type { LandingContent } from '@domain/entities/LandingContent';

export interface LandingContentRepository {
  getContent(): LandingContent;
}
