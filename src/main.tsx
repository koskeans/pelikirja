import { render } from "solid-js/web";
import { App } from "./App";
import "./styles/app.css";

const PRELOAD_RELOAD_KEY = "pelikirja:preload-reload-at";
const PRELOAD_RELOAD_COOLDOWN_MS = 15_000;

window.addEventListener("vite:preloadError", (event) => {
  const now = Date.now();
  let lastReload = 0;
  try {
    const raw = window.sessionStorage.getItem(PRELOAD_RELOAD_KEY);
    if (raw) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed)) {
        lastReload = parsed;
      }
    }
  } catch {
    // Ignore storage access errors (private browsing / restricted environments)
  }

  if (now - lastReload < PRELOAD_RELOAD_COOLDOWN_MS) {
    return;
  }

  try {
    window.sessionStorage.setItem(PRELOAD_RELOAD_KEY, String(now));
  } catch {
    // Ignore storage write errors
  }

  event.preventDefault();
  window.location.reload();
});

const root = document.getElementById("root");
if (root) {
  render(() => <App />, root);
}
