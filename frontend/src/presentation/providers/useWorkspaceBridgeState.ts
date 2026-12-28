import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useOptionalTheme } from 'truncgil-uxigl/core';
import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import type { LocaleCode, ThemeMode, ThemePreference } from '@domain/entities/Preferences';
import type { HostAuthBridgePort } from '@domain/ports/HostAuthBridgePort';
import { resolveEmbeddedTheme } from '@domain/utils/resolveEmbeddedTheme';
import type { AppContainer } from '@infrastructure/di/container';
import {
  interpolateMessage,
  type TranslationParams,
} from '@infrastructure/i18n/interpolateMessage';
import { useSystemPrefersDark } from '@presentation/hooks/useSystemPrefersDark';
import type { WorkspaceContextValue } from './WorkspaceContext';

export interface WorkspaceBridgeParams {
  readonly defaultTheme?: ThemePreference;
  readonly preferredLocale?: LocaleCode;
  readonly livekitUrl?: string;
  readonly apiBaseUrl?: string;
  readonly authAdapter?: HostAuthBridgePort;
  readonly initialTheme: ThemeMode;
  readonly resolvedContainer: AppContainer;
  readonly resolvedEmbedded: boolean;
  readonly parentContext: WorkspaceContextValue | null;
}

export function resolveExplicitTheme(preference?: ThemePreference): ThemeMode | undefined {
  if (!preference || preference === 'auto') {
    return undefined;
  }
  return preference;
}

export function useWorkspaceBridgeState({
  defaultTheme,
  preferredLocale,
  livekitUrl,
  apiBaseUrl,
  authAdapter,
  initialTheme,
  resolvedContainer,
  resolvedEmbedded,
  parentContext,
}: WorkspaceBridgeParams): WorkspaceContextValue {
  const uxiglTheme = useOptionalTheme();
  const uxiRef = useRef(uxiglTheme);
  uxiRef.current = uxiglTheme;
  const systemPrefersDark = useSystemPrefersDark();

  const [theme, setThemeState] = useState<ThemeMode>(initialTheme);
  const [locale, setLocaleState] = useState<LocaleCode>(() =>
    resolvedContainer.switchLocaleUseCase.getInitialLocale(
      preferredLocale ?? parentContext?.locale,
    ),
  );

  useEffect(() => {
    const explicit = resolveExplicitTheme(defaultTheme);
    if (explicit) {
      setThemeState(explicit);
      return;
    }
    if (resolvedEmbedded) {
      setThemeState(resolveEmbeddedTheme('auto', parentContext?.theme, systemPrefersDark));
    }
  }, [defaultTheme, resolvedEmbedded, parentContext, systemPrefersDark]);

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
      setThemeState(
        resolvedEmbedded ? next : resolvedContainer.toggleThemeUseCase.setTheme(next),
      );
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
      setLocaleState(
        resolvedEmbedded ? next : resolvedContainer.switchLocaleUseCase.switchTo(next),
      );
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

  return useMemo<WorkspaceContextValue>(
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
}
