import type { HostSession } from '@domain/entities/HostSession';

/**
 * Embedded-mode authentication bridge supplied by the host React application.
 * Allows Livacord to reuse the host's active session and RBAC identity
 * without creating a second user table or standalone login screen.
 */
export interface HostAuthBridgePort {
  readonly user: HostSession;
  getAccessToken(): Promise<string>;
}
