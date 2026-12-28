import type { HostSession } from '@domain/entities/HostSession';
import type { RegistrationInput } from '@domain/entities/RegistrationInput';
import { SignInError } from '@domain/entities/SignInError';
import type { SignInCredentials, UserSession } from '@domain/entities/UserSession';
import type { AuthAdapterPort } from '@domain/ports/AuthAdapterPort';
import type { HostAuthBridgePort } from '@domain/ports/HostAuthBridgePort';
import { mapHostSessionToUserSession } from '@domain/utils/resolveEmbeddedTheme';

/**
 * Bridges a host React application's existing authentication context into
 * Livacord's domain auth contracts (Embedded Mode, FR-10).
 */
export class HostAuthAdapter implements AuthAdapterPort, HostAuthBridgePort {
  readonly user: HostSession;
  private readonly fetchToken: () => Promise<string>;

  constructor(bridge: HostAuthBridgePort) {
    this.user = bridge.user;
    this.fetchToken = bridge.getAccessToken.bind(bridge);
  }

  getUserSession(): UserSession {
    return mapHostSessionToUserSession(this.user);
  }

  async getAccessToken(): Promise<string> {
    const token = (await this.fetchToken()).trim();
    if (!token) {
      throw new SignInError('invalidCredentials');
    }
    return token;
  }

  async signIn(_credentials: SignInCredentials): Promise<UserSession> {
    await this.getAccessToken();
    return this.getUserSession();
  }

  async register(_input: RegistrationInput): Promise<UserSession> {
    return this.getUserSession();
  }
}
