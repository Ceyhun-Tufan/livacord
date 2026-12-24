import type { Participant } from '@domain/entities/Participant';
import type { Room } from '@domain/entities/Room';
import { RoomRow } from './RoomRow';

export interface RoomGroupProps {
  readonly title: string;
  readonly rooms: readonly Room[];
  readonly activeRoomId: string | null;
  readonly participantsByRoom: Readonly<Record<string, readonly Participant[]>>;
  readonly resolveLabel: (room: Room) => string;
  readonly onSelectRoom: (roomId: string) => void;
}

export function RoomGroup({
  title,
  rooms,
  activeRoomId,
  participantsByRoom,
  resolveLabel,
  onSelectRoom,
}: RoomGroupProps) {
  if (rooms.length === 0) {
    return null;
  }

  return (
    <div className="lc-room-group">
      <p className="lc-section-label">{title}</p>
      {rooms.map((room) => (
        <RoomRow
          key={room.id}
          room={room}
          label={resolveLabel(room)}
          isActive={room.id === activeRoomId}
          participants={participantsByRoom[room.id] ?? []}
          onSelect={onSelectRoom}
        />
      ))}
    </div>
  );
}
