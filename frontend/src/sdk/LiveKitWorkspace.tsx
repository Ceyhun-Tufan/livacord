import { useCallback, useEffect, useMemo, useState } from 'react';
import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import { resolveEmbeddedTheme } from '@domain/utils/resolveEmbeddedTheme';
import {
  interpolateMessage,
  type TranslationParams,
} from '@infrastructure/i18n/interpolateMessage';
import { EmbeddedWorkspaceTopbar } from '@presentation/features/embedded/components/EmbeddedWorkspaceTopbar';
import { useWorkspaceContext } from '@presentation/hooks/useWorkspaceContext';
import { WorkspacePage } from '@presentation/pages/WorkspacePage';
import { WorkspaceContext, type WorkspaceContextValue } from '@presentation/providers/WorkspaceContext';
import type { LiveKitWorkspaceProps } from './sdkTypes';

function useSystemPrefersDark(): boolean {
  const [prefersDark, setPrefersDark] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return true;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => setPrefersDark(event.matches);
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  return prefersDark;
}

/**
 * Native React embeddable Livacord workspace (FR-10, Mockup 04).
 * Renders directly inside a host React portal with zero framing overhead,
 * inheriting host theme (`theme="auto"`), locale, and RBAC identity.
 */
export function LiveKitWorkspace({
  theme = 'auto',
  locale,
  showBrandBar = true,
  rbacScope,
  className,
}: LiveKitWorkspaceProps) {
  const parent = useWorkspaceContext();
  const systemPrefersDark = useSystemPrefersDark();
  const resolvedTheme = resolveEmbeddedTheme(theme, parent.theme, systemPrefersDark);
  const resolvedLocale = locale ?? parent.locale;

  const dictionary = useMemo(
    () =>
      resolvedLocale === parent.locale
        ? parent.dictionary
        : parent.container.translationRepository.getDictionary(resolvedLocale),
    [resolvedLocale, parent.locale, parent.dictionary, parent.container],
  );

  const t = useCallback(
    (key: TranslationKey, params?: TranslationParams) =>
      interpolateMessage(dictionary[key], params),
    [dictionary],
  );

  const embeddedContext = useMemo<WorkspaceContextValue>(
    () => ({
      ...parent,
      theme: resolvedTheme,
      locale: resolvedLocale,
      dictionary,
      t,
      isEmbedded: true,
    }),
    [parent, resolvedTheme, resolvedLocale, dictionary, t],
  );

  const rootClasses = ['lc-sdk-workspace', className ?? ''].filter(Boolean).join(' ');

  return (
    <WorkspaceContext.Provider value={embeddedContext}>
      <section
        className={rootClasses}
        data-theme={resolvedTheme}
        data-embedded-sdk="true"
        style={{ colorScheme: resolvedTheme }}
        aria-label={t('embedded.portal.ariaWorkspaceHost')}
      >
        {showBrandBar ? (
          <EmbeddedWorkspaceTopbar rbacScope={rbacScope ?? parent.hostUser?.rbacScope} />
        ) : null}
        <div className="lc-sdk-workspace__body">
          <WorkspacePage />
        </div>
      </section>
    </WorkspaceContext.Provider>
  );
}
