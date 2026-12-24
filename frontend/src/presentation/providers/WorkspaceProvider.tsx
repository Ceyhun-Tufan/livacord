import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ThemeProvider, ToastProvider, useOptionalTheme } from 'truncgil-uxigl/core';
import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import type { LocaleCode, ThemeMode, ThemePreference } from '@domain/entities/Preferences';
import { type AppContainer, appContainer } from '@infrastructure/di/container';
import {
  interpolateMessage,
  type TranslationParams,
} from '@infrastructure/i18n/interpolateMessage';
import { LIVACORD_PALETTE, LIVACORD_PALETTE_ID } from '@infrastructure/theme/livacordPalette';
import { WorkspaceContext, type WorkspaceContextValue } from './WorkspaceContext';

export interface WorkspaceProviderProps {
  readonly children: ReactNode;
  readonly defaultTheme?: ThemePreference;
  readonly defaultLocale?: LocaleCode;
  readonly livekitUrl?: string;
  readonly apiBaseUrl?: string;
  readonly container?: AppContainer;
}

interface WorkspaceStateBridgeProps extends WorkspaceProviderProps {
  readonly initialTheme: ThemeMode;
  readonly resolvedContainer: AppContainer;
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
  initialTheme,
  resolvedContainer,
}: WorkspaceStateBridgeProps) {
  const uxiglTheme = useOptionalTheme();
  const uxiRef = useRef(uxiglTheme);
  uxiRef.current = uxiglTheme;

  const [theme, setThemeState] = useState<ThemeMode>(initialTheme);
  const [locale, setLocaleState] = useState<LocaleCode>(() =>
    resolvedContainer.switchLocaleUseCase.getInitialLocale(defaultLocale),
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
    () => resolvedContainer.translationRepository.getDictionary(locale),
    [resolvedContainer, locale],
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = dictionary['common.pageTitle'];
  }, [locale, dictionary]);

  const setTheme = useCallback(
    (next: ThemeMode) => {
      setThemeState(resolvedContainer.toggleThemeUseCase.setTheme(next));
    },
    [resolvedContainer],
  );

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => resolvedContainer.toggleThemeUseCase.toggle(prev));
  }, [resolvedContainer]);

  const switchLocale = useCallback(
    (next: LocaleCode) => {
      setLocaleState(resolvedContainer.switchLocaleUseCase.switchTo(next));
    },
    [resolvedContainer],
  );

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => resolvedContainer.switchLocaleUseCase.toggle(prev));
  }, [resolvedContainer]);

  const t = useCallback(
    (key: TranslationKey, params?: TranslationParams) =>
      interpolateMessage(dictionary[key], params),
    [dictionary],
  );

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
      container: resolvedContainer,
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
      resolvedContainer,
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
  container,
}: WorkspaceProviderProps) {
  const resolvedContainer = container ?? appContainer;
  const [initialTheme] = useState<ThemeMode>(() =>
    resolvedContainer.toggleThemeUseCase.getInitialTheme(resolveThemePreference(defaultTheme)),
  );

  return (
    <ThemeProvider
      defaultMode={initialTheme}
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
          initialTheme={initialTheme}
          resolvedContainer={resolvedContainer}
        >
          {children}
        </WorkspaceStateBridge>
      </ToastProvider>
    </ThemeProvider>
  );
}
