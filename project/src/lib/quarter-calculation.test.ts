import { calculateQuarterTotals } from "./quarter-calculation";

it("assigns one quarter when only a starter exists", () => {
  const totals = calculateQuarterTotals([
    {
      assignments: [{ starterId: "a", substituteId: null }],
    },
  ]);

  expect(totals.a).toBe(1);
});

it("splits a quarter evenly between starter and substitute", () => {
  const totals = calculateQuarterTotals([
    {
      assignments: [{ starterId: "a", substituteId: "b" }],
    },
  ]);

  expect(totals.a).toBe(0.5);
  expect(totals.b).toBe(0.5);
});
