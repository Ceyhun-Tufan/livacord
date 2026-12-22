import { MicOff, Shield } from 'lucide-react';
import { Avatar, type ComponentSize, type SemanticTone } from 'truncgil-uxigl/core';
import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import type { PresenceStatus } from '@domain/entities/Preferences';
import { useTranslation } from '@presentation/hooks/useTranslation';

export interface AvatarWithPresenceProps {
  readonly name: string;
  readonly src?: string;
  readonly status?: PresenceStatus;
  readonly size?: ComponentSize;
  readonly shape?: 'circle' | 'squircle';
  readonly tone?: SemanticTone;
  readonly isSpeaking?: boolean;
  readonly isMuted?: boolean;
  readonly isAdmin?: boolean;
  readonly className?: string;
}

const STATUS_KEYS: Record<PresenceStatus, TranslationKey> = {
  online: 'common.status.online',
  busy: 'common.status.busy',
  away: 'common.status.away',
  offline: 'common.status.offline',
};

export function AvatarWithPresence({
  name,
  src,
  status = 'online',
  size = 'md',
  shape = 'circle',
  tone = 'primary',
  isSpeaking = false,
  isMuted = false,
  isAdmin = false,
  className,
}: AvatarWithPresenceProps) {
  const { t } = useTranslation();
  const statusLabel = t(STATUS_KEYS[status]);
  const presenceLabel = `${name} — ${statusLabel}`;

  const wrapperClasses = [
    'lc-avatar-presence',
    isSpeaking ? 'lc-avatar-presence--speaking' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={wrapperClasses} title={presenceLabel} aria-label={presenceLabel}>
      <Avatar name={name} alt={name} src={src} status={status} size={size} shape={shape} tone={tone} />

      {isMuted ? (
        <span
          className="lc-avatar-presence__flag lc-avatar-presence__flag--muted"
          title={t('workspace.preview.mutedLabel')}
          aria-label={t('workspace.preview.mutedLabel')}
        >
          <MicOff size={10} aria-hidden="true" />
        </span>
      ) : null}

      {!isMuted && isAdmin ? (
        <span
          className="lc-avatar-presence__flag lc-avatar-presence__flag--admin"
          title={t('common.status.admin')}
          aria-label={t('common.status.admin')}
        >
          <Shield size={10} aria-hidden="true" />
        </span>
      ) : null}
    </span>
  );
}
