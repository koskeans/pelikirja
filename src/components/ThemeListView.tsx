import { For, Show, createMemo } from "solid-js";
import { TACTICS_BY_ID } from "../data/tactics";
import { THEMES } from "../data/themes";
import type { PitchMode, ThemePlaylist } from "../schema/tactic";
import { PitchModeGlyph } from "./PitchModeGlyph";

interface ThemeListViewProps {
  onSelectTheme: (id: string) => void;
  countUnseen: (tacticIds: readonly string[]) => number;
}

function getPrimaryPitchMode(theme: ThemePlaylist): PitchMode {
  const firstTactic = TACTICS_BY_ID[theme.tacticIds[0]];
  return firstTactic?.pitchMode ?? "half";
}

function formatTacticCount(count: number): string {
  return count === 1 ? "1 animaatio" : `${count} animaatiota`;
}

function formatUnseenCount(count: number): string {
  return count === 1 ? "1 uusi" : `${count} uutta`;
}

function ThemeCard(props: {
  theme: ThemePlaylist;
  unseenCount: number;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      type="button"
      class={`theme-card ${props.unseenCount > 0 ? "theme-card-unseen" : ""}`}
      data-testid={`theme-card-${props.theme.id}`}
      onClick={() => props.onSelect(props.theme.id)}
    >
      <div class="theme-card-top">
        <PitchModeGlyph mode={getPrimaryPitchMode(props.theme)} />
        <Show
          when={props.unseenCount > 0}
          fallback={
            <span class="theme-card-chevron" aria-hidden="true">
              <svg
                viewBox="0 0 20 20"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M7.5 4.5L13 10l-5.5 5.5" />
              </svg>
            </span>
          }
        >
          <span
            class="unseen-badge"
            data-testid={`theme-unseen-${props.theme.id}`}
          >
            {formatUnseenCount(props.unseenCount)}
          </span>
        </Show>
      </div>
      <div class="theme-card-footer">
        <h2 class="theme-card-title">{props.theme.title}</h2>
        <span class="theme-card-count">
          {formatTacticCount(props.theme.tacticIds.length)}
        </span>
      </div>
    </button>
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
        <p class="home-subtitle">Valitse teema harjoitteluun</p>
      </header>

      <div class="home-content">
        <section class="theme-grid" aria-label="Aktiiviset teemat">
          <For each={activeThemes()}>
            {(theme) => (
              <ThemeCard
                theme={theme}
                unseenCount={props.countUnseen(theme.tacticIds)}
                onSelect={props.onSelectTheme}
              />
            )}
          </For>
        </section>

        <Show when={archivedThemes().length > 0}>
          <details class="archived-details" data-testid="archived-themes">
            <summary class="archived-summary">
              Arkistoidut teemat ({archivedThemes().length})
            </summary>
            <div class="archived-body">
              <div class="theme-grid">
                <For each={archivedThemes()}>
                  {(theme) => (
                    <ThemeCard
                      theme={theme}
                      unseenCount={props.countUnseen(theme.tacticIds)}
                      onSelect={props.onSelectTheme}
                    />
                  )}
                </For>
              </div>
            </div>
          </details>
        </Show>
      </div>
    </main>
  );
}
