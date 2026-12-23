import { Headphones, Mic, Settings } from 'lucide-react';
import { AvatarWithPresence, StatusBadge } from '@presentation/components/common';
import { useTranslation } from '@presentation/hooks/useTranslation';
import type { WorkspaceLocalUser } from '../workspaceTypes';

export interface SidebarUserBarProps {
  readonly localUser: WorkspaceLocalUser;
}

export function SidebarUserBar({ localUser }: SidebarUserBarProps) {
  const { t } = useTranslation();

  return (
    <>
      <div className="lc-connection-strip">
        <StatusBadge variant="connected" />
        <span className="lc-connection-strip__meta">{t('workspace.sidebar.connectionMeta')}</span>
      </div>
      <div className="lc-user-bar">
        <div className="lc-user-bar__meta">
          <AvatarWithPresence
            name={localUser.displayName}
            size="sm"
            status={localUser.presence}
            isMuted={localUser.isMuted}
          />
          <div>
            <div className="lc-user-bar__name">{localUser.displayName}</div>
            <div className="lc-user-bar__tag">{localUser.tag}</div>
          </div>
        </div>
        <div className="lc-icon-cluster" aria-hidden="true">
          <Mic size={15} />
          <Headphones size={15} />
          <Settings size={15} />
        </div>
      </div>
    </>
  );
}
