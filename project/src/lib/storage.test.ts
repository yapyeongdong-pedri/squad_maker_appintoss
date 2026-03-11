import { beforeEach, expect, it } from "vitest";
import { loadDraft, saveDraft } from "./storage";

beforeEach(() => {
  localStorage.clear();
});

it("round-trips a saved squad draft", () => {
  const draft = { attendees: [{ id: "1", name: "Kim" }], quarters: [] };

  saveDraft(draft);

  expect(loadDraft()).toEqual(draft);
});
