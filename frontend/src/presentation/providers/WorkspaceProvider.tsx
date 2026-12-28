import {
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ThemeProvider, ToastProvider, useOptionalTheme } from 'truncgil-uxigl/core';
import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import type { LocaleCode, ThemeMode, ThemePreference } from '@domain/entities/Preferences';
import type { HostAuthBridgePort } from '@domain/ports/HostAuthBridgePort';
import { resolveEmbeddedTheme } from '@domain/utils/resolveEmbeddedTheme';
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
  readonly locale?: LocaleCode;
  readonly livekitUrl?: string;
  readonly apiBaseUrl?: string;
  readonly authAdapter?: HostAuthBridgePort;
  readonly isEmbedded?: boolean;
  readonly container?: AppContainer;
}

interface WorkspaceStateBridgeProps extends WorkspaceProviderProps {
  readonly initialTheme: ThemeMode;
  readonly resolvedContainer: AppContainer;
  readonly resolvedEmbedded: boolean;
  readonly parentContext: WorkspaceContextValue | null;
}

function resolveExplicitTheme(preference?: ThemePreference): ThemeMode | undefined {
  if (!preference || preference === 'auto') {
    return undefined;
  }
  return preference;
}

function detectSystemPrefersDark(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function WorkspaceStateBridge({
  children,
  defaultTheme,
  defaultLocale,
  locale: localeProp,
  livekitUrl,
  apiBaseUrl,
  authAdapter,
  initialTheme,
  resolvedContainer,
  resolvedEmbedded,
  parentContext,
}: WorkspaceStateBridgeProps) {
  const uxiglTheme = useOptionalTheme();
  const uxiRef = useRef(uxiglTheme);
  uxiRef.current = uxiglTheme;
  const preferredLocale = localeProp ?? defaultLocale;

  const [theme, setThemeState] = useState<ThemeMode>(initialTheme);
  const [locale, setLocaleState] = useState<LocaleCode>(() =>
    resolvedContainer.switchLocaleUseCase.getInitialLocale(
      preferredLocale ?? parentContext?.locale,
    ),
  );

  useEffect(() => {
    const resolved = resolveExplicitTheme(defaultTheme);
    if (resolved) {
      setThemeState(resolved);
      return;
    }
    if (resolvedEmbedded && parentContext) {
      setThemeState(parentContext.theme);
    }
  }, [defaultTheme, resolvedEmbedded, parentContext]);

  useEffect(() => {
    if (!resolvedEmbedded || resolveExplicitTheme(defaultTheme) || parentContext) {
      return;
    }
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      setThemeState(resolveEmbeddedTheme('auto', undefined, event.matches));
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, [resolvedEmbedded, defaultTheme, parentContext]);

  useEffect(() => {
    if (preferredLocale) {
      setLocaleState(preferredLocale);
      return;
    }
    if (resolvedEmbedded && parentContext) {
      setLocaleState(parentContext.locale);
    }
  }, [preferredLocale, resolvedEmbedded, parentContext]);

  useEffect(() => {
    if (!resolvedEmbedded || !parentContext) {
      document.documentElement.setAttribute('data-theme', theme);
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'dark' ? '#0A0D16' : '#F3F6FC');
      }
    }
    if (uxiRef.current && uxiRef.current.resolvedMode !== theme) {
      uxiRef.current.setMode(theme);
    }
  }, [theme, resolvedEmbedded, parentContext]);

  const dictionary = useMemo(
    () => resolvedContainer.translationRepository.getDictionary(locale),
    [resolvedContainer, locale],
  );

  useEffect(() => {
    if (resolvedEmbedded && parentContext) {
      return;
    }
    document.documentElement.lang = locale;
    document.title = dictionary['common.pageTitle'];
  }, [locale, dictionary, resolvedEmbedded, parentContext]);

  const setTheme = useCallback(
    (next: ThemeMode) => {
      if (resolvedEmbedded) {
        setThemeState(next);
        return;
      }
      setThemeState(resolvedContainer.toggleThemeUseCase.setTheme(next));
    },
    [resolvedContainer, resolvedEmbedded],
  );

  const toggleTheme = useCallback(() => {
    setThemeState((prev) =>
      resolvedEmbedded
        ? prev === 'dark'
          ? 'light'
          : 'dark'
        : resolvedContainer.toggleThemeUseCase.toggle(prev),
    );
  }, [resolvedContainer, resolvedEmbedded]);

  const switchLocale = useCallback(
    (next: LocaleCode) => {
      if (resolvedEmbedded) {
        setLocaleState(next);
        return;
      }
      setLocaleState(resolvedContainer.switchLocaleUseCase.switchTo(next));
    },
    [resolvedContainer, resolvedEmbedded],
  );

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) =>
      resolvedEmbedded
        ? prev === 'tr'
          ? 'en'
          : 'tr'
        : resolvedContainer.switchLocaleUseCase.toggle(prev),
    );
  }, [resolvedContainer, resolvedEmbedded]);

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
      isEmbedded: resolvedEmbedded,
      hostUser: authAdapter?.user,
      authAdapter,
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
      resolvedEmbedded,
      authAdapter,
      resolvedContainer,
    ],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function WorkspaceProvider({
  children,
  defaultTheme,
  defaultLocale,
  locale,
  livekitUrl,
  apiBaseUrl,
  authAdapter,
  isEmbedded,
  container,
}: WorkspaceProviderProps) {
  const parentContext = useContext(WorkspaceContext);
  const resolvedContainer = container ?? parentContext?.container ?? appContainer;
  const resolvedEmbedded = isEmbedded ?? Boolean(authAdapter);
  const [initialTheme] = useState<ThemeMode>(() => {
    if (resolvedEmbedded) {
      return resolveEmbeddedTheme(
        defaultTheme ?? 'auto',
        parentContext?.theme,
        detectSystemPrefersDark(),
      );
    }
    return resolvedContainer.toggleThemeUseCase.getInitialTheme(resolveExplicitTheme(defaultTheme));
  });

  const bridge = (
    <WorkspaceStateBridge
      defaultTheme={defaultTheme}
      defaultLocale={defaultLocale}
      locale={locale}
      livekitUrl={livekitUrl}
      apiBaseUrl={apiBaseUrl}
      authAdapter={authAdapter}
      initialTheme={initialTheme}
      resolvedContainer={resolvedContainer}
      resolvedEmbedded={resolvedEmbedded}
      parentContext={parentContext}
    >
      {children}
    </WorkspaceStateBridge>
  );

  if (parentContext && resolvedEmbedded) {
    return bridge;
  }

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
      <ToastProvider>{bridge}</ToastProvider>
    </ThemeProvider>
  );
}
