import { createSignal } from "solid-js";

const STORAGE_KEY = "pelikirja:seen-tactics:v1";

function readSeenFromStorage(): Set<string> {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return new Set();
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(
      parsed.filter((item): item is string => typeof item === "string")
    );
  } catch {
    return new Set();
  }
}

function writeSeenToStorage(seen: ReadonlySet<string>): void {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...seen]));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function createSeenTacticsStore() {
  const [seenIds, setSeenIds] = createSignal<ReadonlySet<string>>(
    readSeenFromStorage()
  );

  const isSeen = (tacticId: string): boolean => seenIds().has(tacticId);

  const countUnseen = (tacticIds: readonly string[]): number => {
    const seen = seenIds();
    let count = 0;
    for (const id of tacticIds) {
      if (!seen.has(id)) count++;
    }
    return count;
  };

  const markSeen = (tacticId: string): void => {
    const current = seenIds();
    if (current.has(tacticId)) return;
    const next = new Set(current);
    next.add(tacticId);
    setSeenIds(next);
    writeSeenToStorage(next);
  };

  return { seenIds, isSeen, countUnseen, markSeen };
}
