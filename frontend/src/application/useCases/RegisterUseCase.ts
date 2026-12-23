import type { RegistrationInput } from '@domain/entities/RegistrationInput';
import { RegistrationError, type RegistrationErrorCode } from '@domain/entities/RegistrationError';
import type { UserSession } from '@domain/entities/UserSession';
import type { AuthAdapterPort } from '@domain/ports/AuthAdapterPort';
import {
  normalizeDisplayName,
  type RegistrationValidationResult,
  validateRegistration,
} from '@domain/utils/validateRegistration';
import { normalizeEmail } from '@domain/utils/validateSignInCredentials';

export type RegisterResult =
  | { readonly status: 'success'; readonly session: UserSession }
  | { readonly status: 'invalid'; readonly validation: RegistrationValidationResult }
  | { readonly status: 'rejected'; readonly reason: RegistrationErrorCode };

export class RegisterUseCase {
  constructor(private readonly authAdapter: AuthAdapterPort) {}

  async execute(input: RegistrationInput): Promise<RegisterResult> {
    const normalized: RegistrationInput = {
      ...input,
      displayName: normalizeDisplayName(input.displayName),
      email: normalizeEmail(input.email),
    };

    const validation = validateRegistration(normalized);
    if (!validation.isValid) {
      return { status: 'invalid', validation };
    }

    try {
      const session = await this.authAdapter.register(normalized);
      return { status: 'success', session };
    } catch (error) {
      const reason: RegistrationErrorCode = error instanceof RegistrationError ? error.code : 'unknown';
      return { status: 'rejected', reason };
    }
  }
}
