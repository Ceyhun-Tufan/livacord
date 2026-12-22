import type { ReactNode } from 'react';
import { Lock, Monitor, Radio, ShieldCheck } from 'lucide-react';
import { Badge, type ComponentSize, type SemanticTone } from 'truncgil-uxigl/core';
import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import type { StatusBadgeVariant } from '@domain/entities/Preferences';
import { useTranslation } from '@presentation/hooks/useTranslation';

export interface StatusBadgeProps {
  readonly variant: StatusBadgeVariant;
  readonly label?: string;
  readonly labelKey?: TranslationKey;
  readonly size?: ComponentSize;
  readonly pulse?: boolean;
  readonly showIcon?: boolean;
  readonly className?: string;
}

const DEFAULT_KEYS: Record<StatusBadgeVariant, TranslationKey> = {
  live: 'common.status.live',
  private: 'common.status.private',
  admin: 'common.status.admin',
  connected: 'common.status.connected',
  spotlight: 'common.status.spotlight',
  neutral: 'common.status.online',
};

const UXIGL_TONES: Record<StatusBadgeVariant, SemanticTone> = {
  live: 'danger',
  private: 'secondary',
  admin: 'secondary',
  connected: 'success',
  spotlight: 'primary',
  neutral: 'neutral',
};

function renderVariantIcon(variant: StatusBadgeVariant): ReactNode {
  switch (variant) {
    case 'live':
      return <Radio size={11} aria-hidden="true" />;
    case 'private':
      return <Lock size={12} aria-hidden="true" />;
    case 'admin':
      return <ShieldCheck size={12} aria-hidden="true" />;
    case 'spotlight':
      return <Monitor size={13} aria-hidden="true" />;
    default:
      return null;
  }
}

export function StatusBadge({
  variant,
  label,
  labelKey,
  size = 'sm',
  pulse,
  showIcon,
  className,
}: StatusBadgeProps) {
  const { t } = useTranslation();
  const resolvedLabel = label ?? t(labelKey ?? DEFAULT_KEYS[variant]);

  if (variant === 'connected') {
    const inlineClass = className ? `lc-status-inline ${className}` : 'lc-status-inline';
    return (
      <span className={inlineClass}>
        <span className="lc-status-inline__dot" aria-hidden="true" />
        <span>{resolvedLabel}</span>
      </span>
    );
  }

  const defaultIconVisible = variant !== 'live';
  const icon = (showIcon ?? defaultIconVisible) ? renderVariantIcon(variant) : undefined;
  const variantClass = `lc-status-badge lc-status-badge--${variant}`;

  return (
    <Badge
      tone={UXIGL_TONES[variant]}
      variant={variant === 'live' || variant === 'spotlight' ? 'filled' : 'tonal'}
      size={size}
      pill
      pulse={pulse ?? false}
      leadingIcon={icon}
      className={className ? `${variantClass} ${className}` : variantClass}
    >
      {resolvedLabel}
    </Badge>
  );
}
