import { Hash, Lock, MicOff, Shield, Video, Volume2 } from 'lucide-react';
import type { Participant } from '@domain/entities/Participant';
import type { Room, RoomKind } from '@domain/entities/Room';
import { AvatarWithPresence, StatusBadge } from '@presentation/components/common';
import { useTranslation } from '@presentation/hooks/useTranslation';

export interface RoomRowProps {
  readonly room: Room;
  readonly label: string;
  readonly isActive: boolean;
  readonly participants: readonly Participant[];
  readonly onSelect: (roomId: string) => void;
}

function RoomKindIcon({ kind }: { readonly kind: RoomKind }) {
  if (kind === 'voice') {
    return <Volume2 size={15} className="lc-room-row__icon" aria-hidden="true" />;
  }
  if (kind === 'video') {
    return <Video size={15} className="lc-room-row__icon" aria-hidden="true" />;
  }
  if (kind === 'text') {
    return <Hash size={15} className="lc-room-row__icon" aria-hidden="true" />;
  }
  return null;
}

export function RoomRow({ room, label, isActive, participants, onSelect }: RoomRowProps) {
  const { t } = useTranslation();
  const isDirect = room.kind === 'p2p';
  const isMediaRoom = room.kind === 'voice' || room.kind === 'video';
  const peer = isDirect ? participants[0] : undefined;
  const isPrivateRoom = room.visibility === 'private' && !isDirect;
  const showLiveBadge = isActive && isMediaRoom;
  const showMembers = isActive && isMediaRoom && participants.length > 0;

  const buttonClasses = ['lc-room-row__button', isActive ? 'lc-room-row__button--active' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={isDirect ? 'lc-room-row lc-room-row--direct' : 'lc-room-row'}>
      <button
        type="button"
        className={buttonClasses}
        onClick={() => onSelect(room.id)}
        aria-current={isActive ? 'true' : undefined}
      >
        <span className="lc-room-row__main">
          {peer ? (
            <AvatarWithPresence
              name={peer.displayName}
              size="xs"
              status={peer.presence}
              isSpeaking={peer.isSpeaking}
            />
          ) : (
            <RoomKindIcon kind={room.kind} />
          )}
          <span className="lc-room-row__name">{label}</span>
        </span>

        {showLiveBadge || isPrivateRoom ? (
          <span className="lc-room-row__actions">
            {showLiveBadge ? <StatusBadge variant="live" size="xs" /> : null}
            {isPrivateRoom ? (
              <span
                className="lc-room-row__lock"
                title={t('common.status.private')}
                aria-label={t('common.status.private')}
              >
                <Lock size={13} aria-hidden="true" />
              </span>
            ) : null}
          </span>
        ) : null}
      </button>

      {showMembers ? (
        <div className="lc-member-list">
          {participants.map((participant) => (
            <div key={participant.id} className="lc-member-row">
              <AvatarWithPresence
                name={participant.displayName}
                size="xs"
                status={participant.presence}
                isSpeaking={participant.isSpeaking}
              />
              <span className="lc-member-row__name">{participant.displayName}</span>
              {participant.isAdmin || participant.isMuted ? (
                <span className="lc-member-row__badges">
                  {participant.isAdmin ? (
                    <span
                      className="lc-member-row__badge lc-member-row__badge--admin"
                      title={t('common.status.admin')}
                      aria-label={t('common.status.admin')}
                    >
                      <Shield size={12} aria-hidden="true" />
                    </span>
                  ) : null}
                  {participant.isMuted ? (
                    <span
                      className="lc-member-row__badge lc-member-row__badge--muted"
                      title={t('common.status.muted')}
                      aria-label={t('common.status.muted')}
                    >
                      <MicOff size={12} aria-hidden="true" />
                    </span>
                  ) : null}
                </span>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
