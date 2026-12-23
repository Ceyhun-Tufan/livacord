import type { SignInCredentials } from '@domain/entities/UserSession';

export const MIN_PASSWORD_LENGTH = 8;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type EmailValidationError = 'emailRequired' | 'emailInvalid';
export type PasswordValidationError = 'passwordRequired' | 'passwordTooShort';

export interface SignInValidationResult {
  readonly isValid: boolean;
  readonly emailError?: EmailValidationError;
  readonly passwordError?: PasswordValidationError;
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function validateEmail(email: string): EmailValidationError | undefined {
  if (email.length === 0) {
    return 'emailRequired';
  }
  return EMAIL_PATTERN.test(email) ? undefined : 'emailInvalid';
}

export function validatePassword(password: string): PasswordValidationError | undefined {
  if (password.length === 0) {
    return 'passwordRequired';
  }
  return password.length < MIN_PASSWORD_LENGTH ? 'passwordTooShort' : undefined;
}

export function validateSignInCredentials(credentials: SignInCredentials): SignInValidationResult {
  const emailError = validateEmail(normalizeEmail(credentials.email));
  const passwordError = validatePassword(credentials.password);

  return {
    isValid: !emailError && !passwordError,
    ...(emailError ? { emailError } : {}),
    ...(passwordError ? { passwordError } : {}),
  };
}
