import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToast } from 'truncgil-uxigl/core';
import { HostPortalHeader } from '@presentation/features/embedded/components/HostPortalHeader';
import { HostPortalSidebar } from '@presentation/features/embedded/components/HostPortalSidebar';
import {
  HOST_PORTAL_DEMO_TOKEN,
  HOST_PORTAL_DEMO_USER,
  type HostPortalNavItem,
  type HostPortalSectionId,
} from '@presentation/features/embedded/mocks/hostPortalFixtures';
import { useLocale } from '@presentation/hooks/useLocale';
import { useTheme } from '@presentation/hooks/useTheme';
import { useTranslation } from '@presentation/hooks/useTranslation';
import { useWorkspaceContext } from '@presentation/hooks/useWorkspaceContext';
import { HostAuthAdapter, LiveKitWorkspace, WorkspaceProvider } from '../../sdk';

export interface EmbeddedPreviewPageProps {
  readonly onOpenStandalone: () => void;
}

/**
 * Host Portal Preview Shell (Mockup 04, FR-10).
 * Demonstrates embedding `<WorkspaceProvider>` + `<LiveKitWorkspace theme="auto" />`
 * natively inside a host React portal with shared RBAC identity, theme, and locale.
 */
export function EmbeddedPreviewPage({ onOpenStandalone }: EmbeddedPreviewPageProps) {
  const { theme } = useTheme();
  const { locale } = useLocale();
  const { t } = useTranslation();
  const { livekitUrl, apiBaseUrl } = useWorkspaceContext();
  const { notify } = useToast();
  const [activeSection, setActiveSection] = useState<HostPortalSectionId>('rooms');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const hostAuthAdapter = useMemo(
    () =>
      new HostAuthAdapter({
        user: {
          ...HOST_PORTAL_DEMO_USER,
          rbacScope: t('embedded.topbar.defaultScope'),
        },
        getAccessToken: async () => HOST_PORTAL_DEMO_TOKEN,
      }),
    [t],
  );

  const handleSelectSection = useCallback(
    (item: HostPortalNavItem) => {
      setIsMobileMenuOpen(false);
      if (item.id === 'rooms') {
        setActiveSection('rooms');
        return;
      }
      notify({
        title: t('embedded.portal.navToastTitle'),
        description: t('embedded.portal.navToastMessage', { section: t(item.labelKey) }),
        tone: 'info',
      });
    },
    [notify, t],
  );

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <div className="lc-host-portal" data-host-portal="true">
      <HostPortalSidebar
        hostUser={HOST_PORTAL_DEMO_USER}
        activeSection={activeSection}
        isMobileOpen={isMobileMenuOpen}
        onSelectSection={handleSelectSection}
        onCloseMobile={closeMobileMenu}
      />

      <div className="lc-host-portal__main">
        <HostPortalHeader
          hostUser={HOST_PORTAL_DEMO_USER}
          isMobileMenuOpen={isMobileMenuOpen}
          onToggleMobileMenu={toggleMobileMenu}
          onOpenStandalone={onOpenStandalone}
        />

        <div className="lc-host-portal__content">
          <WorkspaceProvider
            livekitUrl={livekitUrl}
            apiBaseUrl={apiBaseUrl}
            authAdapter={hostAuthAdapter}
            locale={locale}
            defaultTheme={theme}
            isEmbedded
          >
            <LiveKitWorkspace theme="auto" />
          </WorkspaceProvider>
        </div>
      </div>
    </div>
  );
}
