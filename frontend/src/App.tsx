import { useAppRoute } from '@presentation/hooks/useAppRoute';
import { BootstrapPreviewPage } from '@presentation/pages/BootstrapPreviewPage';
import { LoginPage } from '@presentation/pages/LoginPage';

export function App() {
  const { route, navigate } = useAppRoute();

  if (route === 'login') {
    return <LoginPage onSignedIn={() => navigate('workspace')} />;
  }
  return <BootstrapPreviewPage />;
}
