import { describe, expect, it } from 'vitest';
import type { Participant } from '@domain/entities/Participant';
import type { ScreenShareSession } from '@domain/entities/ScreenShareSession';
import {
  findLatestScreenShare,
  resolveSpotlight,
  selectStageLayout,
} from '@domain/utils/selectStageLayout';

function createShare(
  id: string,
  startedAt: number,
  participantId = `participant-${id}`,
): ScreenShareSession {
  return {
    id,
    participantId,
    startedAt,
    resolution: '1080p',
    frameRate: 60,
  };
}

function createParticipant(id: string, displayName = id): Participant {
  return {
    id,
    displayName,
    presence: 'online',
    isSpeaking: false,
    isMuted: false,
    isAdmin: false,
    hasVideo: true,
  };
}

describe('selectStageLayout', () => {
  it('returns grid when nobody is sharing a screen', () => {
    expect(selectStageLayout([])).toEqual({ mode: 'grid' });
  });

  it('returns spotlight for a single active screen share', () => {
    const share = createShare('share-a', 100);

    expect(selectStageLayout([share])).toEqual({
      mode: 'spotlight',
      spotlightId: 'share-a',
    });
  });

  it('spotlights the most recently started share', () => {
    const older = createShare('share-older', 100);
    const newer = createShare('share-newer', 250);

    expect(selectStageLayout([newer, older])).toEqual({
      mode: 'spotlight',
      spotlightId: 'share-newer',
    });
    expect(selectStageLayout([older, newer])).toEqual({
      mode: 'spotlight',
      spotlightId: 'share-newer',
    });
  });

  it('keeps the first share when later entries started earlier', () => {
    const newest = createShare('share-newest', 500);
    const oldest = createShare('share-oldest', 100);

    expect(selectStageLayout([newest, oldest])).toEqual({
      mode: 'spotlight',
      spotlightId: 'share-newest',
    });
  });

  it('lets the later array entry win ties on startedAt', () => {
    const first = createShare('share-first', 300);
    const second = createShare('share-second', 300);

    expect(selectStageLayout([first, second])).toEqual({
      mode: 'spotlight',
      spotlightId: 'share-second',
    });
  });
});

describe('findLatestScreenShare', () => {
  it('returns undefined for an empty list', () => {
    expect(findLatestScreenShare([])).toBeUndefined();
  });

  it('returns the latest share without mutating the input', () => {
    const shares = [createShare('share-a', 10), createShare('share-b', 40)];
    const snapshot = [...shares];

    expect(findLatestScreenShare(shares)?.id).toBe('share-b');
    expect(shares).toEqual(snapshot);
  });
});

describe('resolveSpotlight', () => {
  it('returns grid when there are no active screen shares', () => {
    const alice = createParticipant('p-alice', 'Alice');

    expect(resolveSpotlight([], [alice])).toEqual({
      layout: { mode: 'grid' },
      isSpotlight: false,
    });
  });

  it('falls back to grid when the sharing participant is missing from participants', () => {
    const share = createShare('share-a', 100, 'p-ghost');
    const alice = createParticipant('p-alice', 'Alice');

    expect(resolveSpotlight([share], [alice])).toEqual({
      layout: { mode: 'grid' },
      isSpotlight: false,
    });
    expect(resolveSpotlight([share], [])).toEqual({
      layout: { mode: 'grid' },
      isSpotlight: false,
    });
  });

  it('returns spotlight session and presenter when presenter is active', () => {
    const alice = createParticipant('p-alice', 'Alice');
    const share = createShare('share-a', 100, alice.id);

    expect(resolveSpotlight([share], [alice])).toEqual({
      layout: { mode: 'spotlight', spotlightId: 'share-a' },
      spotlightSession: share,
      presenter: alice,
      isSpotlight: true,
    });
  });

  it('ignores shares without matching presenters and spotlights the latest valid share', () => {
    const alice = createParticipant('p-alice', 'Alice');
    const validOlder = createShare('share-valid', 100, alice.id);
    const orphanedNewer = createShare('share-orphan', 500, 'p-missing');

    expect(resolveSpotlight([validOlder, orphanedNewer], [alice])).toEqual({
      layout: { mode: 'spotlight', spotlightId: 'share-valid' },
      spotlightSession: validOlder,
      presenter: alice,
      isSpotlight: true,
    });
  });

  it('picks the latest valid share and lets later entries win timestamp ties', () => {
    const alice = createParticipant('p-alice', 'Alice');
    const bob = createParticipant('p-bob', 'Bob');
    const older = createShare('share-older', 100, alice.id);
    const newer = createShare('share-newer', 300, bob.id);
    const tied = createShare('share-tied', 300, alice.id);

    expect(resolveSpotlight([newer, older], [alice, bob]).spotlightSession?.id).toBe(
      'share-newer',
    );
    expect(resolveSpotlight([newer, tied], [alice, bob])).toEqual({
      layout: { mode: 'spotlight', spotlightId: 'share-tied' },
      spotlightSession: tied,
      presenter: alice,
      isSpotlight: true,
    });
  });
});
