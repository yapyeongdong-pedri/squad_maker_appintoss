interface PositionSlotProps {
  label: string;
  starterName?: string | null;
  substituteName?: string | null;
  x: number;
  y: number;
  onOpen: () => void;
}

export function PositionSlot({
  label,
  starterName,
  substituteName,
  x,
  y,
  onOpen,
}: PositionSlotProps) {
  return (
    <button
      type="button"
      className="position-slot"
      style={{ left: `${x}%`, top: `${y}%` }}
      aria-label={`${label} 열기`}
      onClick={onOpen}
    >
      <span className="slot-label">{label}</span>
      <strong>{starterName ?? "선발"}</strong>
      <small>{substituteName ?? "교체"}</small>
    </button>
  );
}
