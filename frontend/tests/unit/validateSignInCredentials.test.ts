import { describe, expect, it } from 'vitest';
import {
  MIN_PASSWORD_LENGTH,
  normalizeEmail,
  validateSignInCredentials,
} from '@domain/utils/validateSignInCredentials';

const VALID_PASSWORD = 'a'.repeat(MIN_PASSWORD_LENGTH);

describe('normalizeEmail', () => {
  it('trims surrounding whitespace and lowercases the address', () => {
    expect(normalizeEmail('  Ahmet.Yilmaz@Sirket.COM ')).toBe('ahmet.yilmaz@sirket.com');
  });
});

describe('validateSignInCredentials', () => {
  it('accepts a well-formed email and a long enough password', () => {
    const result = validateSignInCredentials({ email: 'ahmet@sirket.com', password: VALID_PASSWORD });

    expect(result).toEqual({ isValid: true });
  });

  it('accepts an email with surrounding whitespace and capital letters', () => {
    const result = validateSignInCredentials({ email: ' Ahmet@Sirket.com ', password: VALID_PASSWORD });

    expect(result.isValid).toBe(true);
  });

  it('flags an empty or whitespace-only email as required', () => {
    expect(validateSignInCredentials({ email: '', password: VALID_PASSWORD }).emailError).toBe(
      'emailRequired',
    );
    expect(validateSignInCredentials({ email: '   ', password: VALID_PASSWORD }).emailError).toBe(
      'emailRequired',
    );
  });

  it.each(['ahmet', 'ahmet@', 'ahmet@sirket', '@sirket.com', 'ahmet yilmaz@sirket.com'])(
    'flags "%s" as an invalid email',
    (email) => {
      const result = validateSignInCredentials({ email, password: VALID_PASSWORD });

      expect(result.isValid).toBe(false);
      expect(result.emailError).toBe('emailInvalid');
    },
  );

  it('flags an empty password as required', () => {
    const result = validateSignInCredentials({ email: 'ahmet@sirket.com', password: '' });

    expect(result.isValid).toBe(false);
    expect(result.passwordError).toBe('passwordRequired');
  });

  it(`flags a password shorter than ${MIN_PASSWORD_LENGTH} characters as too short`, () => {
    const result = validateSignInCredentials({
      email: 'ahmet@sirket.com',
      password: 'a'.repeat(MIN_PASSWORD_LENGTH - 1),
    });

    expect(result.isValid).toBe(false);
    expect(result.passwordError).toBe('passwordTooShort');
  });

  it('reports email and password errors together', () => {
    const result = validateSignInCredentials({ email: 'ahmet', password: '' });

    expect(result).toEqual({
      isValid: false,
      emailError: 'emailInvalid',
      passwordError: 'passwordRequired',
    });
  });
});
