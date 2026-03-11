import type { QuarterId } from "../../types/domain";

interface QuarterTabsProps {
  selectedQuarterId: QuarterId;
  onSelect: (quarterId: QuarterId) => void;
}

const quarterIds: QuarterId[] = ["Q1", "Q2", "Q3", "Q4"];

export function QuarterTabs({
  selectedQuarterId,
  onSelect,
}: QuarterTabsProps) {
  return (
    <div className="quarter-tabs" role="tablist" aria-label="쿼터 탭">
      {quarterIds.map((quarterId) => (
        <button
          key={quarterId}
          type="button"
          role="tab"
          aria-selected={selectedQuarterId === quarterId}
          className={selectedQuarterId === quarterId ? "is-active" : ""}
          onClick={() => onSelect(quarterId)}
        >
          {quarterId}
        </button>
      ))}
    </div>
  );
}
