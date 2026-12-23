import { useMemo } from 'react';
import type { ScreenShareSession } from '@domain/entities/ScreenShareSession';
import { selectStageLayout, type StageLayout } from '@domain/utils/selectStageLayout';

export interface ScreenShareSpotlightState {
  readonly layout: StageLayout;
  readonly spotlightSession?: ScreenShareSession;
}

export function useScreenShareSpotlight(
  screenShares: readonly ScreenShareSession[],
): ScreenShareSpotlightState {
  return useMemo(() => {
    const layout = selectStageLayout(screenShares);
    if (layout.mode !== 'spotlight') {
      return { layout };
    }

    const spotlightSession = screenShares.find((share) => share.id === layout.spotlightId);
    return { layout, spotlightSession };
  }, [screenShares]);
}
