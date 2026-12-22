import { SignInError } from '@domain/entities/SignInError';
import type { SignInCredentials, UserSession } from '@domain/entities/UserSession';
import type { AuthAdapterPort } from '@domain/ports/AuthAdapterPort';

/** Simulated network latency so loading states are visible during M1 demos. */
export const MOCK_AUTH_DELAY_MS = 600;

/** Demo password that always fails, used to preview the error state. */
export const MOCK_REJECTED_PASSWORD = 'wrong-password';

export interface MockAuthAdapterOptions {
  readonly delayMs?: number;
}

/**
 * M1 placeholder for `StandaloneAuthAdapter` until the backend
 * `/api/auth/login` endpoint ships (M2/M3). No network calls are made.
 */
export class MockAuthAdapter implements AuthAdapterPort {
  private readonly delayMs: number;

  constructor(options: MockAuthAdapterOptions = {}) {
    this.delayMs = options.delayMs ?? MOCK_AUTH_DELAY_MS;
  }

  async signIn(credentials: SignInCredentials): Promise<UserSession> {
    await new Promise((resolve) => setTimeout(resolve, this.delayMs));

    if (credentials.password === MOCK_REJECTED_PASSWORD) {
      throw new SignInError('invalidCredentials');
    }

    const localPart = credentials.email.split('@')[0] ?? credentials.email;
    return {
      userId: `mock_${localPart}`,
      displayName: localPart,
      email: credentials.email,
    };
  }
}
