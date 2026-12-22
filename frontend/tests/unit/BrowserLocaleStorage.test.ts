import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BrowserLocaleStorage } from '@infrastructure/storage/BrowserLocaleStorage';

const STORAGE_KEY = 'livacord_workspace_locale';

function setNavigatorLanguage(lang: string) {
  Object.defineProperty(window.navigator, 'language', {
    writable: true,
    configurable: true,
    value: lang,
  });
}

describe('BrowserLocaleStorage', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, '', '/');
    setNavigatorLanguage('tr-TR');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('prioritizes valid ?lang query parameter over stored value', () => {
    const storage = new BrowserLocaleStorage();
    window.localStorage.setItem(STORAGE_KEY, 'tr');
    window.history.replaceState({}, '', '/?lang=en');

    expect(storage.getSavedLocale()).toBe('en');
  });

  it('returns stored locale when query parameter is absent or invalid', () => {
    const storage = new BrowserLocaleStorage();
    window.history.replaceState({}, '', '/?lang=fr');
    window.localStorage.setItem(STORAGE_KEY, 'en');

    expect(storage.getSavedLocale()).toBe('en');
  });

  it('falls back to navigator.language when storage has no valid locale', () => {
    const storage = new BrowserLocaleStorage();

    setNavigatorLanguage('en-US');
    expect(storage.getSavedLocale()).toBe('en');

    setNavigatorLanguage('tr-TR');
    expect(storage.getSavedLocale()).toBe('tr');
  });

  it('persists locale choice to localStorage', () => {
    const storage = new BrowserLocaleStorage();
    storage.saveLocale('en');

    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('en');
  });

  it('handles localStorage SecurityError gracefully on read and write', () => {
    const storage = new BrowserLocaleStorage();
    const securityError = new DOMException('Blocked', 'SecurityError');

    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw securityError;
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw securityError;
    });

    setNavigatorLanguage('en-GB');
    expect(storage.getSavedLocale()).toBe('en');
    expect(() => storage.saveLocale('tr')).not.toThrow();
  });
});
