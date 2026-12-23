import type { RegistrationInput } from '@domain/entities/RegistrationInput';
import {
  type EmailValidationError,
  normalizeEmail,
  type PasswordValidationError,
  validateEmail,
  validatePassword,
} from '@domain/utils/validateSignInCredentials';

export const MIN_DISPLAY_NAME_LENGTH = 2;
export const MAX_DISPLAY_NAME_LENGTH = 50;

export type DisplayNameValidationError = 'displayNameRequired' | 'displayNameLength';
export type PasswordConfirmationError = 'passwordMismatch';
export type TermsValidationError = 'termsRequired';

export interface RegistrationValidationResult {
  readonly isValid: boolean;
  readonly displayNameError?: DisplayNameValidationError;
  readonly emailError?: EmailValidationError;
  readonly passwordError?: PasswordValidationError;
  readonly passwordConfirmationError?: PasswordConfirmationError;
  readonly termsError?: TermsValidationError;
}

export function normalizeDisplayName(displayName: string): string {
  return displayName.trim().replace(/\s+/g, ' ');
}

function validateDisplayName(displayName: string): DisplayNameValidationError | undefined {
  if (displayName.length === 0) {
    return 'displayNameRequired';
  }
  const isWithinBounds =
    displayName.length >= MIN_DISPLAY_NAME_LENGTH && displayName.length <= MAX_DISPLAY_NAME_LENGTH;
  return isWithinBounds ? undefined : 'displayNameLength';
}

export function validateRegistration(input: RegistrationInput): RegistrationValidationResult {
  const displayNameError = validateDisplayName(normalizeDisplayName(input.displayName));
  const emailError = validateEmail(normalizeEmail(input.email));
  const passwordError = validatePassword(input.password);
  const passwordConfirmationError: PasswordConfirmationError | undefined =
    input.password === input.passwordConfirmation ? undefined : 'passwordMismatch';
  const termsError: TermsValidationError | undefined = input.hasAcceptedTerms ? undefined : 'termsRequired';

  const errors = {
    ...(displayNameError ? { displayNameError } : {}),
    ...(emailError ? { emailError } : {}),
    ...(passwordError ? { passwordError } : {}),
    ...(passwordConfirmationError ? { passwordConfirmationError } : {}),
    ...(termsError ? { termsError } : {}),
  };

  return { isValid: Object.keys(errors).length === 0, ...errors };
}
