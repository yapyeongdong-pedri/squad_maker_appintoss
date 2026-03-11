import { formationPresets } from "./formation-presets";

it("exposes four formation presets with eleven slots", () => {
  expect(formationPresets).toHaveLength(4);

  for (const preset of formationPresets) {
    expect(preset.positions).toHaveLength(11);
  }
});
