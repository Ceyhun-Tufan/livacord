import { describe, expect, it, vi } from 'vitest';
import { SwitchLocaleUseCase } from '@application/useCases/SwitchLocaleUseCase';
import type { LocaleCode } from '@domain/entities/Preferences';
import type { LocaleStoragePort } from '@domain/ports/LocaleStoragePort';

function createStorageMock(saved: LocaleCode = 'tr'): LocaleStoragePort {
  return {
    getSavedLocale: vi.fn(() => saved),
    saveLocale: vi.fn(),
  };
}

describe('SwitchLocaleUseCase', () => {
  it('returns saved locale when no override is provided', () => {
    const storage = createStorageMock('en');
    const useCase = new SwitchLocaleUseCase(storage);

    expect(useCase.getInitialLocale()).toBe('en');
    expect(storage.getSavedLocale).toHaveBeenCalledTimes(1);
  });

  it('prefers explicit override over stored locale', () => {
    const storage = createStorageMock('en');
    const useCase = new SwitchLocaleUseCase(storage);

    expect(useCase.getInitialLocale('tr')).toBe('tr');
    expect(storage.getSavedLocale).not.toHaveBeenCalled();
  });

  it('switches to the specified locale and persists it', () => {
    const storage = createStorageMock('tr');
    const useCase = new SwitchLocaleUseCase(storage);

    expect(useCase.switchTo('en')).toBe('en');
    expect(storage.saveLocale).toHaveBeenCalledWith('en');
  });

  it('toggles between tr and en and persists the next locale', () => {
    const storage = createStorageMock('tr');
    const useCase = new SwitchLocaleUseCase(storage);

    expect(useCase.toggle('tr')).toBe('en');
    expect(storage.saveLocale).toHaveBeenLastCalledWith('en');

    expect(useCase.toggle('en')).toBe('tr');
    expect(storage.saveLocale).toHaveBeenLastCalledWith('tr');
  });
});
