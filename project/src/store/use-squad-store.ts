import { create } from "zustand";
import { createQuarterSquad } from "../lib/formation-presets";
import type {
  Attendee,
  FormationId,
  QuarterId,
  SquadDraft,
} from "../types/domain";

function createEmptyDraft(): SquadDraft {
  return {
    attendees: [],
    quarters: {
      Q1: createQuarterSquad("Q1"),
      Q2: createQuarterSquad("Q2"),
      Q3: createQuarterSquad("Q3"),
      Q4: createQuarterSquad("Q4"),
    },
  };
}

interface AssignPayload {
  quarterId: QuarterId;
  positionId: string;
  attendeeId: string | null;
}

interface SetFormationPayload {
  quarterId: QuarterId;
  formationId: FormationId;
}

interface SquadState extends SquadDraft {
  selectedQuarterId: QuarterId;
  addAttendee: (name: string) => void;
  updateAttendee: (attendeeId: string, name: string) => void;
  removeAttendee: (attendeeId: string) => void;
  setAttendees: (attendees: Attendee[]) => void;
  hydrateDraft: (draft: SquadDraft) => void;
  setSelectedQuarter: (quarterId: QuarterId) => void;
  setFormation: (payload: SetFormationPayload) => void;
  assignStarter: (payload: AssignPayload) => void;
  assignSubstitute: (payload: AssignPayload) => void;
  resetQuarter: (quarterId: QuarterId) => void;
  reset: () => void;
}

function createAttendee(name: string): Attendee {
  return {
    id: crypto.randomUUID(),
    name,
  };
}

function withAssignmentUpdate(
  state: SquadState,
  payload: AssignPayload,
  field: "starterId" | "substituteId",
) {
  const quarter = state.quarters[payload.quarterId];
  const current = quarter.assignments[payload.positionId];

  return {
    ...state.quarters,
    [payload.quarterId]: {
      ...quarter,
      assignments: {
        ...quarter.assignments,
        [payload.positionId]: {
          ...current,
          [field]: payload.attendeeId,
        },
      },
    },
  };
}

export const useSquadStore = create<SquadState>((set) => ({
  ...createEmptyDraft(),
  selectedQuarterId: "Q1",
  addAttendee: (name) =>
    set((state) => ({
      attendees: [...state.attendees, createAttendee(name)],
    })),
  updateAttendee: (attendeeId, name) =>
    set((state) => ({
      attendees: state.attendees.map((attendee) =>
        attendee.id === attendeeId ? { ...attendee, name } : attendee,
      ),
    })),
  removeAttendee: (attendeeId) =>
    set((state) => ({
      attendees: state.attendees.filter((attendee) => attendee.id !== attendeeId),
    })),
  setAttendees: (attendees) => set(() => ({ attendees })),
  hydrateDraft: (draft) =>
    set(() => ({
      attendees: draft.attendees,
      quarters: draft.quarters,
    })),
  setSelectedQuarter: (selectedQuarterId) => set(() => ({ selectedQuarterId })),
  setFormation: ({ quarterId, formationId }) =>
    set((state) => ({
      quarters: {
        ...state.quarters,
        [quarterId]: createQuarterSquad(quarterId, formationId),
      },
    })),
  assignStarter: (payload) =>
    set((state) => ({
      quarters: withAssignmentUpdate(state, payload, "starterId"),
    })),
  assignSubstitute: (payload) =>
    set((state) => ({
      quarters: withAssignmentUpdate(state, payload, "substituteId"),
    })),
  resetQuarter: (quarterId) =>
    set((state) => {
      const currentFormationId = state.quarters[quarterId].formationId;
      return {
        quarters: {
          ...state.quarters,
          [quarterId]: createQuarterSquad(quarterId, currentFormationId),
        },
      };
    }),
  reset: () =>
    set(() => ({
      ...createEmptyDraft(),
      selectedQuarterId: "Q1",
    })),
}));
