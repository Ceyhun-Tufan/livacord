import type { LocaleCode } from '@domain/entities/LandingContent';
import type { LocaleStoragePort } from '@domain/ports/LocaleStoragePort';

const LOCALE_STORAGE_KEY = 'livacord_landing_locale';

export class BrowserLocaleStorage implements LocaleStoragePort {
  getSavedLocale(): LocaleCode {
    if (typeof window === 'undefined') {
      return 'tr';
    }
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang === 'tr' || urlLang === 'en') {
      return urlLang;
    }
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === 'tr' || stored === 'en') {
      return stored;
    }
    return window.navigator.language.toLowerCase().startsWith('en') ? 'en' : 'tr';
  }

  saveLocale(locale: LocaleCode): void {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    }
  }
}
