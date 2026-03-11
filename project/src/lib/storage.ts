import type { SquadDraft } from "../types/domain";

const STORAGE_KEY = "football-squad-prototype";

export function saveDraft(draft: SquadDraft | unknown) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
}

export function loadDraft<T = SquadDraft>() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as T) : null;
}
