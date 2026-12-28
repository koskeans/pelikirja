import {
  ErrorBoundary,
  Match,
  Suspense,
  Switch,
  createEffect,
  createMemo,
  lazy,
} from "solid-js";
import { TACTICS_BY_ID } from "./data/tactics";
import { THEMES_BY_ID, getThemeForTactic } from "./data/themes";
import { createHashRouter } from "./router";
import { createSeenTacticsStore } from "./storage/seenTactics";
import { TacticPlayerView } from "./components/TacticPlayerView";
import { ThemeDetailView } from "./components/ThemeDetailView";
import { ThemeListView } from "./components/ThemeListView";

const DrillLibraryView = lazy(() =>
  import("./components/DrillLibraryView").then((m) => ({
    default: m.DrillLibraryView,
  }))
);

const DrillDetailView = lazy(() =>
  import("./components/DrillDetailView").then((m) => ({
    default: m.DrillDetailView,
  }))
);

export function App() {
  const {
    route,
    navigateHome,
    navigateToTheme,
    navigateToTactic,
    navigateToDrills,
    navigateToDrill,
  } = createHashRouter();
  const seenStore = createSeenTacticsStore();

  const activeTactic = createMemo(() => {
    const r = route();
    return r.kind === "tactic" ? TACTICS_BY_ID[r.id] : undefined;
  });

  const activeTheme = createMemo(() => {
    const r = route();
    return r.kind === "theme" ? THEMES_BY_ID[r.id] : undefined;
  });

  const activeDrillId = createMemo(() => {
    const r = route();
    return r.kind === "drill" ? r.id : undefined;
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
      <Suspense fallback={<main class="loading-shell">Ladataan...</main>}>
        <Switch
          fallback={
            <ThemeListView
              onSelectTheme={navigateToTheme}
              countUnseen={seenStore.countUnseen}
            />
          }
        >
          <Match when={route().kind === "drills"}>
            <DrillLibraryView onSelectDrill={navigateToDrill} />
          </Match>
          <Match when={activeDrillId()} keyed>
            {(drillId) => (
              <DrillDetailView
                drillId={drillId}
                onBackToLibrary={navigateToDrills}
              />
            )}
          </Match>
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
      </Suspense>
    </ErrorBoundary>
  );
}
