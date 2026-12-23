import { afterEach, describe, expect, it, vi } from 'vitest';
import { SignInError } from '@domain/entities/SignInError';
import {
  MOCK_AUTH_DELAY_MS,
  MOCK_REJECTED_PASSWORD,
  MockAuthAdapter,
} from '@infrastructure/auth/MockAuthAdapter';

describe('MockAuthAdapter', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('resolves a session derived from the email address', async () => {
    const adapter = new MockAuthAdapter({ delayMs: 0 });

    const session = await adapter.signIn({ email: 'ahmet@sirket.com', password: 'gizli-sifre' });

    expect(session).toEqual({
      userId: 'mock_ahmet',
      displayName: 'ahmet',
      email: 'ahmet@sirket.com',
    });
  });

  it('rejects the demo password with an invalidCredentials SignInError', async () => {
    const adapter = new MockAuthAdapter({ delayMs: 0 });

    const promise = adapter.signIn({ email: 'ahmet@sirket.com', password: MOCK_REJECTED_PASSWORD });

    await expect(promise).rejects.toBeInstanceOf(SignInError);
    await expect(promise).rejects.toMatchObject({ code: 'invalidCredentials' });
  });

  it('waits for the default simulated latency before resolving', async () => {
    vi.useFakeTimers();
    const adapter = new MockAuthAdapter();
    let isResolved = false;

    const promise = adapter.signIn({ email: 'ahmet@sirket.com', password: 'gizli-sifre' }).then(() => {
      isResolved = true;
    });

    await vi.advanceTimersByTimeAsync(MOCK_AUTH_DELAY_MS - 1);
    expect(isResolved).toBe(false);

    await vi.advanceTimersByTimeAsync(1);
    await promise;
    expect(isResolved).toBe(true);
  });
});
