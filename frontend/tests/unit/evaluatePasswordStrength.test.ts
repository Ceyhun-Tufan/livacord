import { describe, expect, it } from 'vitest';
import { evaluatePasswordStrength, MAX_PASSWORD_SCORE } from '@domain/utils/evaluatePasswordStrength';

describe('evaluatePasswordStrength', () => {
  it.each(['', 'kisa', 'Ab1!xyz'])('treats "%s" (shorter than the minimum) as weak with no score', (password) => {
    expect(evaluatePasswordStrength(password)).toEqual({ score: 0, level: 'weak' });
  });

  it('rates a long-enough but plain password as weak', () => {
    expect(evaluatePasswordStrength('gizlisifre')).toEqual({ score: 0, level: 'weak' });
  });

  it('moves from weak to medium once two criteria are met', () => {
    expect(evaluatePasswordStrength('Gizlisifre')).toEqual({ score: 1, level: 'weak' });
    expect(evaluatePasswordStrength('Gizlisifre1')).toEqual({ score: 2, level: 'medium' });
  });

  it('rates a password meeting every criterion as strong', () => {
    expect(evaluatePasswordStrength('GizliSifre-2026')).toEqual({
      score: MAX_PASSWORD_SCORE,
      level: 'strong',
    });
  });

  it('counts Turkish letters for the mixed-case criterion', () => {
    expect(evaluatePasswordStrength('ışıkÇiçek1').score).toBe(2);
  });

  it('counts spaces and punctuation as symbols', () => {
    expect(evaluatePasswordStrength('gizli sifre').score).toBe(1);
  });
});
