import {
  ErrorBoundary,
  Match,
  Switch,
  createEffect,
  createMemo,
} from "solid-js";
import { TACTICS_BY_ID } from "./data/tactics";
import { THEMES_BY_ID, getThemeForTactic } from "./data/themes";
import { createHashRouter } from "./router";
import { createSeenTacticsStore } from "./storage/seenTactics";
import { TacticPlayerView } from "./components/TacticPlayerView";
import { ThemeDetailView } from "./components/ThemeDetailView";
import { ThemeListView } from "./components/ThemeListView";

export function App() {
  const { route, navigateHome, navigateToTheme, navigateToTactic } =
    createHashRouter();
  const seenStore = createSeenTacticsStore();

  const activeTactic = createMemo(() => {
    const r = route();
    return r.kind === "tactic" ? TACTICS_BY_ID[r.id] : undefined;
  });

  const activeTheme = createMemo(() => {
    const r = route();
    return r.kind === "theme" ? THEMES_BY_ID[r.id] : undefined;
  });

  createEffect(() => {
    const tactic = activeTactic();
    if (tactic) {
      seenStore.markSeen(tactic.id);
    }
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
      <Switch
        fallback={
          <ThemeListView
            onSelectTheme={navigateToTheme}
            countUnseen={seenStore.countUnseen}
          />
        }
      >
        <Match when={activeTactic()} keyed>
          {(tactic) => {
            const parentTheme = getThemeForTactic(tactic.id);
            return (
              <TacticPlayerView
                tactic={tactic}
                backLabel={parentTheme ? "Takaisin" : "Teemat"}
                onBack={() =>
                  parentTheme
                    ? navigateToTheme(parentTheme.id)
                    : navigateHome()
                }
              />
            );
          }}
        </Match>
        <Match when={activeTheme()} keyed>
          {(theme) => (
            <ThemeDetailView
              theme={theme}
              isSeen={seenStore.isSeen}
              onBack={navigateHome}
              onSelectTactic={navigateToTactic}
            />
          )}
        </Match>
      </Switch>
    </ErrorBoundary>
  );
}
