import { describe, expect, it } from 'vitest';
import {
  APP_ROUTE_HASHES,
  DEFAULT_APP_ROUTE,
  requiresAuthentication,
  resolveAppRoute,
} from '@presentation/routing/appRoutes';

describe('resolveAppRoute', () => {
  it('resolves every known hash to its route', () => {
    expect(resolveAppRoute(APP_ROUTE_HASHES.login)).toBe('login');
    expect(resolveAppRoute(APP_ROUTE_HASHES.register)).toBe('register');
    expect(resolveAppRoute(APP_ROUTE_HASHES.workspace)).toBe('workspace');
    expect(resolveAppRoute(APP_ROUTE_HASHES.embedded)).toBe('embedded');
  });

  it.each(['', '#', '#/', '#/unknown', '#/workspace/extra'])(
    'falls back to the default route for "%s"',
    (hash) => {
      expect(resolveAppRoute(hash)).toBe(DEFAULT_APP_ROUTE);
    },
  );

  it('uses the login screen as the default route', () => {
    expect(DEFAULT_APP_ROUTE).toBe('login');
  });
});

describe('requiresAuthentication', () => {
  it('protects the workspace route', () => {
    expect(requiresAuthentication('workspace')).toBe(true);
  });

  it('keeps the login, register and embedded preview routes public', () => {
    expect(requiresAuthentication('login')).toBe(false);
    expect(requiresAuthentication('register')).toBe(false);
    expect(requiresAuthentication('embedded')).toBe(false);
  });
});
