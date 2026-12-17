import { ErrorBoundary, Show, createMemo } from "solid-js";
import { TACTICS_BY_ID } from "./data/tactics";
import { createHashRouter } from "./router";
import { TacticPlayerView } from "./components/TacticPlayerView";
import { ThemeListView } from "./components/ThemeListView";

export function App() {
  const { route, navigateHome, navigateToTactic } = createHashRouter();

  const activeTactic = createMemo(() => {
    const r = route();
    return r.kind === "tactic" ? TACTICS_BY_ID[r.id] : undefined;
  });

  return (
    <ErrorBoundary
      fallback={(err) => (
        <main class="error-shell">
          <h1>Sovelluksessa tapahtui virhe</h1>
          <p>{String(err)}</p>
          <button
            type="button"
            class="ctrl-btn ctrl-primary"
            onClick={() => window.location.reload()}
          >
            Päivitä sivu
          </button>
        </main>
      )}
    >
      <Show
        when={activeTactic()}
        keyed
        fallback={<ThemeListView onSelectTactic={navigateToTactic} />}
      >
        {(tactic) => (
          <TacticPlayerView tactic={tactic} onBack={navigateHome} />
        )}
      </Show>
    </ErrorBoundary>
  );
}
