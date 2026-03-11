import { useEffect, useMemo, useRef, useState } from "react";
import { AttendeePanel } from "../features/attendees/AttendeePanel";
import { FieldBoard } from "../features/board/FieldBoard";
import { PositionDrawer } from "../features/board/PositionDrawer";
import { ExportButton } from "../features/export/ExportButton";
import { FormationPicker } from "../features/formations/FormationPicker";
import { QuarterTabs } from "../features/formations/QuarterTabs";
import { QuarterSummaryPanel } from "../features/summary/QuarterSummaryPanel";
import { getFormationPreset } from "../lib/formation-presets";
import { calculateQuarterTotals } from "../lib/quarter-calculation";
import { loadDraft, saveDraft } from "../lib/storage";
import { useSquadStore } from "../store/use-squad-store";
import type { Attendee } from "../types/domain";

type MainTab = "attendees" | "squad" | "summary";

function toAttendees(names: string[]): Attendee[] {
  return names
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => ({
      id: crypto.randomUUID(),
      name,
    }));
}

export default function App() {
  const boardRef = useRef<HTMLDivElement>(null);
  const [activePositionId, setActivePositionId] = useState<string | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [activeMainTab, setActiveMainTab] = useState<MainTab>("attendees");
  const {
    attendees,
    quarters,
    selectedQuarterId,
    addAttendee,
    updateAttendee,
    removeAttendee,
    setAttendees,
    hydrateDraft,
    setSelectedQuarter,
    setFormation,
    assignStarter,
    assignSubstitute,
    resetQuarter,
    reset,
  } = useSquadStore();

  useEffect(() => {
    const draft = loadDraft();

    if (draft) {
      hydrateDraft(draft);
    }
  }, [hydrateDraft]);

  useEffect(() => {
    saveDraft({ attendees, quarters });
  }, [attendees, quarters]);

  const currentQuarter = quarters[selectedQuarterId];
  const preset = getFormationPreset(currentQuarter.formationId);
  const activePosition = activePositionId
    ? preset.positions.find((position) => position.id === activePositionId) ?? null
    : null;
  const activeAssignment = activePosition
    ? currentQuarter.assignments[activePosition.id]
    : null;

  const summaryRows = useMemo(() => {
    const totals = calculateQuarterTotals(Object.values(quarters));

    return attendees
      .map((attendee) => ({
        name: attendee.name,
        total: totals[attendee.id] ?? 0,
      }))
      .sort((left, right) => right.total - left.total || left.name.localeCompare(right.name));
  }, [attendees, quarters]);

  const availableAttendeesForActivePosition = useMemo(() => {
    if (!activePosition) {
      return attendees;
    }

    const occupiedIds = new Set<string>();
    for (const [positionId, assignment] of Object.entries(currentQuarter.assignments)) {
      if (positionId === activePosition.id) {
        continue;
      }
      if (assignment.starterId) {
        occupiedIds.add(assignment.starterId);
      }
      if (assignment.substituteId) {
        occupiedIds.add(assignment.substituteId);
      }
    }

    const currentStarterId = activeAssignment?.starterId ?? null;
    const currentSubstituteId = activeAssignment?.substituteId ?? null;

    return attendees.filter(
      (attendee) =>
        !occupiedIds.has(attendee.id) ||
        attendee.id === currentStarterId ||
        attendee.id === currentSubstituteId,
    );
  }, [activeAssignment?.starterId, activeAssignment?.substituteId, activePosition, attendees, currentQuarter.assignments]);

  useEffect(() => {
    if (activeMainTab !== "squad") {
      setActivePositionId(null);
    }
  }, [activeMainTab]);

  if (!hasStarted) {
    return (
      <main className="landing-shell">
        <section className="landing-card">
          <div className="landing-badge">경기 준비를 더 빠르게</div>
          <h1>Squad Maker</h1>
          <p className="landing-copy">
            오늘 경기 스쿼드를 빠르게 짜고, 쿼터별 출전 시간까지 한눈에 정리하세요.
          </p>
          <div className="landing-highlights">
            <article>
              <strong>참석자 등록</strong>
              <span>이미지 업로드와 직접 입력을 함께 지원합니다.</span>
            </article>
            <article>
              <strong>4개 쿼터 편성</strong>
              <span>포메이션별로 선발과 교체를 정리할 수 있습니다.</span>
            </article>
            <article>
              <strong>출전 요약</strong>
              <span>누가 몇 쿼터 뛰는지 자동으로 계산합니다.</span>
            </article>
          </div>
          <button
            type="button"
            className="primary-cta"
            onClick={() => {
              setHasStarted(true);
              setActiveMainTab("attendees");
            }}
          >
            바로 시작하기
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <section className="app-content">
        {activeMainTab === "attendees" ? (
          <AttendeePanel
            attendees={attendees}
            onAdd={addAttendee}
            onReplace={(names) => setAttendees(toAttendees(names))}
            onUpdate={updateAttendee}
            onRemove={removeAttendee}
            onResetAll={() => {
              const confirmed = window.confirm(
                "명단을 초기화하면 뒤에 편성한 스쿼드도 모두 삭제됩니다. 계속할까요?",
              );
              if (!confirmed) {
                return;
              }

              reset();
              setActivePositionId(null);
            }}
          />
        ) : null}

        {activeMainTab === "squad" ? (
          <>
            <section className="top-stack">
              <QuarterTabs
                selectedQuarterId={selectedQuarterId}
                onSelect={setSelectedQuarter}
              />
              <section className="status-strip card">
                <div>
                  <span className="status-label">현재 쿼터</span>
                  <strong>{selectedQuarterId}</strong>
                </div>
                <div>
                  <span className="status-label">참석자</span>
                  <strong>{attendees.length}명</strong>
                </div>
                <div>
                  <span className="status-label">포메이션</span>
                  <strong>{currentQuarter.formationId}</strong>
                </div>
              </section>
            </section>

            <section className="card board-card">
              <div className="board-toolbar">
                <FormationPicker
                  value={currentQuarter.formationId}
                  onChange={(formationId) =>
                    setFormation({ quarterId: selectedQuarterId, formationId })
                  }
                />
                <ExportButton targetRef={boardRef} filename={selectedQuarterId.toLowerCase()} />
              </div>
              <div className="board-actions">
                <button
                  type="button"
                  className="danger-button"
                  onClick={() => {
                    const confirmed = window.confirm(
                      `${selectedQuarterId} 스쿼드를 초기화할까요?`,
                    );
                    if (!confirmed) {
                      return;
                    }
                    resetQuarter(selectedQuarterId);
                    setActivePositionId(null);
                  }}
                >
                  {selectedQuarterId} 초기화
                </button>
              </div>

              <div ref={boardRef} className="board-export-surface">
                <FieldBoard
                  preset={preset}
                  assignments={currentQuarter.assignments}
                  attendees={attendees}
                  onOpenPosition={setActivePositionId}
                />
              </div>
            </section>

            <PositionDrawer
              isOpen={Boolean(activePosition && activeAssignment)}
              title={activePosition?.label ?? "포지션"}
              attendees={availableAttendeesForActivePosition}
              starterId={activeAssignment?.starterId ?? null}
              substituteId={activeAssignment?.substituteId ?? null}
              onClose={() => setActivePositionId(null)}
              onSave={({ starterId, substituteId }) => {
                if (!activePosition) {
                  return;
                }

                assignStarter({
                  quarterId: selectedQuarterId,
                  positionId: activePosition.id,
                  attendeeId: starterId,
                });
                assignSubstitute({
                  quarterId: selectedQuarterId,
                  positionId: activePosition.id,
                  attendeeId: substituteId,
                });
                setActivePositionId(null);
              }}
            />
          </>
        ) : null}

        {activeMainTab === "summary" ? <QuarterSummaryPanel totals={summaryRows} /> : null}
      </section>

      <nav className="bottom-nav" aria-label="하단 네비게이션">
        <button
          type="button"
          className={activeMainTab === "attendees" ? "is-active" : ""}
          onClick={() => setActiveMainTab("attendees")}
        >
          명단 관리
        </button>
        <button
          type="button"
          className={activeMainTab === "squad" ? "is-active" : ""}
          onClick={() => setActiveMainTab("squad")}
        >
          스쿼드 등록
        </button>
        <button
          type="button"
          className={activeMainTab === "summary" ? "is-active" : ""}
          onClick={() => setActiveMainTab("summary")}
        >
          출전 현황
        </button>
      </nav>
    </main>
  );
}
