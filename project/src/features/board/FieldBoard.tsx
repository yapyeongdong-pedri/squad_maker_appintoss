import { PositionSlot } from "./PositionSlot";
import type { Attendee, FormationPreset, PositionAssignmentMap } from "../../types/domain";

interface FieldBoardProps {
  preset: FormationPreset;
  assignments: PositionAssignmentMap;
  attendees: Attendee[];
  onOpenPosition: (positionId: string) => void;
}

function getName(attendees: Attendee[], attendeeId: string | null) {
  return attendees.find((attendee) => attendee.id === attendeeId)?.name ?? null;
}

export function FieldBoard({
  preset,
  assignments,
  attendees,
  onOpenPosition,
}: FieldBoardProps) {
  return (
    <section className="field-board" aria-label="Football field board">
      <div className="field-surface">
        {preset.positions.map((position) => {
          const assignment = assignments[position.id];

          return (
            <PositionSlot
              key={position.id}
              label={position.label}
              x={position.x}
              y={position.y}
              starterName={getName(attendees, assignment?.starterId ?? null)}
              substituteName={getName(attendees, assignment?.substituteId ?? null)}
              onOpen={() => onOpenPosition(position.id)}
            />
          );
        })}
      </div>
    </section>
  );
}
