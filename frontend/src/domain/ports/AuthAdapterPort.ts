import type { RegistrationInput } from '@domain/entities/RegistrationInput';
import type { SignInCredentials, UserSession } from '@domain/entities/UserSession';

/**
 * Authentication boundary. Standalone mode signs in against the backend,
 * Embedded mode bridges the host application's session (M4).
 * Implementations must throw `SignInError` / `RegistrationError` for expected failures.
 */
export interface AuthAdapterPort {
  signIn(credentials: SignInCredentials): Promise<UserSession>;
  register(input: RegistrationInput): Promise<UserSession>;
}
