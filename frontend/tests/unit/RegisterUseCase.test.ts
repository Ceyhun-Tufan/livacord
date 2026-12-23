import { describe, expect, it, vi } from 'vitest';
import { RegisterUseCase } from '@application/useCases/RegisterUseCase';
import type { RegistrationInput } from '@domain/entities/RegistrationInput';
import { RegistrationError } from '@domain/entities/RegistrationError';
import type { UserSession } from '@domain/entities/UserSession';
import type { AuthAdapterPort } from '@domain/ports/AuthAdapterPort';

const INPUT: RegistrationInput = {
  displayName: 'Ahmet Yılmaz',
  email: 'ahmet@sirket.com',
  password: 'gizli-sifre',
  passwordConfirmation: 'gizli-sifre',
  hasAcceptedTerms: true,
};

const SESSION: UserSession = { userId: 'user_42', displayName: 'Ahmet Yılmaz', email: 'ahmet@sirket.com' };

function createAdapterMock(register: AuthAdapterPort['register']): AuthAdapterPort {
  return { signIn: vi.fn(), register: vi.fn(register) };
}

describe('RegisterUseCase', () => {
  it('returns the new session for a valid registration', async () => {
    const useCase = new RegisterUseCase(createAdapterMock(async () => SESSION));

    expect(await useCase.execute(INPUT)).toEqual({ status: 'success', session: SESSION });
  });

  it('normalizes the display name and email before registering', async () => {
    const adapter = createAdapterMock(async () => SESSION);

    await new RegisterUseCase(adapter).execute({
      ...INPUT,
      displayName: '  Ahmet   Yılmaz ',
      email: ' Ahmet@Sirket.COM ',
    });

    expect(adapter.register).toHaveBeenCalledWith({
      ...INPUT,
      displayName: 'Ahmet Yılmaz',
      email: 'ahmet@sirket.com',
    });
  });

  it('does not call the adapter when validation fails', async () => {
    const adapter = createAdapterMock(async () => SESSION);

    const result = await new RegisterUseCase(adapter).execute({ ...INPUT, hasAcceptedTerms: false });

    expect(result.status).toBe('invalid');
    expect(adapter.register).not.toHaveBeenCalled();
  });

  it('maps a RegistrationError to a rejected result with its code', async () => {
    const useCase = new RegisterUseCase(
      createAdapterMock(async () => {
        throw new RegistrationError('emailTaken');
      }),
    );

    expect(await useCase.execute(INPUT)).toEqual({ status: 'rejected', reason: 'emailTaken' });
  });

  it('maps unexpected errors to an unknown rejection', async () => {
    const useCase = new RegisterUseCase(
      createAdapterMock(async () => {
        throw new Error('network down');
      }),
    );

    expect(await useCase.execute(INPUT)).toEqual({ status: 'rejected', reason: 'unknown' });
  });
});
