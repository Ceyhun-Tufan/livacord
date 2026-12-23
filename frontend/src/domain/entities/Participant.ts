import type { PresenceStatus } from './Preferences';

export interface Participant {
  readonly id: string;
  readonly displayName: string;
  readonly presence: PresenceStatus;
  readonly isSpeaking: boolean;
  readonly isMuted: boolean;
  readonly isAdmin: boolean;
  readonly hasVideo: boolean;
}
