import { MicOff, Shield } from 'lucide-react';
import { Avatar, type ComponentSize, type SemanticTone } from 'truncgil-uxigl/core';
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

  const wrapperClasses = [
    'lc-avatar-presence',
    isSpeaking ? 'lc-avatar-presence--speaking' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={wrapperClasses}>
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
