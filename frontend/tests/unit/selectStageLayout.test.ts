import { describe, expect, it } from 'vitest';
import type { ScreenShareSession } from '@domain/entities/ScreenShareSession';
import {
  findLatestScreenShare,
  selectStageLayout,
} from '@domain/utils/selectStageLayout';

function createShare(id: string, startedAt: number): ScreenShareSession {
  return {
    id,
    participantId: `participant-${id}`,
    startedAt,
    resolution: '1080p',
    frameRate: 60,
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
