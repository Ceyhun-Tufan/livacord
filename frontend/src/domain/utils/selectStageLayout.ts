import type { Participant } from '@domain/entities/Participant';
import type { ScreenShareSession } from '@domain/entities/ScreenShareSession';

export type StageLayout =
  | { readonly mode: 'spotlight'; readonly spotlightId: string }
  | { readonly mode: 'grid' };

export type ResolvedSpotlight =
  | {
      readonly layout: { readonly mode: 'spotlight'; readonly spotlightId: string };
      readonly spotlightSession: ScreenShareSession;
      readonly presenter: Participant;
      readonly isSpotlight: true;
    }
  | {
      readonly layout: { readonly mode: 'grid' };
      readonly spotlightSession?: undefined;
      readonly presenter?: undefined;
      readonly isSpotlight: false;
    };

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

/**
 * Resolves the active spotlight session only when its presenter exists in the
 * current participant list, keeping header badges and call stage synchronized
 * during track/participant race conditions.
 */
export function resolveSpotlight(
  screenShares: readonly ScreenShareSession[],
  participants: readonly Participant[],
): ResolvedSpotlight {
  const participantsById = new Map<string, Participant>();
  for (const participant of participants) {
    participantsById.set(participant.id, participant);
  }

  let resolved:
    | { readonly session: ScreenShareSession; readonly presenter: Participant }
    | undefined;

  for (const share of screenShares) {
    const presenter = participantsById.get(share.participantId);
    if (!presenter) {
      continue;
    }
    if (!resolved || share.startedAt >= resolved.session.startedAt) {
      resolved = { session: share, presenter };
    }
  }

  if (!resolved) {
    return { layout: { mode: 'grid' }, isSpotlight: false };
  }

  return {
    layout: { mode: 'spotlight', spotlightId: resolved.session.id },
    spotlightSession: resolved.session,
    presenter: resolved.presenter,
    isSpotlight: true,
  };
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
