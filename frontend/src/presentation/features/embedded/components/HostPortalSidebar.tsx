import {
  BarChart3,
  Box,
  CheckSquare,
  ChevronsUpDown,
  FolderKanban,
  Home,
  Radio,
} from 'lucide-react';
import { Avatar, Badge } from 'truncgil-uxigl/core';
import type { HostSession } from '@domain/entities/HostSession';
import { useTranslation } from '@presentation/hooks/useTranslation';
import {
  HOST_PORTAL_NAV_ITEMS,
  type HostPortalNavItem,
  type HostPortalSectionId,
} from '../mocks/hostPortalFixtures';

export interface HostPortalSidebarProps {
  readonly hostUser: HostSession;
  readonly activeSection: HostPortalSectionId;
  readonly isMobileOpen: boolean;
  readonly onSelectSection: (item: HostPortalNavItem) => void;
  readonly onCloseMobile: () => void;
}

function renderSectionIcon(id: HostPortalSectionId) {
  switch (id) {
    case 'dashboard':
      return <Home size={16} aria-hidden="true" />;
    case 'projects':
      return <FolderKanban size={16} aria-hidden="true" />;
    case 'tasks':
      return <CheckSquare size={16} aria-hidden="true" />;
    case 'rooms':
      return <Radio size={16} aria-hidden="true" />;
    case 'reports':
      return <BarChart3 size={16} aria-hidden="true" />;
  }
}

export function HostPortalSidebar({
  hostUser,
  activeSection,
  isMobileOpen,
  onSelectSection,
  onCloseMobile,
}: HostPortalSidebarProps) {
  const { t } = useTranslation();
  const sidebarClasses = ['lc-host-sidebar', isMobileOpen ? 'lc-host-sidebar--open' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <>
      {isMobileOpen ? (
        <div
          className="lc-host-portal__backdrop"
          aria-hidden="true"
          onClick={onCloseMobile}
        />
      ) : null}

      <aside className={sidebarClasses} aria-label={t('embedded.portal.ariaSidebar')}>
        <div className="lc-host-sidebar__brand">
          <span className="lc-host-sidebar__logo" aria-hidden="true">
            <Box size={18} />
          </span>
          <span className="lc-host-sidebar__title">{t('embedded.portal.brandTitle')}</span>
        </div>

        <nav className="lc-host-sidebar__nav" aria-label={t('embedded.portal.ariaSidebar')}>
          {HOST_PORTAL_NAV_ITEMS.map((item) => {
            const isActive = item.id === activeSection;
            const itemClasses = [
              'lc-host-nav-item',
              isActive ? 'lc-host-nav-item--active' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <button
                key={item.id}
                type="button"
                className={itemClasses}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelectSection(item)}
              >
                <span className="lc-host-nav-item__lead">
                  {renderSectionIcon(item.id)}
                  <span>{t(item.labelKey)}</span>
                </span>
                {item.isLive ? (
                  <Badge tone="success" variant="tonal" size="xs" pill>
                    {t('embedded.portal.nav.live')}
                  </Badge>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="lc-host-sidebar__footer">
          <div className="lc-host-user-card">
            <Avatar name={hostUser.displayName} alt={hostUser.displayName} size="sm" status="online" />
            <span className="lc-host-user-card__name">{hostUser.displayName}</span>
            <ChevronsUpDown size={14} className="lc-host-user-card__chevron" aria-hidden="true" />
          </div>
        </div>
      </aside>
    </>
  );
}
