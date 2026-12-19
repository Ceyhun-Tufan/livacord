import { useMemo } from 'react';
import type { LandingContent } from '@domain/entities/LandingContent';
import { appContainer } from '@infrastructure/di/container';

export function useLandingContent(): LandingContent {
  return useMemo(() => appContainer.getLandingContentUseCase.execute(), []);
}
