import type { Attendee } from "../../types/domain";

interface AttendeeListEditorProps {
  attendees: Attendee[];
  onUpdate: (attendeeId: string, name: string) => void;
  onRemove: (attendeeId: string) => void;
}

export function AttendeeListEditor({
  attendees,
  onUpdate,
  onRemove,
}: AttendeeListEditorProps) {
  return (
    <ul className="attendee-list">
      {attendees.map((attendee) => (
        <li key={attendee.id}>
          <input
            aria-label={`${attendee.name} 수정`}
            value={attendee.name}
            onChange={(event) => onUpdate(attendee.id, event.target.value)}
          />
          <button type="button" onClick={() => onRemove(attendee.id)}>
            삭제
          </button>
        </li>
      ))}
    </ul>
  );
}
