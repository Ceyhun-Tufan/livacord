import type { RegistrationInput } from '@domain/entities/RegistrationInput';
import { RegistrationError } from '@domain/entities/RegistrationError';
import { SignInError } from '@domain/entities/SignInError';
import type { SignInCredentials, UserSession } from '@domain/entities/UserSession';
import type { AuthAdapterPort } from '@domain/ports/AuthAdapterPort';

/** Simulated network latency so loading states are visible during M1 demos. */
export const MOCK_AUTH_DELAY_MS = 600;

/** Demo password that always fails, used to preview the error state. */
export const MOCK_REJECTED_PASSWORD = 'wrong-password';

/** Demo address that is always "already registered", used to preview the error state. */
export const MOCK_TAKEN_EMAIL = 'taken@livacord.dev';

export interface MockAuthAdapterOptions {
  readonly delayMs?: number;
}

/**
 * M1 placeholder for `StandaloneAuthAdapter` until the backend
 * `/api/auth/login` and `/api/auth/register` endpoints ship (M2/M3). No network calls are made.
 */
export class MockAuthAdapter implements AuthAdapterPort {
  private readonly delayMs: number;

  constructor(options: MockAuthAdapterOptions = {}) {
    this.delayMs = options.delayMs ?? MOCK_AUTH_DELAY_MS;
  }

  async signIn(credentials: SignInCredentials): Promise<UserSession> {
    await this.simulateLatency();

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

  async register(input: RegistrationInput): Promise<UserSession> {
    await this.simulateLatency();

    if (input.email === MOCK_TAKEN_EMAIL) {
      throw new RegistrationError('emailTaken');
    }

    const localPart = input.email.split('@')[0] ?? input.email;
    return {
      userId: `mock_${localPart}`,
      displayName: input.displayName,
      email: input.email,
    };
  }

  private simulateLatency(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, this.delayMs));
  }
}
