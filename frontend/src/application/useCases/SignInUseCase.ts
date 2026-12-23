import { SignInError, type SignInErrorCode } from '@domain/entities/SignInError';
import type { SignInCredentials, UserSession } from '@domain/entities/UserSession';
import type { AuthAdapterPort } from '@domain/ports/AuthAdapterPort';
import {
  normalizeEmail,
  type SignInValidationResult,
  validateSignInCredentials,
} from '@domain/utils/validateSignInCredentials';

export type SignInResult =
  | { readonly status: 'success'; readonly session: UserSession }
  | { readonly status: 'invalid'; readonly validation: SignInValidationResult }
  | { readonly status: 'rejected'; readonly reason: SignInErrorCode };

export class SignInUseCase {
  constructor(private readonly authAdapter: AuthAdapterPort) {}

  async execute(input: SignInCredentials): Promise<SignInResult> {
    const credentials: SignInCredentials = {
      email: normalizeEmail(input.email),
      password: input.password,
    };

    const validation = validateSignInCredentials(credentials);
    if (!validation.isValid) {
      return { status: 'invalid', validation };
    }

    try {
      const session = await this.authAdapter.signIn(credentials);
      return { status: 'success', session };
    } catch (error) {
      const reason: SignInErrorCode = error instanceof SignInError ? error.code : 'unknown';
      return { status: 'rejected', reason };
    }
  }
}
