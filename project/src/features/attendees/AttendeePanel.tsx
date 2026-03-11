import { AttendeeImageUpload } from "./AttendeeImageUpload";
import { AttendeeInputForm } from "./AttendeeInputForm";
import { AttendeeListEditor } from "./AttendeeListEditor";
import type { Attendee } from "../../types/domain";

interface AttendeePanelProps {
  attendees: Attendee[];
  onAdd: (name: string) => void;
  onReplace: (names: string[]) => void;
  onUpdate: (attendeeId: string, name: string) => void;
  onRemove: (attendeeId: string) => void;
  onResetAll: () => void;
}

export function AttendeePanel(props: AttendeePanelProps) {
  return (
    <section className="card">
      <div className="section-head section-head-row">
        <div>
          <h2>참석자 관리</h2>
          <p>참석 명단을 올리고 바로 수정할 수 있습니다.</p>
        </div>
        <button type="button" className="danger-button" onClick={props.onResetAll}>
          전체 초기화
        </button>
      </div>
      <AttendeeImageUpload attendees={props.attendees} onReplace={props.onReplace} />
      <AttendeeInputForm onAdd={props.onAdd} />
      <AttendeeListEditor
        attendees={props.attendees}
        onUpdate={props.onUpdate}
        onRemove={props.onRemove}
      />
    </section>
  );
}
