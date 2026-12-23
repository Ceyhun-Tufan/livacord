import { Volume2 } from 'lucide-react';
import { LocaleToggle, StatusBadge, ThemeToggle } from '@presentation/components/common';
import { useTranslation } from '@presentation/hooks/useTranslation';

export interface WorkspaceHeaderProps {
  readonly roomLabel?: string;
  readonly participantCount: number;
  readonly isSpotlight: boolean;
}

export function WorkspaceHeader({
  roomLabel,
  participantCount,
  isSpotlight,
}: WorkspaceHeaderProps) {
  const { t } = useTranslation();
  const title = roomLabel ?? t('workspace.header.emptyTitle');
  const participantsKey =
    participantCount === 1
      ? 'workspace.header.participantsOne'
      : 'workspace.header.participants';
  const subtitle = roomLabel
    ? t(participantsKey, { count: participantCount })
    : t('workspace.header.emptySubtitle');

  return (
    <div className="lc-header-bar">
      <div className="lc-header-title-group">
        <Volume2 size={17} className="lc-stage-icon" aria-hidden="true" />
        <div className="lc-stage-heading">
          <div className="lc-stage-title">{title}</div>
          <div className="lc-stage-subtitle">{subtitle}</div>
        </div>
      </div>
      <div className="lc-header-actions">
        {isSpotlight ? (
          <StatusBadge variant="spotlight" size="sm" className="lc-header-spotlight" />
        ) : null}
        <LocaleToggle size="xs" />
        <ThemeToggle size="xs" />
      </div>
    </div>
  );
}
