import { formationPresets } from "../../lib/formation-presets";
import type { FormationId } from "../../types/domain";

interface FormationPickerProps {
  value: FormationId;
  onChange: (formationId: FormationId) => void;
}

export function FormationPicker({ value, onChange }: FormationPickerProps) {
  return (
    <label className="formation-picker">
      포메이션
      <select
        aria-label="포메이션"
        value={value}
        onChange={(event) => onChange(event.target.value as FormationId)}
      >
        {formationPresets.map((preset) => (
          <option key={preset.id} value={preset.id}>
            {preset.label}
          </option>
        ))}
      </select>
    </label>
  );
}
