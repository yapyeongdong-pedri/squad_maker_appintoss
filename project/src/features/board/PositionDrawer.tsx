import type { Attendee } from "../../types/domain";
import { useEffect, useMemo, useState } from "react";

interface PositionDrawerProps {
  isOpen: boolean;
  title: string;
  attendees: Attendee[];
  starterId: string | null;
  substituteId: string | null;
  onClose: () => void;
  onSave: (payload: { starterId: string | null; substituteId: string | null }) => void;
}

export function PositionDrawer({
  isOpen,
  title,
  attendees,
  starterId,
  substituteId,
  onClose,
  onSave,
}: PositionDrawerProps) {
  const [starterValue, setStarterValue] = useState(starterId ?? "");
  const [substituteValue, setSubstituteValue] = useState(substituteId ?? "");

  useEffect(() => {
    setStarterValue(starterId ?? "");
    setSubstituteValue(substituteId ?? "");
  }, [starterId, substituteId, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const starterCandidates = useMemo(
    () => attendees.filter((attendee) => attendee.id !== substituteValue),
    [attendees, substituteValue],
  );

  const substituteCandidates = useMemo(
    () => attendees.filter((attendee) => attendee.id !== starterValue),
    [attendees, starterValue],
  );

  const starterName =
    attendees.find((attendee) => attendee.id === starterValue)?.name ?? "선발 선택";
  const substituteName =
    attendees.find((attendee) => attendee.id === substituteValue)?.name ?? "교체 없음";

  if (!isOpen) {
    return null;
  }

  return (
    <div className="position-sheet-backdrop" onClick={onClose}>
      <section
        className="position-sheet"
        role="dialog"
        aria-label={`${title} 배치 팝업`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="section-head">
          <h3>{title} 배치</h3>
          <p>선발 1명과 교체 1명을 지정하세요.</p>
        </div>

        <div className="position-current-state">
          <span>선발: {starterName}</span>
          <span>교체: {substituteName}</span>
        </div>

        <div className="picker-columns">
          <section className="picker-group">
            <h4>선발 선택</h4>
            <div className="picker-list">
              {starterCandidates.map((attendee) => (
                <button
                  key={`starter-${attendee.id}`}
                  type="button"
                  className={`picker-list-item ${starterValue === attendee.id ? "is-picked" : ""}`}
                  aria-label={`선발 ${attendee.name}`}
                  aria-pressed={starterValue === attendee.id}
                  onClick={() => {
                    setStarterValue(attendee.id);
                    if (substituteValue === attendee.id) {
                      setSubstituteValue("");
                    }
                  }}
                >
                  {attendee.name}
                </button>
              ))}
            </div>
          </section>

          <section className="picker-group">
            <h4>교체 선택</h4>
            <div className="picker-list">
              <button
                type="button"
                className={`picker-list-item ${substituteValue === "" ? "is-picked" : ""}`}
                aria-label="교체 없음"
                aria-pressed={substituteValue === ""}
                onClick={() => setSubstituteValue("")}
              >
                교체 없음
              </button>
              {substituteCandidates.map((attendee) => (
                <button
                  key={`substitute-${attendee.id}`}
                  type="button"
                  className={`picker-list-item ${substituteValue === attendee.id ? "is-picked" : ""}`}
                  aria-label={`교체 ${attendee.name}`}
                  aria-pressed={substituteValue === attendee.id}
                  onClick={() => {
                    setSubstituteValue(attendee.id);
                    if (starterValue === attendee.id) {
                      setStarterValue("");
                    }
                  }}
                >
                  {attendee.name}
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="drawer-actions">
          <button type="button" onClick={onClose}>
            닫기
          </button>
          <button
            type="button"
            onClick={() =>
              onSave({
                starterId: starterValue || null,
                substituteId: substituteValue || null,
              })
            }
          >
            포지션 저장
          </button>
        </div>
      </section>
    </div>
  );
}
