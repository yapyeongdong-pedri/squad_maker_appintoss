import { exportNodeAsPng } from "../../lib/export-image";

interface ExportButtonProps {
  targetRef: React.RefObject<HTMLElement | null>;
  filename: string;
}

export function ExportButton({ targetRef, filename }: ExportButtonProps) {
  return (
    <button
      type="button"
      onClick={() => {
        if (!targetRef.current) {
          return;
        }

        void exportNodeAsPng(targetRef.current, filename);
      }}
    >
      이미지 저장
    </button>
  );
}
