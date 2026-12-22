import { describe, expect, it, vi } from 'vitest';
import { ToggleThemeUseCase } from '@application/useCases/ToggleThemeUseCase';
import type { ThemeMode } from '@domain/entities/Preferences';
import type { ThemeStoragePort } from '@domain/ports/ThemeStoragePort';

function createStorageMock(saved: ThemeMode = 'dark'): ThemeStoragePort {
  return {
    getSavedTheme: vi.fn(() => saved),
    saveTheme: vi.fn(),
  };
}

describe('ToggleThemeUseCase', () => {
  it('returns saved theme when no override is supplied', () => {
    const storage = createStorageMock('light');
    const useCase = new ToggleThemeUseCase(storage);

    expect(useCase.getInitialTheme()).toBe('light');
    expect(storage.getSavedTheme).toHaveBeenCalledTimes(1);
  });

  it('prefers explicit override over stored theme', () => {
    const storage = createStorageMock('light');
    const useCase = new ToggleThemeUseCase(storage);

    expect(useCase.getInitialTheme('dark')).toBe('dark');
    expect(storage.getSavedTheme).not.toHaveBeenCalled();
  });

  it('persists explicit theme via setTheme', () => {
    const storage = createStorageMock('dark');
    const useCase = new ToggleThemeUseCase(storage);

    expect(useCase.setTheme('light')).toBe('light');
    expect(storage.saveTheme).toHaveBeenCalledWith('light');
  });

  it('toggles between dark and light and persists the next mode', () => {
    const storage = createStorageMock('dark');
    const useCase = new ToggleThemeUseCase(storage);

    expect(useCase.toggle('dark')).toBe('light');
    expect(storage.saveTheme).toHaveBeenLastCalledWith('light');

    expect(useCase.toggle('light')).toBe('dark');
    expect(storage.saveTheme).toHaveBeenLastCalledWith('dark');
  });
});
