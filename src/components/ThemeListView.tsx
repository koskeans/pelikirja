import { For, Show, createMemo } from "solid-js";
import { TACTICS_BY_ID } from "../data/tactics";
import { THEMES } from "../data/themes";
import type { PitchMode, ThemePlaylist } from "../schema/tactic";

interface ThemeListViewProps {
  onSelectTactic: (id: string) => void;
}

const MODE_LABELS: Record<PitchMode, string> = {
  full: "11v11",
  half: "Puolikenttä",
  plain: "Vihreä tausta",
};

function ThemeSection(props: {
  theme: ThemePlaylist;
  onSelectTactic: (id: string) => void;
}) {
  return (
    <section class="theme-section" data-testid={`theme-${props.theme.id}`}>
      <h2 class="theme-title">{props.theme.title}</h2>
      <div class="tactic-list">
        <For each={props.theme.tacticIds}>
          {(tacticId) => {
            const tactic = TACTICS_BY_ID[tacticId];
            if (!tactic) return null;
            return (
              <button
                type="button"
                class="tactic-card"
                data-testid={`tactic-card-${tactic.id}`}
                onClick={() => props.onSelectTactic(tactic.id)}
              >
                <div class="tactic-card-title">{tactic.title}</div>
                <div class="tactic-card-meta">
                  <span class="meta-badge">{MODE_LABELS[tactic.pitchMode]}</span>
                  <span class="meta-phases">
                    {tactic.phases.length} vaihetta
                  </span>
                </div>
              </button>
            );
          }}
        </For>
      </div>
    </section>
  );
}

export function ThemeListView(props: ThemeListViewProps) {
  const activeThemes = createMemo(() =>
    THEMES.filter((t) => t.status === "active")
  );
  const archivedThemes = createMemo(() =>
    THEMES.filter((t) => t.status === "archived")
  );

  return (
    <main class="home-shell" data-testid="home-view">
      <header class="home-header">
        <h1 class="home-title">Pelikirja</h1>
        <p class="home-subtitle">Harjoitusjakson teemat ja pelitaktiikat</p>
      </header>

      <div class="home-content">
        <For each={activeThemes()}>
          {(theme) => (
            <ThemeSection
              theme={theme}
              onSelectTactic={props.onSelectTactic}
            />
          )}
        </For>

        <Show when={archivedThemes().length > 0}>
          <details class="archived-details" data-testid="archived-themes">
            <summary class="archived-summary">
              Arkistoidut teemat ({archivedThemes().length})
            </summary>
            <div class="archived-body">
              <For each={archivedThemes()}>
                {(theme) => (
                  <ThemeSection
                    theme={theme}
                    onSelectTactic={props.onSelectTactic}
                  />
                )}
              </For>
            </div>
          </details>
        </Show>
      </div>
    </main>
  );
}
