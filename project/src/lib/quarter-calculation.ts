import type { QuarterSquad } from "../types/domain";

export type QuarterTotals = Record<string, number>;

export function calculateQuarterTotals(
  quarters: Array<Pick<QuarterSquad, "assignments"> | { assignments: Array<{ starterId: string | null; substituteId: string | null }> }>,
): QuarterTotals {
  return quarters.reduce<QuarterTotals>((totals, quarter) => {
    const assignments = Array.isArray(quarter.assignments)
      ? quarter.assignments
      : Object.values(quarter.assignments);

    for (const assignment of assignments) {
      if (assignment.starterId && assignment.substituteId) {
        totals[assignment.starterId] = (totals[assignment.starterId] ?? 0) + 0.5;
        totals[assignment.substituteId] =
          (totals[assignment.substituteId] ?? 0) + 0.5;
        continue;
      }

      if (assignment.starterId) {
        totals[assignment.starterId] = (totals[assignment.starterId] ?? 0) + 1;
      }
    }

    return totals;
  }, {});
}
