import type { HostSession } from '@domain/entities/HostSession';
import type { ThemeMode, ThemePreference } from '@domain/entities/Preferences';
import type { UserSession } from '@domain/entities/UserSession';

/**
 * Resolves the effective Light/Dark theme for an embedded Livacord workspace.
 * Explicit `'dark'` / `'light'` props win; `'auto'` follows the host theme when
 * provided, falling back to the OS color-scheme preference.
 */
export function resolveEmbeddedTheme(
  preference: ThemePreference = 'auto',
  hostTheme?: ThemeMode,
  systemPrefersDark = true,
): ThemeMode {
  if (preference === 'dark' || preference === 'light') {
    return preference;
  }
  if (hostTheme) {
    return hostTheme;
  }
  return systemPrefersDark ? 'dark' : 'light';
}

export function mapHostSessionToUserSession(hostUser: HostSession): UserSession {
  return {
    userId: hostUser.userId,
    displayName: hostUser.displayName,
    email: hostUser.email,
  };
}
