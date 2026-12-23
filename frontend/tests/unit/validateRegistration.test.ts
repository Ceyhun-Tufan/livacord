import { describe, expect, it } from 'vitest';
import type { RegistrationInput } from '@domain/entities/RegistrationInput';
import {
  MAX_DISPLAY_NAME_LENGTH,
  normalizeDisplayName,
  validateRegistration,
} from '@domain/utils/validateRegistration';

const VALID_INPUT: RegistrationInput = {
  displayName: 'Ahmet Yılmaz',
  email: 'ahmet@sirket.com',
  password: 'gizli-sifre',
  passwordConfirmation: 'gizli-sifre',
  hasAcceptedTerms: true,
};

describe('normalizeDisplayName', () => {
  it('trims and collapses repeated whitespace', () => {
    expect(normalizeDisplayName('  Ahmet    Yılmaz ')).toBe('Ahmet Yılmaz');
  });
});

describe('validateRegistration', () => {
  it('accepts a complete and consistent registration', () => {
    expect(validateRegistration(VALID_INPUT)).toEqual({ isValid: true });
  });

  it('requires a display name', () => {
    const result = validateRegistration({ ...VALID_INPUT, displayName: '   ' });

    expect(result.isValid).toBe(false);
    expect(result.displayNameError).toBe('displayNameRequired');
  });

  it.each(['A', 'a'.repeat(MAX_DISPLAY_NAME_LENGTH + 1)])(
    'rejects a display name outside the allowed length: "%s"',
    (displayName) => {
      expect(validateRegistration({ ...VALID_INPUT, displayName }).displayNameError).toBe(
        'displayNameLength',
      );
    },
  );

  it('reuses the shared email and password rules', () => {
    const result = validateRegistration({
      ...VALID_INPUT,
      email: 'ahmet@',
      password: 'kisa',
      passwordConfirmation: 'kisa',
    });

    expect(result.emailError).toBe('emailInvalid');
    expect(result.passwordError).toBe('passwordTooShort');
  });

  it('flags a password confirmation that does not match', () => {
    const result = validateRegistration({ ...VALID_INPUT, passwordConfirmation: 'baska-sifre' });

    expect(result.isValid).toBe(false);
    expect(result.passwordConfirmationError).toBe('passwordMismatch');
  });

  it('requires the terms to be accepted', () => {
    const result = validateRegistration({ ...VALID_INPUT, hasAcceptedTerms: false });

    expect(result.isValid).toBe(false);
    expect(result.termsError).toBe('termsRequired');
  });

  it('reports every failing field at once', () => {
    const result = validateRegistration({
      displayName: '',
      email: '',
      password: '',
      passwordConfirmation: 'x',
      hasAcceptedTerms: false,
    });

    expect(result).toEqual({
      isValid: false,
      displayNameError: 'displayNameRequired',
      emailError: 'emailRequired',
      passwordError: 'passwordRequired',
      passwordConfirmationError: 'passwordMismatch',
      termsError: 'termsRequired',
    });
  });
});
