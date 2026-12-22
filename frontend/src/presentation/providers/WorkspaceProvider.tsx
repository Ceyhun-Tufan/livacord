import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ThemeProvider, ToastProvider, useOptionalTheme } from 'truncgil-uxigl/core';
import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import type { LocaleCode, ThemeMode, ThemePreference } from '@domain/entities/Preferences';
import { appContainer } from '@infrastructure/di/container';
import { LIVACORD_PALETTE, LIVACORD_PALETTE_ID } from '@infrastructure/theme/livacordPalette';
import { WorkspaceContext, type WorkspaceContextValue } from './WorkspaceContext';

export interface WorkspaceProviderProps {
  readonly children: ReactNode;
  readonly defaultTheme?: ThemePreference;
  readonly defaultLocale?: LocaleCode;
  readonly livekitUrl?: string;
  readonly apiBaseUrl?: string;
}

function resolveThemePreference(preference?: ThemePreference): ThemeMode | undefined {
  if (!preference || preference === 'auto') {
    return undefined;
  }
  return preference;
}

function WorkspaceStateBridge({
  children,
  defaultTheme,
  defaultLocale,
  livekitUrl,
  apiBaseUrl,
}: WorkspaceProviderProps) {
  const uxiglTheme = useOptionalTheme();
  const uxiRef = useRef(uxiglTheme);
  uxiRef.current = uxiglTheme;

  const [theme, setThemeState] = useState<ThemeMode>(() =>
    appContainer.toggleThemeUseCase.getInitialTheme(resolveThemePreference(defaultTheme)),
  );
  const [locale, setLocaleState] = useState<LocaleCode>(() =>
    appContainer.switchLocaleUseCase.getInitialLocale(defaultLocale),
  );

  useEffect(() => {
    const resolved = resolveThemePreference(defaultTheme);
    if (resolved) {
      setThemeState(resolved);
    }
  }, [defaultTheme]);

  useEffect(() => {
    if (defaultLocale) {
      setLocaleState(defaultLocale);
    }
  }, [defaultLocale]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0A0D16' : '#F3F6FC');
    }
    if (uxiRef.current && uxiRef.current.resolvedMode !== theme) {
      uxiRef.current.setMode(theme);
    }
  }, [theme]);

  const dictionary = useMemo(
    () => appContainer.translationRepository.getDictionary(locale),
    [locale],
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = dictionary['common.pageTitle'];
  }, [locale, dictionary]);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(appContainer.toggleThemeUseCase.setTheme(next));
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => appContainer.toggleThemeUseCase.toggle(prev));
  }, []);

  const switchLocale = useCallback((next: LocaleCode) => {
    setLocaleState(appContainer.switchLocaleUseCase.switchTo(next));
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => appContainer.switchLocaleUseCase.toggle(prev));
  }, []);

  const t = useCallback((key: TranslationKey) => dictionary[key], [dictionary]);

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      theme,
      toggleTheme,
      setTheme,
      locale,
      switchLocale,
      toggleLocale,
      dictionary,
      t,
      livekitUrl,
      apiBaseUrl,
    }),
    [
      theme,
      toggleTheme,
      setTheme,
      locale,
      switchLocale,
      toggleLocale,
      dictionary,
      t,
      livekitUrl,
      apiBaseUrl,
    ],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function WorkspaceProvider({
  children,
  defaultTheme,
  defaultLocale,
  livekitUrl,
  apiBaseUrl,
}: WorkspaceProviderProps) {
  const [initialMode] = useState<ThemeMode>(() =>
    appContainer.toggleThemeUseCase.getInitialTheme(resolveThemePreference(defaultTheme)),
  );

  return (
    <ThemeProvider
      defaultMode={initialMode}
      defaultPalette={LIVACORD_PALETTE_ID}
      extraPalettes={[LIVACORD_PALETTE]}
      initialPreferences={{
        radiusScale: 'pill',
        webglEnabled: false,
        glassIntensity: 0.85,
        reducedMotion: false,
      }}
    >
      <ToastProvider>
        <WorkspaceStateBridge
          defaultTheme={defaultTheme}
          defaultLocale={defaultLocale}
          livekitUrl={livekitUrl}
          apiBaseUrl={apiBaseUrl}
        >
          {children}
        </WorkspaceStateBridge>
      </ToastProvider>
    </ThemeProvider>
  );
}
