import { describe, expect, it } from 'vitest';
import type { HostSession } from '@domain/entities/HostSession';
import {
  mapHostSessionToUserSession,
  resolveEmbeddedTheme,
} from '@domain/utils/resolveEmbeddedTheme';

describe('resolveEmbeddedTheme', () => {
  it('honors explicit dark and light preferences over host or system themes', () => {
    expect(resolveEmbeddedTheme('dark', 'light', false)).toBe('dark');
    expect(resolveEmbeddedTheme('light', 'dark', true)).toBe('light');
  });

  it('follows the host theme when preference is auto', () => {
    expect(resolveEmbeddedTheme('auto', 'light', true)).toBe('light');
    expect(resolveEmbeddedTheme('auto', 'dark', false)).toBe('dark');
  });

  it('falls back to the OS preference when auto has no host theme', () => {
    expect(resolveEmbeddedTheme('auto', undefined, true)).toBe('dark');
    expect(resolveEmbeddedTheme('auto', undefined, false)).toBe('light');
    expect(resolveEmbeddedTheme(undefined, undefined, false)).toBe('light');
  });
});

describe('mapHostSessionToUserSession', () => {
  it('projects host identity fields into UserSession without duplicating auth state', () => {
    const hostUser: HostSession = {
      userId: 'host-user-42',
      displayName: 'Ahmet Yılmaz',
      email: 'ahmet.yilmaz@truncgil.com',
      role: 'intern',
      rbacScope: 'Stajyer & Mentor',
    };

    expect(mapHostSessionToUserSession(hostUser)).toEqual({
      userId: 'host-user-42',
      displayName: 'Ahmet Yılmaz',
      email: 'ahmet.yilmaz@truncgil.com',
    });
  });
});
