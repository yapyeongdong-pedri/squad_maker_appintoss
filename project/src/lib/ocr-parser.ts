export function normalizeOcrLines(raw: string) {
  const namePattern = /^[A-Za-z가-힣\s]+$/;

  return raw
    .split("\n")
    .map((line) => line.replace(/^\s*\d+[.)]?\s*/, "").replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .filter((line) => !["참석", "출석", "이름"].includes(line))
    .filter((line) => namePattern.test(line));
}
