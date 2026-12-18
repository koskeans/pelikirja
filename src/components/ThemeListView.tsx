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

function PitchModeGlyph(props: { mode: PitchMode }) {
  return (
    <span class="tactic-glyph" aria-hidden="true">
      <svg viewBox="0 0 28 36" width="24" height="30" fill="none">
        <rect
          x="1.5"
          y="1.5"
          width="25"
          height="33"
          rx="3"
          fill="#134F2C"
          stroke="rgba(255,255,255,0.28)"
          stroke-width="1.2"
        />
        <Show when={props.mode === "full"}>
          <line
            x1="2"
            y1="18"
            x2="26"
            y2="18"
            stroke="rgba(255,255,255,0.65)"
            stroke-width="1"
          />
          <circle
            cx="14"
            cy="18"
            r="4"
            stroke="rgba(255,255,255,0.65)"
            stroke-width="1"
          />
          <rect
            x="8"
            y="2"
            width="12"
            height="5"
            stroke="rgba(255,255,255,0.55)"
            stroke-width="1"
          />
          <rect
            x="8"
            y="29"
            width="12"
            height="5"
            stroke="rgba(255,255,255,0.55)"
            stroke-width="1"
          />
        </Show>
        <Show when={props.mode === "half"}>
          <rect
            x="7"
            y="2"
            width="14"
            height="8"
            stroke="rgba(255,255,255,0.7)"
            stroke-width="1"
          />
          <path
            d="M 9 34 A 5 5 0 0 1 19 34"
            stroke="rgba(255,255,255,0.65)"
            stroke-width="1"
          />
          <circle cx="10" cy="18" r="2" fill="#C6F135" />
          <circle cx="18" cy="18" r="2" fill="#C6F135" />
        </Show>
        <Show when={props.mode === "plain"}>
          <circle cx="9" cy="14" r="2" fill="#C6F135" />
          <circle cx="19" cy="14" r="2" fill="#C6F135" />
          <circle cx="14" cy="24" r="2" fill="rgba(255,255,255,0.75)" />
        </Show>
      </svg>
    </span>
  );
}

function ThemeSection(props: {
  theme: ThemePlaylist;
  onSelectTactic: (id: string) => void;
}) {
  return (
    <section class="theme-section" data-testid={`theme-${props.theme.id}`}>
      <div class="theme-header">
        <span class="theme-accent-bar" aria-hidden="true" />
        <h2 class="theme-title">{props.theme.title}</h2>
        <span class="theme-count">{props.theme.tacticIds.length}</span>
      </div>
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
                <PitchModeGlyph mode={tactic.pitchMode} />
                <div class="tactic-card-body">
                  <div class="tactic-card-title">{tactic.title}</div>
                  <div class="tactic-card-meta">
                    <span class="meta-mode">
                      {MODE_LABELS[tactic.pitchMode]}
                    </span>
                    <span class="meta-sep" aria-hidden="true">
                      ·
                    </span>
                    <span class="meta-phases">
                      {tactic.phases.length} vaihetta
                    </span>
                  </div>
                </div>
                <span class="tactic-chevron" aria-hidden="true">
                  <svg
                    viewBox="0 0 20 20"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M7.5 4.5L13 10l-5.5 5.5" />
                  </svg>
                </span>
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
        <div class="brand-row">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
              <rect
                x="2"
                y="2"
                width="20"
                height="20"
                rx="4"
                stroke="#C6F135"
                stroke-width="1.8"
              />
              <line
                x1="2"
                y1="12"
                x2="22"
                y2="12"
                stroke="#C6F135"
                stroke-width="1.4"
                opacity="0.7"
              />
              <circle
                cx="12"
                cy="12"
                r="3.2"
                stroke="#C6F135"
                stroke-width="1.4"
              />
            </svg>
          </span>
          <h1 class="home-title">Pelikirja</h1>
        </div>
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
