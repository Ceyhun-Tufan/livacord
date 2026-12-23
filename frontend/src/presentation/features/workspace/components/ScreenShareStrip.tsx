import { Mic, MicOff } from 'lucide-react';
import type { Participant } from '@domain/entities/Participant';
import { AvatarWithPresence } from '@presentation/components/common';

export interface ScreenShareStripProps {
  readonly participants: readonly Participant[];
}

export function ScreenShareStrip({ participants }: ScreenShareStripProps) {
  return (
    <div className="lc-screenshare-strip" role="list">
      {participants.map((participant) => (
        <article
          key={participant.id}
          role="listitem"
          className={
            participant.isSpeaking
              ? 'lc-screenshare-card lc-screenshare-card--speaking'
              : 'lc-screenshare-card'
          }
        >
          <div className="lc-screenshare-card__media">
            <AvatarWithPresence
              name={participant.displayName}
              size="lg"
              status={participant.presence}
              isSpeaking={participant.isSpeaking}
              isMuted={participant.isMuted}
              isAdmin={participant.isAdmin}
            />
          </div>
          <footer className="lc-screenshare-card__footer">
            {participant.isMuted ? (
              <MicOff
                size={13}
                className="lc-screenshare-card__mic lc-screenshare-card__mic--muted"
                aria-hidden="true"
              />
            ) : (
              <Mic size={13} className="lc-screenshare-card__mic" aria-hidden="true" />
            )}
            <span className="lc-screenshare-card__name">{participant.displayName}</span>
          </footer>
        </article>
      ))}
    </div>
  );
}
