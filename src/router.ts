import { createSignal, onCleanup } from "solid-js";
import { TACTICS_BY_ID } from "./data/tactics";
import { THEMES_BY_ID } from "./data/themes";

export type Route =
  | { kind: "home" }
  | { kind: "theme"; id: string }
  | { kind: "tactic"; id: string };

export function parseHash(hash: string): Route {
  const cleaned = hash.replace(/^#/, "");
  const tacticMatch = /^\/tactic\/([^/]+)$/.exec(cleaned);
  if (tacticMatch) {
    const id = decodeURIComponent(tacticMatch[1]);
    if (TACTICS_BY_ID[id]) {
      return { kind: "tactic", id };
    }
  }
  const themeMatch = /^\/theme\/([^/]+)$/.exec(cleaned);
  if (themeMatch) {
    const id = decodeURIComponent(themeMatch[1]);
    if (THEMES_BY_ID[id]) {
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

  return { route, navigateHome, navigateToTheme, navigateToTactic };
}
