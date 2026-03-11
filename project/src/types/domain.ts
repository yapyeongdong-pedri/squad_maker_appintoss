export type QuarterId = "Q1" | "Q2" | "Q3" | "Q4";

export type FormationId = "4-3-3" | "4-4-2" | "4-2-3-1" | "4-1-2-3";

export interface Attendee {
  id: string;
  name: string;
}

export interface PositionLayout {
  id: string;
  label: string;
  line: "goalkeeper" | "defense" | "midfield" | "attack";
  x: number;
  y: number;
}

export interface FormationPreset {
  id: FormationId;
  label: FormationId;
  positions: PositionLayout[];
}

export interface PositionAssignment {
  starterId: string | null;
  substituteId: string | null;
}

export type PositionAssignmentMap = Record<string, PositionAssignment>;

export interface QuarterSquad {
  id: QuarterId;
  formationId: FormationId;
  assignments: PositionAssignmentMap;
}

export interface SquadDraft {
  attendees: Attendee[];
  quarters: Record<QuarterId, QuarterSquad>;
}
