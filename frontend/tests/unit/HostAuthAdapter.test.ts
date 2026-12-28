import { describe, expect, it, vi } from 'vitest';
import type { HostSession } from '@domain/entities/HostSession';
import { SignInError } from '@domain/entities/SignInError';
import { HostAuthAdapter } from '@infrastructure/auth/HostAuthAdapter';

const sampleHostUser: HostSession = {
  userId: 'host-42',
  displayName: 'Ahmet Yılmaz',
  email: 'ahmet.yilmaz@truncgil.com',
  role: 'intern',
  rbacScope: 'Stajyer & Mentor',
};

describe('HostAuthAdapter', () => {
  it('returns the host access token and projected user session', async () => {
    const getAccessToken = vi.fn().mockResolvedValue('  host-jwt-token  ');
    const adapter = new HostAuthAdapter({ user: sampleHostUser, getAccessToken });

    expect(adapter.getUserSession()).toEqual({
      userId: 'host-42',
      displayName: 'Ahmet Yılmaz',
      email: 'ahmet.yilmaz@truncgil.com',
    });
    await expect(adapter.getAccessToken()).resolves.toBe('host-jwt-token');
    await expect(
      adapter.signIn({ email: 'ignored@example.com', password: 'ignored' }),
    ).resolves.toEqual({
      userId: 'host-42',
      displayName: 'Ahmet Yılmaz',
      email: 'ahmet.yilmaz@truncgil.com',
    });
    await expect(
      adapter.register({
        displayName: 'Ignored',
        email: 'ignored@example.com',
        password: 'Password1!',
        passwordConfirmation: 'Password1!',
        hasAcceptedTerms: true,
      }),
    ).resolves.toEqual({
      userId: 'host-42',
      displayName: 'Ahmet Yılmaz',
      email: 'ahmet.yilmaz@truncgil.com',
    });
    expect(getAccessToken).toHaveBeenCalledTimes(2);
  });

  it('rejects empty host tokens with SignInError', async () => {
    const adapter = new HostAuthAdapter({
      user: sampleHostUser,
      getAccessToken: async () => '   ',
    });

    await expect(adapter.getAccessToken()).rejects.toThrow(SignInError);
    await expect(
      adapter.signIn({ email: 'a@b.com', password: 'secret' }),
    ).rejects.toThrow(SignInError);
  });
});
