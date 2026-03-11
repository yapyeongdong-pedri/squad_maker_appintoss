interface QuarterSummaryRow {
  name: string;
  total: number;
}

interface QuarterSummaryPanelProps {
  totals: QuarterSummaryRow[];
}

export function QuarterSummaryPanel({ totals }: QuarterSummaryPanelProps) {
  return (
    <section className="card">
      <div className="section-head">
        <h2>출전 요약</h2>
        <p>전체 쿼터를 합산한 예상 출전 시간을 보여줍니다.</p>
      </div>
      {totals.length === 0 ? <p>아직 배치된 선수가 없습니다.</p> : null}
      <ul className="summary-list">
        {totals.map((item) => (
          <li key={item.name}>
            <span>{item.name}</span>
            <strong>{item.total}쿼터</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
