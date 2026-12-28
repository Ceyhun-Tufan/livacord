import { ShieldCheck, Signal } from 'lucide-react';
import { Avatar, Badge } from 'truncgil-uxigl/core';
import { BrandLogo, StatusBadge } from '@presentation/components/common';
import { useTranslation } from '@presentation/hooks/useTranslation';

export interface EmbeddedWorkspaceTopbarProps {
  readonly rbacScope?: string;
  readonly hostDisplayName?: string;
}

export function EmbeddedWorkspaceTopbar({
  rbacScope,
  hostDisplayName,
}: EmbeddedWorkspaceTopbarProps) {
  const { t } = useTranslation();
  const resolvedScope = rbacScope ?? t('embedded.topbar.defaultScope');

  return (
    <div
      className="lc-embedded-topbar"
      role="region"
      aria-label={t('embedded.topbar.regionAria')}
    >
      <div className="lc-embedded-topbar__left">
        <BrandLogo variant="wordmark" height={22} />
        <span className="lc-embedded-topbar__divider" aria-hidden="true" />
        <Badge
          tone="secondary"
          variant="tonal"
          size="xs"
          pill
          leadingIcon={<ShieldCheck size={12} aria-hidden="true" />}
          className="lc-embedded-topbar__rbac"
        >
          {t('embedded.topbar.rbacScope', { scope: resolvedScope })}
        </Badge>
      </div>

      <div className="lc-embedded-topbar__right">
        {hostDisplayName ? (
          <div className="lc-embedded-topbar__host-user">
            <Avatar name={hostDisplayName} alt={hostDisplayName} size="xs" status="online" />
            <span className="lc-embedded-topbar__meta">{hostDisplayName}</span>
          </div>
        ) : null}
        <span className="lc-embedded-topbar__divider" aria-hidden="true" />
        <StatusBadge variant="connected" size="xs" />
        <span
          className="lc-embedded-topbar__signal"
          role="img"
          aria-label={t('embedded.topbar.signalAria')}
        >
          <Signal size={15} aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}
