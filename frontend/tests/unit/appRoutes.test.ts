import { describe, expect, it } from 'vitest';
import {
  APP_ROUTE_HASHES,
  DEFAULT_APP_ROUTE,
  resolveAppRoute,
} from '@presentation/routing/appRoutes';

describe('resolveAppRoute', () => {
  it('resolves every known hash to its route', () => {
    expect(resolveAppRoute(APP_ROUTE_HASHES.login)).toBe('login');
    expect(resolveAppRoute(APP_ROUTE_HASHES.workspace)).toBe('workspace');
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
