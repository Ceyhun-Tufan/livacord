import { type ReactNode, useEffect } from 'react';

export interface AuthGuardProps {
  readonly isAuthenticated: boolean;
  readonly onUnauthenticated: () => void;
  readonly children: ReactNode;
}

/** Renders protected content only with an active session, otherwise asks to redirect. */
export function AuthGuard({ isAuthenticated, onUnauthenticated, children }: AuthGuardProps) {
  useEffect(() => {
    if (!isAuthenticated) {
      onUnauthenticated();
    }
  }, [isAuthenticated, onUnauthenticated]);

  return isAuthenticated ? <>{children}</> : null;
}
