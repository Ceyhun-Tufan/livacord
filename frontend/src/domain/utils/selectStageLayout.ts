import type { ScreenShareSession } from '@domain/entities/ScreenShareSession';

export type StageLayout =
  | { readonly mode: 'spotlight'; readonly spotlightId: string }
  | { readonly mode: 'grid' };

/**
 * Chooses the call-stage layout for the given active screen shares.
 * Any active share switches the stage to spotlight; the most recently
 * started share wins (later array entries win ties).
 */
export function selectStageLayout(
  screenShares: readonly ScreenShareSession[],
): StageLayout {
  const latestShare = findLatestScreenShare(screenShares);
  if (!latestShare) {
    return { mode: 'grid' };
  }
  return { mode: 'spotlight', spotlightId: latestShare.id };
}

export function findLatestScreenShare(
  screenShares: readonly ScreenShareSession[],
): ScreenShareSession | undefined {
  let latest: ScreenShareSession | undefined;

  for (const share of screenShares) {
    if (!latest || share.startedAt >= latest.startedAt) {
      latest = share;
    }
  }

  return latest;
}
