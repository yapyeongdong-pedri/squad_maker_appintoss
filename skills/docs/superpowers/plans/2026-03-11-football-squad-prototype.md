# Football Squad Prototype Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a mobile-first web app that lets a football club organizer import attendees, assign players to 4 quarter-based formation boards, track quarter totals, and save a formation board as an image.

**Architecture:** Create a client-rendered React + TypeScript single-page app with local state persisted to `localStorage`. Keep the app split into focused feature modules for attendees, formations, quarter boards, quarter summary math, OCR parsing, and image export so each part can be tested independently. Use a single-screen mobile layout with a field board on top and attendee management / quarter summary panels below.

**Tech Stack:** Vite, React, TypeScript, Vitest, Testing Library, Zustand, React Hook Form, Tesseract.js, html-to-image

---

## File Structure

- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `vitest.config.ts`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/app/App.tsx`
- Create: `src/app/App.test.tsx`
- Create: `src/app/providers.tsx`
- Create: `src/styles/global.css`
- Create: `src/styles/tokens.css`
- Create: `src/types/domain.ts`
- Create: `src/lib/formation-presets.ts`
- Create: `src/lib/quarter-calculation.ts`
- Create: `src/lib/quarter-calculation.test.ts`
- Create: `src/lib/ocr-parser.ts`
- Create: `src/lib/ocr-parser.test.ts`
- Create: `src/lib/storage.ts`
- Create: `src/lib/storage.test.ts`
- Create: `src/lib/export-image.ts`
- Create: `src/store/use-squad-store.ts`
- Create: `src/store/use-squad-store.test.ts`
- Create: `src/features/attendees/AttendeePanel.tsx`
- Create: `src/features/attendees/AttendeeListEditor.tsx`
- Create: `src/features/attendees/AttendeeInputForm.tsx`
- Create: `src/features/attendees/AttendeeImageUpload.tsx`
- Create: `src/features/formations/FormationPicker.tsx`
- Create: `src/features/formations/QuarterTabs.tsx`
- Create: `src/features/board/FieldBoard.tsx`
- Create: `src/features/board/PositionSlot.tsx`
- Create: `src/features/board/PositionDrawer.tsx`
- Create: `src/features/summary/QuarterSummaryPanel.tsx`
- Create: `src/features/export/ExportButton.tsx`
- Create: `src/test/setup.ts`
- Create: `README.md`

## Assumptions

- This plan assumes a new project created from scratch.
- Quarter count is fixed at 4 for the prototype.
- Supported formation presets are `4-3-3`, `4-4-2`, `4-2-3-1`, and `4-1-2-3`.
- Each position can hold exactly one starter and one substitute per quarter.
- OCR is assistive only; users always get an editable review step before attendees are finalized.

## Chunk 1: Project Setup And Core Domain

### Task 1: Bootstrap The App Shell

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `vitest.config.ts`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/app/App.tsx`
- Create: `src/app/providers.tsx`
- Create: `src/styles/global.css`
- Create: `src/styles/tokens.css`
- Create: `src/test/setup.ts`

- [ ] **Step 1: Write the failing app shell test**

```tsx
import { render, screen } from "@testing-library/react";
import App from "./App";

it("renders the squad builder shell", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: /football squad builder/i })).toBeInTheDocument();
  expect(screen.getByRole("tab", { name: /q1/i })).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run src/app/App.test.tsx`
Expected: FAIL because the project files do not exist yet.

- [ ] **Step 3: Write the minimal project scaffolding**

```json
{
  "name": "football-squad-prototype",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "test": "vitest",
    "test:run": "vitest run"
  }
}
```

```tsx
export default function App() {
  return (
    <main>
      <h1>Football Squad Builder</h1>
      <div role="tablist" aria-label="Quarter tabs">
        <button role="tab" aria-selected="true">Q1</button>
        <button role="tab" aria-selected="false">Q2</button>
        <button role="tab" aria-selected="false">Q3</button>
        <button role="tab" aria-selected="false">Q4</button>
      </div>
    </main>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run src/app/App.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add package.json tsconfig.json vite.config.ts vitest.config.ts index.html src
git commit -m "chore: scaffold football squad prototype"
```

### Task 2: Define Domain Types And Formation Presets

**Files:**
- Create: `src/types/domain.ts`
- Create: `src/lib/formation-presets.ts`
- Test: `src/lib/quarter-calculation.test.ts`

- [ ] **Step 1: Write the failing formation preset test**

```ts
import { formationPresets } from "./formation-presets";

it("exposes four formation presets with eleven slots", () => {
  expect(formationPresets).toHaveLength(4);
  for (const preset of formationPresets) {
    expect(preset.positions).toHaveLength(11);
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run src/lib/quarter-calculation.test.ts`
Expected: FAIL because the preset module does not exist.

- [ ] **Step 3: Write minimal domain types and presets**

```ts
export type QuarterId = "Q1" | "Q2" | "Q3" | "Q4";

export interface Attendee {
  id: string;
  name: string;
}

export interface PositionAssignment {
  starterId: string | null;
  substituteId: string | null;
}
```

```ts
export const formationPresets = [
  { id: "4-3-3", positions: new Array(11).fill(null) },
  { id: "4-4-2", positions: new Array(11).fill(null) },
  { id: "4-2-3-1", positions: new Array(11).fill(null) },
  { id: "4-1-2-3", positions: new Array(11).fill(null) },
];
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run src/lib/quarter-calculation.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/types/domain.ts src/lib/formation-presets.ts src/lib/quarter-calculation.test.ts
git commit -m "feat: add football domain models and formation presets"
```

## Chunk 2: Quarter Math, Store, And Persistence

### Task 3: Implement Quarter Calculation Rules

**Files:**
- Create: `src/lib/quarter-calculation.ts`
- Create: `src/lib/quarter-calculation.test.ts`

- [ ] **Step 1: Write the failing quarter calculation tests**

```ts
import { calculateQuarterTotals } from "./quarter-calculation";

it("assigns one quarter when only a starter exists", () => {
  const totals = calculateQuarterTotals([
    { assignments: [{ starterId: "a", substituteId: null }] },
  ]);
  expect(totals["a"]).toBe(1);
});

it("splits a quarter evenly between starter and substitute", () => {
  const totals = calculateQuarterTotals([
    { assignments: [{ starterId: "a", substituteId: "b" }] },
  ]);
  expect(totals["a"]).toBe(0.5);
  expect(totals["b"]).toBe(0.5);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run src/lib/quarter-calculation.test.ts`
Expected: FAIL because `calculateQuarterTotals` is undefined.

- [ ] **Step 3: Write the minimal implementation**

```ts
export function calculateQuarterTotals(quarters) {
  return quarters.reduce((totals, quarter) => {
    for (const assignment of quarter.assignments) {
      if (assignment.starterId && assignment.substituteId) {
        totals[assignment.starterId] = (totals[assignment.starterId] ?? 0) + 0.5;
        totals[assignment.substituteId] = (totals[assignment.substituteId] ?? 0) + 0.5;
      } else if (assignment.starterId) {
        totals[assignment.starterId] = (totals[assignment.starterId] ?? 0) + 1;
      }
    }
    return totals;
  }, {});
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run src/lib/quarter-calculation.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/lib/quarter-calculation.ts src/lib/quarter-calculation.test.ts
git commit -m "feat: implement quarter participation calculations"
```

### Task 4: Add Local State And Browser Persistence

**Files:**
- Create: `src/store/use-squad-store.ts`
- Create: `src/store/use-squad-store.test.ts`
- Create: `src/lib/storage.ts`
- Create: `src/lib/storage.test.ts`

- [ ] **Step 1: Write the failing store persistence tests**

```ts
import { saveDraft, loadDraft } from "../lib/storage";

it("round-trips a saved squad draft", () => {
  const draft = { attendees: [{ id: "1", name: "Kim" }], quarters: [] };
  saveDraft(draft);
  expect(loadDraft()).toEqual(draft);
});
```

```ts
import { useSquadStore } from "./use-squad-store";

it("adds attendees and assigns a starter", () => {
  const store = useSquadStore.getState();
  store.addAttendee("Kim");
  const attendeeId = useSquadStore.getState().attendees[0].id;
  store.assignStarter({ quarterId: "Q1", positionId: "GK", attendeeId });
  expect(useSquadStore.getState().quarters.Q1.assignments.GK.starterId).toBe(attendeeId);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run src/lib/storage.test.ts src/store/use-squad-store.test.ts`
Expected: FAIL because storage helpers and store do not exist.

- [ ] **Step 3: Write the minimal storage and Zustand store**

```ts
const STORAGE_KEY = "football-squad-prototype";

export function saveDraft(draft: unknown) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
}

export function loadDraft() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}
```

```ts
export const useSquadStore = create((set) => ({
  attendees: [],
  quarters: createInitialQuarters(),
  addAttendee: (name: string) => set((state) => ({
    attendees: [...state.attendees, { id: crypto.randomUUID(), name }],
  })),
  assignStarter: ({ quarterId, positionId, attendeeId }) => set((state) => ({
    quarters: {
      ...state.quarters,
      [quarterId]: {
        ...state.quarters[quarterId],
        assignments: {
          ...state.quarters[quarterId].assignments,
          [positionId]: {
            ...state.quarters[quarterId].assignments[positionId],
            starterId: attendeeId,
          },
        },
      },
    },
  })),
}));
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run src/lib/storage.test.ts src/store/use-squad-store.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/lib/storage.ts src/lib/storage.test.ts src/store/use-squad-store.ts src/store/use-squad-store.test.ts
git commit -m "feat: add squad store and browser persistence"
```

## Chunk 3: Attendees And OCR Editing Flow

### Task 5: Build Manual Attendee Entry And Editable OCR Parsing

**Files:**
- Create: `src/lib/ocr-parser.ts`
- Create: `src/lib/ocr-parser.test.ts`
- Create: `src/features/attendees/AttendeePanel.tsx`
- Create: `src/features/attendees/AttendeeListEditor.tsx`
- Create: `src/features/attendees/AttendeeInputForm.tsx`
- Create: `src/features/attendees/AttendeeImageUpload.tsx`
- Modify: `src/app/App.tsx`

- [ ] **Step 1: Write the failing OCR parser tests**

```ts
import { normalizeOcrLines } from "./ocr-parser";

it("turns noisy OCR text into editable attendee names", () => {
  expect(normalizeOcrLines("1. Kim\n2. Lee \n\n 참석 ")).toEqual(["Kim", "Lee"]);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run src/lib/ocr-parser.test.ts`
Expected: FAIL because OCR parser helpers do not exist.

- [ ] **Step 3: Implement the parser and attendee editing components**

```ts
export function normalizeOcrLines(raw: string) {
  return raw
    .split("\n")
    .map((line) => line.replace(/^\s*\d+[.)]?\s*/, "").trim())
    .filter((line) => line.length > 0)
    .filter((line) => !["참석", "출석"].includes(line));
}
```

```tsx
export function AttendeeListEditor({ names, onChange }) {
  return names.map((name, index) => (
    <input
      key={index}
      value={name}
      onChange={(event) => onChange(index, event.target.value)}
      aria-label={`attendee-${index}`}
    />
  ));
}
```

```tsx
export function AttendeePanel() {
  return (
    <section>
      <h2>Attendees</h2>
      <AttendeeImageUpload />
      <AttendeeInputForm />
      <AttendeeListEditor />
    </section>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- --run src/lib/ocr-parser.test.ts src/app/App.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/lib/ocr-parser.ts src/lib/ocr-parser.test.ts src/features/attendees src/app/App.tsx
git commit -m "feat: add editable attendee entry and OCR review flow"
```

## Chunk 4: Quarter Board, Summary, And Image Export

### Task 6: Build Quarter Tabs, Formation Picker, And Field Board

**Files:**
- Create: `src/features/formations/QuarterTabs.tsx`
- Create: `src/features/formations/FormationPicker.tsx`
- Create: `src/features/board/FieldBoard.tsx`
- Create: `src/features/board/PositionSlot.tsx`
- Create: `src/features/board/PositionDrawer.tsx`
- Modify: `src/app/App.tsx`
- Test: `src/app/App.test.tsx`

- [ ] **Step 1: Extend the failing UI test**

```tsx
it("shows starter and substitute names in a position slot", () => {
  render(<App />);
  expect(screen.getByText(/starter/i)).toBeInTheDocument();
  expect(screen.getByText(/sub/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run src/app/App.test.tsx`
Expected: FAIL because the field board and slot UI are not rendered.

- [ ] **Step 3: Implement the quarter board UI**

```tsx
export function PositionSlot({ starterName, substituteName, onOpen }) {
  return (
    <button onClick={onOpen}>
      <strong>{starterName ?? "Starter"}</strong>
      <small>{substituteName ?? "Sub"}</small>
    </button>
  );
}
```

```tsx
export function FieldBoard() {
  return (
    <section aria-label="Football field board">
      {positions.map((position) => (
        <PositionSlot key={position.id} {...position} />
      ))}
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run src/app/App.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/features/formations src/features/board src/app/App.tsx src/app/App.test.tsx
git commit -m "feat: add quarter board and formation editing UI"
```

### Task 7: Add Quarter Summary And Image Export

**Files:**
- Create: `src/features/summary/QuarterSummaryPanel.tsx`
- Create: `src/features/export/ExportButton.tsx`
- Create: `src/lib/export-image.ts`
- Modify: `src/app/App.tsx`
- Test: `src/app/App.test.tsx`

- [ ] **Step 1: Write the failing export and summary tests**

```tsx
it("shows attendee quarter totals", () => {
  render(<App />);
  expect(screen.getByText(/2\.5 quarter/i)).toBeInTheDocument();
});
```

```ts
import { exportNodeAsPng } from "./export-image";

it("requests a png export with the board element", async () => {
  const node = document.createElement("div");
  await exportNodeAsPng(node, "q1-board");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run src/app/App.test.tsx src/lib/export-image.ts`
Expected: FAIL because summary and export helpers do not exist.

- [ ] **Step 3: Implement the summary panel and export helper**

```ts
import { toPng } from "html-to-image";

export async function exportNodeAsPng(node: HTMLElement, filename: string) {
  const dataUrl = await toPng(node);
  const link = document.createElement("a");
  link.download = `${filename}.png`;
  link.href = dataUrl;
  link.click();
}
```

```tsx
export function QuarterSummaryPanel({ totals }) {
  return (
    <section>
      <h2>Quarter Totals</h2>
      {totals.map(({ name, total }) => (
        <p key={name}>{name} {total} quarter</p>
      ))}
    </section>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- --run src/app/App.test.tsx`
Expected: PASS

- [ ] **Step 5: Run the full verification suite**

Run: `npm run test:run`
Expected: PASS

Run: `npm run build`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/features/summary src/features/export src/lib/export-image.ts src/app/App.tsx src/app/App.test.tsx
git commit -m "feat: add quarter summary and image export"
```

### Task 8: Document Usage And Known Prototype Limits

**Files:**
- Create: `README.md`

- [ ] **Step 1: Write the failing doc checklist**

```md
- setup
- run locally
- OCR editing flow
- quarter rules
- image export
- prototype limitations
```

- [ ] **Step 2: Verify the doc topics are not yet covered**

Run: `rg -n "OCR editing flow|prototype limitations|quarter rules" README.md`
Expected: no matches because `README.md` does not exist yet.

- [ ] **Step 3: Write the README**

```md
# Football Squad Prototype

## Local Development

```bash
npm install
npm run dev
```

## Prototype Rules

- 4 quarters
- 4 formation presets
- starter only = 1 quarter
- starter + substitute = 0.5 each
```

- [ ] **Step 4: Verify the docs exist**

Run: `rg -n "OCR editing flow|prototype limitations|quarter rules" README.md`
Expected: matching lines found

- [ ] **Step 5: Commit**

```bash
git add README.md
git commit -m "docs: add football squad prototype usage guide"
```

## Notes For Execution

- Use `@superpowers/test-driven-development` before each implementation task.
- Use `@superpowers/verification-before-completion` before claiming success.
- Keep components small and focused; split files if any file grows past a comfortable single-purpose size.
- Prefer tappable assignment flows over drag-and-drop if mobile usability becomes awkward during implementation.
- If OCR integration becomes unstable in-browser, keep the editable OCR review UI and stub the parser with a manual paste fallback rather than expanding scope.

Plan complete and saved to `docs/superpowers/plans/2026-03-11-football-squad-prototype.md`. Ready to execute?
