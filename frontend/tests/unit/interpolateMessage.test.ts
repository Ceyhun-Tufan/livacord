import { describe, expect, it } from 'vitest';
import { interpolateMessage } from '@infrastructure/i18n/interpolateMessage';

describe('interpolateMessage', () => {
  it('returns the template unchanged when no params are provided', () => {
    expect(interpolateMessage('Hello {name}')).toBe('Hello {name}');
    expect(interpolateMessage('Hello {name}', {})).toBe('Hello {name}');
  });

  it('replaces string and numeric placeholders', () => {
    expect(
      interpolateMessage('{count} participants · {room}', { count: 4, room: 'sprint-review' }),
    ).toBe('4 participants · sprint-review');
  });

  it('replaces repeated placeholders', () => {
    expect(interpolateMessage('{name} — {name}', { name: 'Ahmet' })).toBe('Ahmet — Ahmet');
  });

  it('leaves unknown placeholders intact', () => {
    expect(
      interpolateMessage('{name} shared with {missing}', { name: 'Ahmet' }),
    ).toBe('Ahmet shared with {missing}');
  });
});
