import type { TranslationKey } from '@application/dtos/TranslationDictionary';
import type { Participant } from '@domain/entities/Participant';
import type { Room } from '@domain/entities/Room';
import type { ScreenShareSession } from '@domain/entities/ScreenShareSession';

export interface MediaDeviceOption {
  readonly id: string;
  readonly label: string;
}

export interface WorkspaceDevices {
  readonly microphones: readonly MediaDeviceOption[];
  readonly cameras: readonly MediaDeviceOption[];
  readonly speakers: readonly MediaDeviceOption[];
}

export type DeviceCategory = keyof WorkspaceDevices;

export type WorkspaceSelectedDevices = Readonly<Record<DeviceCategory, string>>;

export interface WorkspaceLocalUser extends Participant {
  readonly tag: string;
}

export interface WorkspaceFixtures {
  readonly defaultRoomId: string;
  readonly rooms: readonly Room[];
  readonly roomNameKeys: Readonly<Record<string, TranslationKey>>;
  readonly participantsByRoom: Readonly<Record<string, readonly Participant[]>>;
  readonly localUser: WorkspaceLocalUser;
  readonly devices: WorkspaceDevices;
  readonly selectedDevices: WorkspaceSelectedDevices;
  readonly screenShare: ScreenShareSession;
}
