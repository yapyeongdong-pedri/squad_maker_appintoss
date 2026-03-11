import { useState } from "react";

interface AttendeeInputFormProps {
  onAdd: (name: string) => void;
}

export function AttendeeInputForm({ onAdd }: AttendeeInputFormProps) {
  const [name, setName] = useState("");

  return (
    <form
      className="attendee-form"
      onSubmit={(event) => {
        event.preventDefault();

        const trimmed = name.trim();
        if (!trimmed) {
          return;
        }

        onAdd(trimmed);
        setName("");
      }}
    >
      <label>
        참석자 직접 추가
        <input
          aria-label="참석자 추가"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="이름 입력"
        />
      </label>
      <button type="submit">
        명단에 추가
      </button>
    </form>
  );
}
