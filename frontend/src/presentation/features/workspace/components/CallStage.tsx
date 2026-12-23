import { Hash, MonitorPlay } from 'lucide-react';
import type { Participant } from '@domain/entities/Participant';
import type { RoomKind } from '@domain/entities/Room';
import type { ScreenShareSession } from '@domain/entities/ScreenShareSession';
import { AvatarWithPresence } from '@presentation/components/common';
import { useTranslation } from '@presentation/hooks/useTranslation';
import { useScreenShareSpotlight } from '../hooks/useScreenShareSpotlight';
import { ScreenShareView } from './ScreenShareView';

export interface CallStageProps {
  readonly activeRoomId: string | null;
  readonly activeRoomKind: RoomKind | null;
  readonly participants: readonly Participant[];
  readonly screenShares: readonly ScreenShareSession[];
}

export function CallStage({
  activeRoomId,
  activeRoomKind,
  participants,
  screenShares,
}: CallStageProps) {
  const { t } = useTranslation();
  const { layout, spotlightSession } = useScreenShareSpotlight(screenShares);

  if (!activeRoomId) {
    return (
      <section className="lc-call-stage lc-call-stage--empty">
        <div className="lc-empty-stage lc-surface-card">
          <span className="lc-empty-stage__icon" aria-hidden="true">
            <MonitorPlay size={22} />
          </span>
          <h2 className="lc-empty-stage__title">{t('workspace.stage.emptyTitle')}</h2>
          <p className="lc-empty-stage__description">{t('workspace.stage.emptyDescription')}</p>
        </div>
      </section>
    );
  }

  if (activeRoomKind === 'text') {
    return (
      <section className="lc-call-stage lc-call-stage--empty" data-stage-layout="chat">
        <div className="lc-empty-stage lc-surface-card">
          <span className="lc-empty-stage__icon lc-empty-stage__icon--text" aria-hidden="true">
            <Hash size={22} />
          </span>
          <h2 className="lc-empty-stage__title">{t('workspace.stage.textChannelTitle')}</h2>
          <p className="lc-empty-stage__description">
            {t('workspace.stage.textChannelDescription')}
          </p>
        </div>
      </section>
    );
  }

  if (layout.mode === 'spotlight' && spotlightSession) {
    const presenter =
      participants.find((participant) => participant.id === spotlightSession.participantId) ??
      participants[0];

    if (presenter) {
      return (
        <section className="lc-call-stage" data-stage-layout="spotlight">
          <ScreenShareView
            session={spotlightSession}
            presenter={presenter}
            participants={participants}
          />
        </section>
      );
    }
  }

  return (
    <section className="lc-call-stage lc-call-stage--grid" data-stage-layout="grid">
      <div className="lc-avatar-grid">
        {participants.map((participant) => (
          <article
            key={participant.id}
            className={
              participant.isSpeaking
                ? 'lc-avatar-grid__tile lc-avatar-grid__tile--speaking'
                : 'lc-avatar-grid__tile'
            }
          >
            <AvatarWithPresence
              name={participant.displayName}
              size="lg"
              status={participant.presence}
              isSpeaking={participant.isSpeaking}
              isMuted={participant.isMuted}
              isAdmin={participant.isAdmin}
            />
            <span className="lc-avatar-grid__name">{participant.displayName}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
