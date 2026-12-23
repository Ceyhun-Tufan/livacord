import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import type { RegistrationErrorCode } from '@domain/entities/RegistrationError';
import type { SignInErrorCode } from '@domain/entities/SignInError';
import type {
  DisplayNameValidationError,
  PasswordConfirmationError,
  TermsValidationError,
} from '@domain/utils/validateRegistration';
import type {
  EmailValidationError,
  PasswordValidationError,
} from '@domain/utils/validateSignInCredentials';

/*
 * Explicit domain-code → translation-key maps. `Record<Code, TranslationKey>` makes the
 * compiler fail if a new domain error code is added without a matching translation.
 */

export const EMAIL_ERROR_KEYS: Record<EmailValidationError, TranslationKey> = {
  emailRequired: 'auth.error.emailRequired',
  emailInvalid: 'auth.error.emailInvalid',
};

export const PASSWORD_ERROR_KEYS: Record<PasswordValidationError, TranslationKey> = {
  passwordRequired: 'auth.error.passwordRequired',
  passwordTooShort: 'auth.error.passwordTooShort',
};

export const DISPLAY_NAME_ERROR_KEYS: Record<DisplayNameValidationError, TranslationKey> = {
  displayNameRequired: 'auth.error.displayNameRequired',
  displayNameLength: 'auth.error.displayNameLength',
};

export const PASSWORD_CONFIRMATION_ERROR_KEYS: Record<PasswordConfirmationError, TranslationKey> = {
  passwordMismatch: 'auth.error.passwordMismatch',
};

export const TERMS_ERROR_KEYS: Record<TermsValidationError, TranslationKey> = {
  termsRequired: 'auth.error.termsRequired',
};

export const SIGN_IN_REJECTION_KEYS: Record<SignInErrorCode, TranslationKey> = {
  invalidCredentials: 'auth.error.invalidCredentials',
  unknown: 'auth.error.unknown',
};

export const REGISTRATION_REJECTION_KEYS: Record<RegistrationErrorCode, TranslationKey> = {
  emailTaken: 'auth.error.emailTaken',
  unknown: 'auth.error.unknown',
};
