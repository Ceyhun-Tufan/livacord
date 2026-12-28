import { type ReactNode, useContext, useState } from 'react';
import { ThemeProvider, ToastProvider } from 'truncgil-uxigl/core';
import type { LocaleCode, ThemeMode, ThemePreference } from '@domain/entities/Preferences';
import type { HostAuthBridgePort } from '@domain/ports/HostAuthBridgePort';
import { resolveEmbeddedTheme } from '@domain/utils/resolveEmbeddedTheme';
import { type AppContainer, appContainer } from '@infrastructure/di/container';
import { LIVACORD_PALETTE, LIVACORD_PALETTE_ID } from '@infrastructure/theme/livacordPalette';
import { detectSystemPrefersDark } from '@presentation/hooks/useSystemPrefersDark';
import {
  resolveExplicitTheme,
  useWorkspaceBridgeState,
  type WorkspaceBridgeParams,
} from './useWorkspaceBridgeState';
import { WorkspaceContext } from './WorkspaceContext';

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

interface WorkspaceStateBridgeProps extends WorkspaceBridgeParams {
  readonly children: ReactNode;
}

function WorkspaceStateBridge({ children, ...params }: WorkspaceStateBridgeProps) {
  const value = useWorkspaceBridgeState(params);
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
      preferredLocale={locale ?? defaultLocale}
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
