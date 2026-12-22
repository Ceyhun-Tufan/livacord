import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BrowserThemeStorage } from '@infrastructure/storage/BrowserThemeStorage';

const STORAGE_KEY = 'livacord_workspace_theme';

function mockMatchMedia(prefersLight: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockReturnValue({ matches: prefersLight }),
  });
}

describe('BrowserThemeStorage', () => {
  beforeEach(() => {
    window.localStorage.clear();
    mockMatchMedia(false);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns stored dark or light theme when valid', () => {
    const storage = new BrowserThemeStorage();

    window.localStorage.setItem(STORAGE_KEY, 'light');
    expect(storage.getSavedTheme()).toBe('light');

    window.localStorage.setItem(STORAGE_KEY, 'dark');
    expect(storage.getSavedTheme()).toBe('dark');
  });

  it('falls back to matchMedia when storage is empty or invalid', () => {
    const storage = new BrowserThemeStorage();

    window.localStorage.setItem(STORAGE_KEY, 'invalid-mode');
    mockMatchMedia(true);
    expect(storage.getSavedTheme()).toBe('light');

    mockMatchMedia(false);
    expect(storage.getSavedTheme()).toBe('dark');
  });

  it('persists theme choice to localStorage', () => {
    const storage = new BrowserThemeStorage();
    storage.saveTheme('light');

    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('light');
  });

  it('handles localStorage SecurityError gracefully on read and write', () => {
    const storage = new BrowserThemeStorage();
    const securityError = new DOMException('Blocked', 'SecurityError');

    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw securityError;
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw securityError;
    });

    mockMatchMedia(true);
    expect(storage.getSavedTheme()).toBe('light');
    expect(() => storage.saveTheme('dark')).not.toThrow();
  });
});
