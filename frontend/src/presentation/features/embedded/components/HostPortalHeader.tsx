import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Avatar, Button } from 'truncgil-uxigl/core';
import type { HostSession } from '@domain/entities/HostSession';
import { LocaleToggle, ThemeToggle } from '@presentation/components/common';
import { useTranslation } from '@presentation/hooks/useTranslation';

export interface HostPortalHeaderProps {
  readonly hostUser: HostSession;
  readonly isMobileMenuOpen: boolean;
  readonly onToggleMobileMenu: () => void;
  readonly onOpenStandalone: () => void;
}

export function HostPortalHeader({
  hostUser,
  isMobileMenuOpen,
  onToggleMobileMenu,
  onOpenStandalone,
}: HostPortalHeaderProps) {
  const { t } = useTranslation();
  const roleLabel =
    hostUser.role === 'admin'
      ? t('embedded.portal.roleAdmin')
      : hostUser.role === 'mentor'
        ? t('embedded.portal.roleMentor')
        : t('embedded.portal.roleIntern');

  return (
    <header className="lc-host-header">
      <div className="lc-host-header__left">
        <span className="lc-host-header__menu-trigger">
          <Button
            variant="glass"
            size="xs"
            pill
            iconOnly
            onClick={onToggleMobileMenu}
            aria-label={t('embedded.portal.menuToggle')}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X size={15} aria-hidden="true" />
            ) : (
              <Menu size={15} aria-hidden="true" />
            )}
          </Button>
        </span>

        <nav className="lc-host-breadcrumb" aria-label={t('embedded.portal.ariaBreadcrumb')}>
          <span className="lc-host-breadcrumb__root">{t('embedded.portal.breadcrumbRoot')}</span>
          <span className="lc-host-breadcrumb__sep" aria-hidden="true">
            /
          </span>
          <h1 className="lc-host-breadcrumb__current">{t('embedded.portal.breadcrumbRooms')}</h1>
        </nav>
      </div>

      <div className="lc-host-header__right">
        <span className="lc-host-native-pill">
          <span className="lc-host-native-pill__dot" aria-hidden="true" />
          <span>{t('embedded.portal.nativeBadge')}</span>
        </span>

        <div className="lc-host-role-chip">
          <Avatar name={hostUser.displayName} alt={hostUser.displayName} size="xs" />
          <span className="lc-host-role-chip__label">
            {t('embedded.portal.userRoleChip', { name: hostUser.displayName, role: roleLabel })}
          </span>
          <ChevronDown size={13} aria-hidden="true" />
        </div>

        <LocaleToggle size="xs" />
        <ThemeToggle size="xs" />

        <Button
          variant="ghost"
          size="xs"
          pill
          trailingIcon={<ArrowUpRight size={13} aria-hidden="true" />}
          onClick={onOpenStandalone}
          className="lc-host-standalone-btn"
        >
          {t('embedded.portal.openStandalone')}
        </Button>
      </div>
    </header>
  );
}
