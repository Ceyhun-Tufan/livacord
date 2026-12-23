import { MIN_PASSWORD_LENGTH } from '@domain/utils/validateSignInCredentials';

export const STRONG_PASSWORD_LENGTH = 12;
export const MAX_PASSWORD_SCORE = 4;

export type PasswordStrengthLevel = 'weak' | 'medium' | 'strong';

export interface PasswordStrength {
  /** 0–4; one point per satisfied criterion. */
  readonly score: number;
  readonly level: PasswordStrengthLevel;
}

const HAS_LOWER_AND_UPPER = /(?=.*\p{Ll})(?=.*\p{Lu})/u;
const HAS_DIGIT = /\d/;
const HAS_SYMBOL = /[^\p{L}\d]/u;

function levelFor(score: number): PasswordStrengthLevel {
  if (score >= MAX_PASSWORD_SCORE) {
    return 'strong';
  }
  return score >= 2 ? 'medium' : 'weak';
}

/**
 * Lightweight client-side strength hint shown while typing. It does not replace
 * the validation rule (minimum length), it only guides the user to a better password.
 */
export function evaluatePasswordStrength(password: string): PasswordStrength {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return { score: 0, level: 'weak' };
  }

  const criteria = [
    password.length >= STRONG_PASSWORD_LENGTH,
    HAS_LOWER_AND_UPPER.test(password),
    HAS_DIGIT.test(password),
    HAS_SYMBOL.test(password),
  ];
  const score = criteria.filter(Boolean).length;

  return { score, level: levelFor(score) };
}
