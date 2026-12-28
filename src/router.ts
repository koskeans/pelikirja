import { createSignal, onCleanup } from "solid-js";
import { TACTICS_BY_ID } from "./data/tactics";
import { THEMES_BY_ID } from "./data/themes";

export type Route =
  | { kind: "home" }
  | { kind: "theme"; id: string }
  | { kind: "tactic"; id: string }
  | { kind: "drills" }
  | { kind: "drill"; id: string };

function safeDecode(segment: string): string | null {
  try {
    return decodeURIComponent(segment);
  } catch {
    return null;
  }
}

export function parseHash(hash: string): Route {
  const cleaned = hash.replace(/^#/, "");

  if (/^\/drills\/?$/.test(cleaned)) {
    return { kind: "drills" };
  }

  const drillMatch = /^\/drills\/([^/]+)$/.exec(cleaned);
  if (drillMatch) {
    const rawSegment = drillMatch[1];
    return { kind: "drill", id: safeDecode(rawSegment) ?? rawSegment };
  }

  const tacticMatch = /^\/tactic\/([^/]+)$/.exec(cleaned);
  if (tacticMatch) {
    const id = safeDecode(tacticMatch[1]);
    if (id && TACTICS_BY_ID[id]) {
      return { kind: "tactic", id };
    }
  }

  const themeMatch = /^\/theme\/([^/]+)$/.exec(cleaned);
  if (themeMatch) {
    const id = safeDecode(themeMatch[1]);
    if (id && THEMES_BY_ID[id]) {
      return { kind: "theme", id };
    }
  }

  return { kind: "home" };
}

export function createHashRouter() {
  const [route, setRoute] = createSignal<Route>(parseHash(window.location.hash));

  const onHashChange = () => {
    setRoute(parseHash(window.location.hash));
  };

  window.addEventListener("hashchange", onHashChange);
  onCleanup(() => window.removeEventListener("hashchange", onHashChange));

  const navigateHome = () => {
    window.location.hash = "#/";
  };

  const navigateToTheme = (id: string) => {
    window.location.hash = `#/theme/${encodeURIComponent(id)}`;
  };

  const navigateToTactic = (id: string) => {
    window.location.hash = `#/tactic/${encodeURIComponent(id)}`;
  };

  const navigateToDrills = () => {
    window.location.hash = "#/drills";
  };

  const navigateToDrill = (id: string) => {
    window.location.hash = `#/drills/${encodeURIComponent(id)}`;
  };

  return {
    route,
    navigateHome,
    navigateToTheme,
    navigateToTactic,
    navigateToDrills,
    navigateToDrill,
  };
}
