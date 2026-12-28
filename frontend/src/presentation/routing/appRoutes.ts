export type AppRoute = 'login' | 'register' | 'workspace' | 'embedded';

export const DEFAULT_APP_ROUTE: AppRoute = 'login';

export const APP_ROUTE_HASHES: Record<AppRoute, string> = {
  login: '#/login',
  register: '#/register',
  workspace: '#/workspace',
  embedded: '#/embedded',
};

/** Routes that are only reachable with an active session (guarded by `AuthGuard`). */
const PROTECTED_APP_ROUTES: ReadonlySet<AppRoute> = new Set<AppRoute>(['workspace']);

export function requiresAuthentication(route: AppRoute): boolean {
  return PROTECTED_APP_ROUTES.has(route);
}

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
