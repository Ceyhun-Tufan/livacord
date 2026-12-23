import { useCallback, useState } from 'react';
import type { UserSession } from '@domain/entities/UserSession';

/**
 * M1 in-memory session holder. The session is lost on reload on purpose;
 * persistent sessions (HttpOnly cookie + `GET /api/auth/me`) arrive with
 * the backend in M2/M3.
 */
export function useAuthSession() {
  const [session, setSession] = useState<UserSession | null>(null);

  const startSession = useCallback((next: UserSession) => setSession(next), []);
  const endSession = useCallback(() => setSession(null), []);

  return { session, isAuthenticated: session !== null, startSession, endSession };
}
