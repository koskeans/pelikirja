import { For, Show } from "solid-js";
import { TACTICS_BY_ID } from "../data/tactics";
import type { ThemePlaylist } from "../schema/tactic";
import { MODE_LABELS, PitchModeGlyph } from "./PitchModeGlyph";

interface ThemeDetailViewProps {
  theme: ThemePlaylist;
  isSeen: (tacticId: string) => boolean;
  onBack: () => void;
  onSelectTactic: (id: string) => void;
}

export function ThemeDetailView(props: ThemeDetailViewProps) {
  return (
    <div class="theme-detail-shell" data-testid="theme-detail-view">
      <header class="top-bar">
        <button
          type="button"
          class="back-btn"
          data-testid="btn-back-home"
          aria-label="Takaisin teemoihin"
          onClick={props.onBack}
        >
          <svg
            viewBox="0 0 20 20"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12.5 4.5L7 10l5.5 5.5" />
          </svg>
          <span>Teemat</span>
        </button>

        <div class="top-title-wrap">
          <h1 class="top-title">{props.theme.title}</h1>
        </div>

        <div class="top-right">
          <span class="phase-counter">{props.theme.tacticIds.length}</span>
        </div>
      </header>

      <main class="theme-detail-body">
        <Show when={props.theme.summary}>
          <section class="principle-card" data-testid="theme-principle">
            <div class="principle-label">Pääperiaate</div>
            <p class="principle-text">{props.theme.summary}</p>
          </section>
        </Show>

        <div class="tactic-list">
          <For each={props.theme.tacticIds}>
            {(tacticId) => {
              const tactic = TACTICS_BY_ID[tacticId];
              if (!tactic) return null;
              const unseen = () => !props.isSeen(tactic.id);
              return (
                <button
                  type="button"
                  class={`tactic-card ${unseen() ? "tactic-card-unseen" : ""}`}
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
                  <Show when={unseen()}>
                    <span
                      class="unseen-badge"
                      data-testid={`tactic-unseen-${tactic.id}`}
                    >
                      Uusi
                    </span>
                  </Show>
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
      </main>
    </div>
  );
}
