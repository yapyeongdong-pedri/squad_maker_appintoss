import type {
  FormationId,
  FormationPreset,
  PositionAssignmentMap,
  PositionLayout,
  QuarterId,
  QuarterSquad,
} from "../types/domain";

const goalkeeper: PositionLayout = {
  id: "GK",
  label: "GK",
  line: "goalkeeper",
  x: 50,
  y: 92,
};

function makeAssignments(positions: PositionLayout[]): PositionAssignmentMap {
  return Object.fromEntries(
    positions.map((position) => [
      position.id,
      { starterId: null, substituteId: null },
    ]),
  );
}

function makePreset(
  id: FormationId,
  positions: Omit<PositionLayout, "line">[],
): FormationPreset {
  const mapped = positions.map((position) => {
    if (position.id.startsWith("CB") || position.id.startsWith("FB")) {
      return { ...position, line: "defense" as const };
    }

    if (position.id.startsWith("CM") || position.id.startsWith("DM") || position.id.startsWith("AM") || position.id.startsWith("WM")) {
      return { ...position, line: "midfield" as const };
    }

    return { ...position, line: "attack" as const };
  });

  return {
    id,
    label: id,
    positions: [goalkeeper, ...mapped],
  };
}

export const formationPresets: FormationPreset[] = [
  makePreset("4-3-3", [
    { id: "FB-L", label: "LB", x: 15, y: 72 },
    { id: "CB-L", label: "LCB", x: 38, y: 74 },
    { id: "CB-R", label: "RCB", x: 62, y: 74 },
    { id: "FB-R", label: "RB", x: 85, y: 72 },
    { id: "CM-L", label: "LCM", x: 28, y: 49 },
    { id: "DM", label: "CDM", x: 50, y: 56 },
    { id: "CM-R", label: "RCM", x: 72, y: 49 },
    { id: "FW-L", label: "LW", x: 20, y: 20 },
    { id: "ST", label: "ST", x: 50, y: 16 },
    { id: "FW-R", label: "RW", x: 80, y: 20 },
  ]),
  makePreset("4-4-2", [
    { id: "FB-L", label: "LB", x: 15, y: 72 },
    { id: "CB-L", label: "LCB", x: 38, y: 74 },
    { id: "CB-R", label: "RCB", x: 62, y: 74 },
    { id: "FB-R", label: "RB", x: 85, y: 72 },
    { id: "WM-L", label: "LM", x: 15, y: 45 },
    { id: "CM-L", label: "LCM", x: 38, y: 48 },
    { id: "CM-R", label: "RCM", x: 62, y: 48 },
    { id: "WM-R", label: "RM", x: 85, y: 45 },
    { id: "ST-L", label: "LS", x: 38, y: 18 },
    { id: "ST-R", label: "RS", x: 62, y: 18 },
  ]),
  makePreset("4-2-3-1", [
    { id: "FB-L", label: "LB", x: 15, y: 72 },
    { id: "CB-L", label: "LCB", x: 38, y: 74 },
    { id: "CB-R", label: "RCB", x: 62, y: 74 },
    { id: "FB-R", label: "RB", x: 85, y: 72 },
    { id: "DM-L", label: "LDM", x: 38, y: 56 },
    { id: "DM-R", label: "RDM", x: 62, y: 56 },
    { id: "AM-L", label: "LAM", x: 20, y: 34 },
    { id: "AM-C", label: "CAM", x: 50, y: 28 },
    { id: "AM-R", label: "RAM", x: 80, y: 34 },
    { id: "ST", label: "ST", x: 50, y: 12 },
  ]),
  makePreset("4-1-2-3", [
    { id: "FB-L", label: "LB", x: 15, y: 72 },
    { id: "CB-L", label: "LCB", x: 38, y: 74 },
    { id: "CB-R", label: "RCB", x: 62, y: 74 },
    { id: "FB-R", label: "RB", x: 85, y: 72 },
    { id: "DM", label: "CDM", x: 50, y: 56 },
    { id: "CM-L", label: "LCM", x: 32, y: 38 },
    { id: "CM-R", label: "RCM", x: 68, y: 38 },
    { id: "FW-L", label: "LW", x: 20, y: 18 },
    { id: "ST", label: "ST", x: 50, y: 12 },
    { id: "FW-R", label: "RW", x: 80, y: 18 },
  ]),
];

export function getFormationPreset(formationId: FormationId): FormationPreset {
  const preset = formationPresets.find((item) => item.id === formationId);

  if (!preset) {
    throw new Error(`Unknown formation: ${formationId}`);
  }

  return preset;
}

export function createQuarterSquad(
  id: QuarterId,
  formationId: FormationId = "4-3-3",
): QuarterSquad {
  const preset = getFormationPreset(formationId);

  return {
    id,
    formationId,
    assignments: makeAssignments(preset.positions),
  };
}
