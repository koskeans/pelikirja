import { Show, createMemo, createSignal } from "solid-js";
import type { Tactic } from "../schema/tactic";
import { createPlaybackController } from "../engine/playback";
import { stateAt } from "../engine/stateAt";
import { CalloutBand } from "./CalloutBand";
import { PitchCanvas } from "./PitchCanvas";
import { PlaybackControls, type PrimaryActionMode } from "./PlaybackControls";

interface TacticPlayerViewProps {
  tactic: Tactic;
  backLabel?: string;
  onBack: () => void;
}

export function TacticPlayerView(props: TacticPlayerViewProps) {
  const ctrl = createPlaybackController(props.tactic);
  const [showGrid, setShowGrid] = createSignal(false);

  const frame = createMemo(() =>
    stateAt(props.tactic, ctrl.phaseIndex(), ctrl.progress())
  );

  const activePhase = createMemo(
    () => props.tactic.phases[ctrl.phaseIndex()]
  );

  const canRestart = createMemo(
    () => ctrl.phaseIndex() > 0 || ctrl.progress() > 0 || ctrl.isPlaying()
  );

  const primaryMode = createMemo<PrimaryActionMode>(() => {
    if (ctrl.isPlaying()) return "pause";
    if (ctrl.progress() >= 1) {
      return ctrl.phaseIndex() < props.tactic.phases.length - 1
        ? "next"
        : "replay";
    }
    return "play";
  });

  return (
    <div class="player-shell" data-testid="tactic-player-view">
      <header class="top-bar">
        <button
          type="button"
          class="back-btn"
          data-testid="btn-back"
          aria-label="Takaisin pelikirjaan"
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
          <span>{props.backLabel ?? "Teemat"}</span>
        </button>

        <div class="top-title-wrap">
          <h1 class="top-title">{props.tactic.title}</h1>
        </div>

        <div class="top-right">
          <span class="phase-counter" data-testid="phase-counter">
            {ctrl.phaseIndex() + 1} / {props.tactic.phases.length}
          </span>
          <Show when={import.meta.env.DEV}>
            <button
              type="button"
              class={`grid-toggle ${showGrid() ? "ctrl-active" : ""}`}
              data-testid="btn-dev-grid"
              onClick={() => setShowGrid((v) => !v)}
            >
              Grid
            </button>
          </Show>
        </div>
      </header>

      <PitchCanvas
        tactic={props.tactic}
        frame={frame}
        showGrid={showGrid}
      />

      <CalloutBand
        title={activePhase().title}
        instruction={activePhase().instruction}
        phaseIndex={ctrl.phaseIndex()}
        phaseCount={props.tactic.phases.length}
        progress={ctrl.progress()}
        onSelectPhase={ctrl.goToPhase}
      />

      <PlaybackControls
        canRestart={canRestart()}
        primaryMode={primaryMode()}
        onRestart={ctrl.restart}
        onPrimaryAction={ctrl.togglePlay}
      />
    </div>
  );
}
