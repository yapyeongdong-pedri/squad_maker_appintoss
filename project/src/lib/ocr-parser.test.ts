import { normalizeOcrLines } from "./ocr-parser";

it("turns noisy OCR text into editable attendee names", () => {
  expect(normalizeOcrLines("1. Kim\n2. Lee \n\n 참석 ")).toEqual([
    "Kim",
    "Lee",
  ]);
});

it("filters out lines with special characters and keeps only name-like lines", () => {
  expect(
    normalizeOcrLines("홍길동?\n김:철수\n박!민수\n최 수진\nAhn Min\n출석"),
  ).toEqual(["최 수진", "Ahn Min"]);
});
