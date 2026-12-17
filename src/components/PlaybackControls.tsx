import type { PlaybackSpeed } from "../engine/playback";

interface PlaybackControlsProps {
  canPrev: boolean;
  canNext: boolean;
  isPlaying: boolean;
  autoAdvance: boolean;
  speed: PlaybackSpeed;
  onPrev: () => void;
  onPlayToggle: () => void;
  onNext: () => void;
  onAutoToggle: () => void;
  onSpeedToggle: () => void;
}

export function PlaybackControls(props: PlaybackControlsProps) {
  return (
    <footer class="controls-bar" data-testid="playback-controls">
      <button
        type="button"
        class="ctrl-btn"
        data-testid="btn-prev"
        aria-label="Edellinen vaihe"
        disabled={!props.canPrev}
        onClick={props.onPrev}
      >
        ◀ Edell.
      </button>

      <button
        type="button"
        class="ctrl-btn ctrl-primary"
        data-testid="btn-play"
        aria-label={props.isPlaying ? "Tauko" : "Toista"}
        onClick={props.onPlayToggle}
      >
        {props.isPlaying ? "❚❚ Tauko" : "▶ Toista"}
      </button>

      <button
        type="button"
        class="ctrl-btn"
        data-testid="btn-next"
        aria-label="Seuraava vaihe"
        disabled={!props.canNext}
        onClick={props.onNext}
      >
        Seur. ▶
      </button>

      <button
        type="button"
        class={`ctrl-btn ${props.autoAdvance ? "ctrl-active" : ""}`}
        data-testid="btn-auto"
        aria-label="Automaattinen askellus"
        aria-pressed={props.autoAdvance}
        onClick={props.onAutoToggle}
      >
        Auto
      </button>

      <button
        type="button"
        class={`ctrl-btn ${props.speed === 0.5 ? "ctrl-active" : ""}`}
        data-testid="btn-speed"
        aria-label="Toistonopeus"
        onClick={props.onSpeedToggle}
      >
        {props.speed === 0.5 ? "0.5x" : "1x"}
      </button>
    </footer>
  );
}
