import { useCallback, useEffect, useState } from 'react';
import { APP_ROUTE_HASHES, type AppRoute, resolveAppRoute } from '@presentation/routing/appRoutes';

function readCurrentRoute(): AppRoute {
  return typeof window === 'undefined' ? resolveAppRoute('') : resolveAppRoute(window.location.hash);
}

export function useAppRoute() {
  const [route, setRoute] = useState<AppRoute>(readCurrentRoute);

  useEffect(() => {
    const handleHashChange = () => setRoute(readCurrentRoute());
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    window.location.hash = APP_ROUTE_HASHES[next];
  }, []);

  return { route, navigate };
}
