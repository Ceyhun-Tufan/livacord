import { type ReactNode, useCallback, useEffect, useState } from 'react';
import { ChevronRight, Menu, PanelRightOpen, X } from 'lucide-react';
import { Button } from 'truncgil-uxigl/core';
import { useTranslation } from '@presentation/hooks/useTranslation';
import { useWorkspaceContext } from '@presentation/hooks/useWorkspaceContext';

export interface WorkspaceShellProps {
  readonly rail?: ReactNode;
  readonly sidebarHeader?: ReactNode;
  readonly sidebar: ReactNode;
  readonly sidebarFooter?: ReactNode;
  readonly header?: ReactNode;
  readonly stage: ReactNode;
  readonly controlBar?: ReactNode;
  readonly drawerHeader?: ReactNode;
  readonly drawer?: ReactNode;
  readonly drawerFooter?: ReactNode;
  readonly isDrawerOpen?: boolean;
  readonly onToggleDrawer?: () => void;
  readonly isMobileSidebarOpen?: boolean;
  readonly onMobileSidebarOpenChange?: (open: boolean) => void;
  readonly isEmbedded?: boolean;
  readonly className?: string;
}

const OVERLAY_DRAWER_BREAKPOINT = 1024;

export function WorkspaceShell({
  rail,
  sidebarHeader,
  sidebar,
  sidebarFooter,
  header,
  stage,
  controlBar,
  drawerHeader,
  drawer,
  drawerFooter,
  isDrawerOpen = true,
  onToggleDrawer,
  isMobileSidebarOpen: controlledMobileSidebarOpen,
  onMobileSidebarOpenChange,
  isEmbedded = false,
  className,
}: WorkspaceShellProps) {
  const { t } = useTranslation();
  const workspace = useWorkspaceContext();
  const resolvedEmbedded = isEmbedded || workspace.isEmbedded;
  const resolvedRail = resolvedEmbedded ? undefined : rail;
  const resolvedSidebarFooter = resolvedEmbedded ? undefined : sidebarFooter;
  const [internalMobileSidebarOpen, setInternalMobileSidebarOpen] = useState(false);
  const isMobileSidebarControlled = controlledMobileSidebarOpen !== undefined;
  const isMobileSidebarOpen = controlledMobileSidebarOpen ?? internalMobileSidebarOpen;
  const setMobileSidebarOpen = useCallback(
    (next: boolean) => {
      if (!isMobileSidebarControlled) {
        setInternalMobileSidebarOpen(next);
      }
      onMobileSidebarOpenChange?.(next);
    },
    [isMobileSidebarControlled, onMobileSidebarOpenChange],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return;
      }
      if (isMobileSidebarOpen) {
        setMobileSidebarOpen(false);
        return;
      }
      if (
        drawer &&
        isDrawerOpen &&
        onToggleDrawer &&
        window.innerWidth <= OVERLAY_DRAWER_BREAKPOINT
      ) {
        onToggleDrawer();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isMobileSidebarOpen,
    setMobileSidebarOpen,
    drawer,
    isDrawerOpen,
    onToggleDrawer,
  ]);

  const shellClasses = ['lc-shell', resolvedEmbedded ? 'lc-shell--embedded' : '', className ?? '']
    .filter(Boolean)
    .join(' ');
  const sidebarClasses = [
    'lc-shell__sidebar',
    isMobileSidebarOpen ? 'lc-shell__sidebar--open' : '',
  ]
    .filter(Boolean)
    .join(' ');
  const drawerClasses = ['lc-shell__drawer', !isDrawerOpen ? 'lc-shell__drawer--closed' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={shellClasses} data-embedded={resolvedEmbedded ? 'true' : undefined}>
      {resolvedRail ? (
        <nav className="lc-shell__rail" aria-label={t('common.aria.workspaceRail')}>
          {resolvedRail}
        </nav>
      ) : null}

      {isMobileSidebarOpen ? (
        <div
          className="lc-shell__backdrop lc-shell__backdrop--sidebar"
          aria-hidden="true"
          onClick={() => setMobileSidebarOpen(false)}
        />
      ) : null}

      <aside className={sidebarClasses} aria-label={t('common.aria.sidebarNav')}>
        {sidebarHeader ? <div className="lc-shell__col-header">{sidebarHeader}</div> : null}
        <div className="lc-shell__sidebar-body">{sidebar}</div>
        {resolvedSidebarFooter ? (
          <div className="lc-shell__col-footer">{resolvedSidebarFooter}</div>
        ) : null}
      </aside>

      <div className="lc-shell__center">
        <header className="lc-shell__col-header lc-shell__header">
          <div className="lc-shell__header-left">
            <span className="lc-shell__mobile-trigger">
              <Button
                variant="glass"
                size="sm"
                pill
                iconOnly
                onClick={() => setMobileSidebarOpen(!isMobileSidebarOpen)}
                aria-label={
                  isMobileSidebarOpen ? t('common.actions.closeMenu') : t('common.actions.openMenu')
                }
                aria-expanded={isMobileSidebarOpen}
              >
                {isMobileSidebarOpen ? (
                  <X size={16} aria-hidden="true" />
                ) : (
                  <Menu size={16} aria-hidden="true" />
                )}
              </Button>
            </span>
            {header}
          </div>

          {drawer && !isDrawerOpen && onToggleDrawer ? (
            <div className="lc-shell__header-right">
              <Button
                variant="glass"
                size="sm"
                pill
                iconOnly
                onClick={onToggleDrawer}
                aria-label={t('common.actions.toggleDrawer')}
                aria-expanded={false}
              >
                <PanelRightOpen size={16} aria-hidden="true" />
              </Button>
            </div>
          ) : null}
        </header>

        <main className="lc-shell__stage" aria-label={t('common.aria.mainStage')}>
          {stage}
        </main>

        {controlBar ? (
          <footer className="lc-shell__control-wrap" aria-label={t('common.aria.controlBar')}>
            <div className="lc-shell__control-dock">{controlBar}</div>
          </footer>
        ) : null}
      </div>

      {drawer && isDrawerOpen && onToggleDrawer ? (
        <div
          className="lc-shell__backdrop lc-shell__backdrop--drawer"
          aria-hidden="true"
          onClick={onToggleDrawer}
        />
      ) : null}

      {drawer ? (
        <aside className={drawerClasses} aria-label={t('common.aria.rightDrawer')}>
          {drawerHeader || onToggleDrawer ? (
            <div className="lc-shell__col-header">
              {drawerHeader}
              {onToggleDrawer ? (
                <Button
                  variant="ghost"
                  size="xs"
                  pill
                  iconOnly
                  onClick={onToggleDrawer}
                  aria-label={t('common.actions.closeDrawer')}
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </Button>
              ) : null}
            </div>
          ) : null}
          <div className="lc-shell__drawer-body">{drawer}</div>
          {drawerFooter ? <div className="lc-shell__col-footer">{drawerFooter}</div> : null}
        </aside>
      ) : null}
    </div>
  );
}
