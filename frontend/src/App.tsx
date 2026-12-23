import { useCallback } from 'react';
import type { UserSession } from '@domain/entities/UserSession';
import { AuthGuard } from '@presentation/features/auth/components/AuthGuard';
import { useAuthSession } from '@presentation/features/auth/hooks/useAuthSession';
import { useAppRoute } from '@presentation/hooks/useAppRoute';
import { BootstrapPreviewPage } from '@presentation/pages/BootstrapPreviewPage';
import { LoginPage } from '@presentation/pages/LoginPage';
import { requiresAuthentication } from '@presentation/routing/appRoutes';

export function App() {
  const { route, navigate } = useAppRoute();
  const { isAuthenticated, startSession } = useAuthSession();

  const handleSignedIn = useCallback(
    (session: UserSession) => {
      startSession(session);
      navigate('workspace');
    },
    [navigate, startSession],
  );
  const redirectToLogin = useCallback(() => navigate('login'), [navigate]);

  if (!requiresAuthentication(route)) {
    return <LoginPage onSignedIn={handleSignedIn} />;
  }

  return (
    <AuthGuard isAuthenticated={isAuthenticated} onUnauthenticated={redirectToLogin}>
      <BootstrapPreviewPage />
    </AuthGuard>
  );
}
