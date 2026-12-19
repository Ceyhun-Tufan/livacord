import { useMemo } from 'react';
import type { LandingContent, LocaleCode } from '@domain/entities/LandingContent';
import { appContainer } from '@infrastructure/di/container';

export function useLandingContent(locale: LocaleCode): LandingContent {
  return useMemo(() => appContainer.getLandingContentUseCase.execute(locale), [locale]);
}
