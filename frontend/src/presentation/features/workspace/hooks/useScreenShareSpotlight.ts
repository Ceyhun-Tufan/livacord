import { useMemo } from 'react';
import type { Participant } from '@domain/entities/Participant';
import type { ScreenShareSession } from '@domain/entities/ScreenShareSession';
import { resolveSpotlight, type ResolvedSpotlight } from '@domain/utils/selectStageLayout';

export type ScreenShareSpotlightState = ResolvedSpotlight;

export function useScreenShareSpotlight(
  screenShares: readonly ScreenShareSession[],
  participants: readonly Participant[],
): ScreenShareSpotlightState {
  return useMemo(
    () => resolveSpotlight(screenShares, participants),
    [screenShares, participants],
  );
}
