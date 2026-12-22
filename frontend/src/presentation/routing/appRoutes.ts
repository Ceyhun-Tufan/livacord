export type AppRoute = 'login' | 'workspace';

export const DEFAULT_APP_ROUTE: AppRoute = 'login';

export const APP_ROUTE_HASHES: Record<AppRoute, string> = {
  login: '#/login',
  workspace: '#/workspace',
};

/**
 * Minimal hash routing for M1 (no router dependency yet).
 * Unknown or empty hashes fall back to the login screen.
 */
export function resolveAppRoute(hash: string): AppRoute {
  const match = (Object.keys(APP_ROUTE_HASHES) as AppRoute[]).find(
    (route) => APP_ROUTE_HASHES[route] === hash,
  );
  return match ?? DEFAULT_APP_ROUTE;
}
