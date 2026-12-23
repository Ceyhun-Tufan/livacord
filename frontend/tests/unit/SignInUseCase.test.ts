import { describe, expect, it, vi } from 'vitest';
import { SignInUseCase } from '@application/useCases/SignInUseCase';
import { SignInError } from '@domain/entities/SignInError';
import type { UserSession } from '@domain/entities/UserSession';
import type { AuthAdapterPort } from '@domain/ports/AuthAdapterPort';

const SESSION: UserSession = {
  userId: 'user_42',
  displayName: 'Ahmet Yılmaz',
  email: 'ahmet@sirket.com',
};

function createAdapterMock(signIn: AuthAdapterPort['signIn']): AuthAdapterPort {
  return { signIn: vi.fn(signIn), register: vi.fn() };
}

describe('SignInUseCase', () => {
  it('returns the session when credentials are valid and the adapter accepts them', async () => {
    const adapter = createAdapterMock(async () => SESSION);
    const useCase = new SignInUseCase(adapter);

    const result = await useCase.execute({ email: 'ahmet@sirket.com', password: 'gizli-sifre' });

    expect(result).toEqual({ status: 'success', session: SESSION });
  });

  it('normalizes the email before passing credentials to the adapter', async () => {
    const adapter = createAdapterMock(async () => SESSION);
    const useCase = new SignInUseCase(adapter);

    await useCase.execute({ email: '  Ahmet@Sirket.COM ', password: 'gizli-sifre' });

    expect(adapter.signIn).toHaveBeenCalledWith({
      email: 'ahmet@sirket.com',
      password: 'gizli-sifre',
    });
  });

  it('does not call the adapter when validation fails', async () => {
    const adapter = createAdapterMock(async () => SESSION);
    const useCase = new SignInUseCase(adapter);

    const result = await useCase.execute({ email: 'ahmet', password: '' });

    expect(result.status).toBe('invalid');
    expect(adapter.signIn).not.toHaveBeenCalled();
  });

  it('maps a SignInError to a rejected result with its code', async () => {
    const adapter = createAdapterMock(async () => {
      throw new SignInError('invalidCredentials');
    });
    const useCase = new SignInUseCase(adapter);

    const result = await useCase.execute({ email: 'ahmet@sirket.com', password: 'gizli-sifre' });

    expect(result).toEqual({ status: 'rejected', reason: 'invalidCredentials' });
  });

  it('maps unexpected errors to an unknown rejection', async () => {
    const adapter = createAdapterMock(async () => {
      throw new Error('network down');
    });
    const useCase = new SignInUseCase(adapter);

    const result = await useCase.execute({ email: 'ahmet@sirket.com', password: 'gizli-sifre' });

    expect(result).toEqual({ status: 'rejected', reason: 'unknown' });
  });
});
