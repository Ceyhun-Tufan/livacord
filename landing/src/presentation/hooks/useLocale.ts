import { useCallback, useEffect, useState } from 'react';
import type { LocaleCode, SeoMeta } from '@domain/entities/LandingContent';
import { appContainer } from '@infrastructure/di/container';

export function useLocale() {
  const [locale, setLocale] = useState<LocaleCode>(() =>
    appContainer.switchLocaleUseCase.getInitialLocale(),
  );

  const switchLocale = useCallback((next: LocaleCode) => {
    setLocale(appContainer.switchLocaleUseCase.switchTo(next));
  }, []);

  return { locale, switchLocale };
}

export function useDocumentSeo(locale: LocaleCode, seo: SeoMeta) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
  }, [locale, seo.description, seo.title]);
}
