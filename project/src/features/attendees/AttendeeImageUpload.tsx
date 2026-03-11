import { useState } from "react";
import { normalizeOcrLines } from "../../lib/ocr-parser";
import { recognizeKoreanText } from "../../lib/ocr-service";
import type { Attendee } from "../../types/domain";

interface AttendeeImageUploadProps {
  attendees: Attendee[];
  onReplace: (names: string[]) => void;
}

export function AttendeeImageUpload({
  attendees,
  onReplace,
}: AttendeeImageUploadProps) {
  const [ocrText, setOcrText] = useState("");
  const [isReading, setIsReading] = useState(false);

  async function handleFileChange(file: File | null) {
    if (!file) {
      return;
    }

    try {
      setIsReading(true);
      let recognizedText = "";

      try {
        recognizedText = await recognizeKoreanText(file);
      } catch {
        const { createWorker } = await import("tesseract.js");
        const worker = await createWorker("kor+eng");
        const result = await worker.recognize(file);
        await worker.terminate();
        recognizedText = result.data.text;
      }

      setOcrText(recognizedText);
      onReplace(normalizeOcrLines(recognizedText));
    } catch {
      setOcrText(attendees.map((attendee) => attendee.name).join("\n"));
    } finally {
      setIsReading(false);
    }
  }

  return (
    <section className="ocr-panel">
      <label>
        참석 체크 화면 업로드
        <input
          aria-label="참석자 이미지 업로드"
          type="file"
          accept="image/*"
          onChange={(event) => handleFileChange(event.target.files?.[0] ?? null)}
        />
      </label>
      <label>
        인식 결과
        <textarea
          aria-label="OCR 결과"
          rows={5}
          value={ocrText}
          onChange={(event) => setOcrText(event.target.value)}
          placeholder="이름을 수정한 뒤 명단에 반영하세요."
        />
      </label>
      <button type="button" onClick={() => onReplace(normalizeOcrLines(ocrText))}>
        인식 결과 반영
      </button>
      {isReading ? <p>이미지를 읽는 중입니다...</p> : null}
    </section>
  );
}
