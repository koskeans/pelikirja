import { createSignal, onCleanup } from "solid-js";
import { TACTICS_BY_ID } from "./data/tactics";

export type Route = { kind: "home" } | { kind: "tactic"; id: string };

export function parseHash(hash: string): Route {
  const cleaned = hash.replace(/^#/, "");
  const match = /^\/tactic\/([^/]+)$/.exec(cleaned);
  if (match) {
    const id = decodeURIComponent(match[1]);
    if (TACTICS_BY_ID[id]) {
      return { kind: "tactic", id };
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

  const navigateToTactic = (id: string) => {
    window.location.hash = `#/tactic/${encodeURIComponent(id)}`;
  };

  return { route, navigateHome, navigateToTactic };
}
