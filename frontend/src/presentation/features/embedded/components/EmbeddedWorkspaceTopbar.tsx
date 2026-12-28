import { Signal } from 'lucide-react';
import { Avatar, Badge } from 'truncgil-uxigl/core';
import { BrandLogo } from '@presentation/components/common';
import { workspaceFixtures } from '@presentation/features/workspace/mocks/workspaceFixtures';
import { useTranslation } from '@presentation/hooks/useTranslation';

export interface EmbeddedWorkspaceTopbarProps {
  readonly rbacScope?: string;
  readonly callDuration?: string;
}

export function EmbeddedWorkspaceTopbar({
  rbacScope,
  callDuration = '14:22',
}: EmbeddedWorkspaceTopbarProps) {
  const { t } = useTranslation();
  const activeParticipants =
    workspaceFixtures.participantsByRoom[workspaceFixtures.defaultRoomId] ?? [];
  const defaultRoomName = t('workspace.room.sprintReviewStage');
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
        <span className="lc-embedded-topbar__title">
          {t('embedded.topbar.activeCall', { room: defaultRoomName })}
        </span>
        <Badge
          tone="secondary"
          variant="tonal"
          size="xs"
          pill
          className="lc-embedded-topbar__rbac"
        >
          {t('embedded.topbar.rbacScope', { scope: resolvedScope })}
        </Badge>
      </div>

      <div className="lc-embedded-topbar__right">
        <div className="lc-embedded-topbar__avatars" aria-hidden="true">
          {activeParticipants.slice(0, 4).map((participant) => (
            <span key={participant.id} className="lc-embedded-topbar__avatar-item">
              <Avatar name={participant.displayName} alt={participant.displayName} size="xs" />
            </span>
          ))}
        </div>
        <span className="lc-embedded-topbar__meta">
          {t('embedded.topbar.participants', { count: activeParticipants.length })}
        </span>
        <span className="lc-embedded-topbar__divider" aria-hidden="true" />
        <span className="lc-embedded-topbar__meta lc-embedded-topbar__duration">
          {t('embedded.topbar.duration', { time: callDuration })}
        </span>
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
