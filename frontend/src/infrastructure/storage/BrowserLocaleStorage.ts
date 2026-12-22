import type { LocaleCode } from '@domain/entities/Preferences';
import type { LocaleStoragePort } from '@domain/ports/LocaleStoragePort';

const LOCALE_STORAGE_KEY = 'livacord_workspace_locale';

export class BrowserLocaleStorage implements LocaleStoragePort {
  getSavedLocale(): LocaleCode {
    if (typeof window === 'undefined') {
      return 'tr';
    }
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang === 'tr' || urlLang === 'en') {
      return urlLang;
    }
    try {
      const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (stored === 'tr' || stored === 'en') {
        return stored;
      }
    } catch {
      // Fall back to browser language when storage access is restricted (e.g. SecurityError).
    }
    return window.navigator.language.toLowerCase().startsWith('en') ? 'en' : 'tr';
  }

  saveLocale(locale: LocaleCode): void {
    if (typeof window === 'undefined') {
      return;
    }
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage write errors in restricted browsing contexts.
    }
  }
}
