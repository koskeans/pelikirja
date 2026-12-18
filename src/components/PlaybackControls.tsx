import { Show } from "solid-js";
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
        class={`ctrl-btn ctrl-util ${props.autoAdvance ? "ctrl-active" : ""}`}
        data-testid="btn-auto"
        aria-label="Automaattinen askellus"
        aria-pressed={props.autoAdvance}
        onClick={props.onAutoToggle}
      >
        <svg
          viewBox="0 0 20 20"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M14 3l3 3-3 3" />
          <path d="M3 10V9a3 3 0 0 1 3-3h11" />
          <path d="M6 17l-3-3 3-3" />
          <path d="M17 10v1a3 3 0 0 1-3 3H3" />
        </svg>
        <span>Auto</span>
      </button>

      <div class="ctrl-transport">
        <button
          type="button"
          class="ctrl-btn ctrl-step"
          data-testid="btn-prev"
          aria-label="Edellinen vaihe"
          disabled={!props.canPrev}
          onClick={props.onPrev}
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect x="4.5" y="5.5" width="2.5" height="13" rx="1" />
            <path d="M18.5 6.4c0-.8-.9-1.3-1.6-.8l-8 5.6a1 1 0 0 0 0 1.6l8 5.6c.7.5 1.6 0 1.6-.8V6.4z" />
          </svg>
        </button>

        <button
          type="button"
          class="ctrl-btn ctrl-primary"
          data-testid="btn-play"
          aria-label={props.isPlaying ? "Tauko" : "Toista"}
          onClick={props.onPlayToggle}
        >
          <Show
            when={props.isPlaying}
            fallback={
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M7.5 5.4c0-.8.9-1.3 1.6-.9l10.4 6.6a1 1 0 0 1 0 1.8L9.1 19.5c-.7.4-1.6-.1-1.6-.9V5.4z" />
              </svg>
            }
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="6" y="5" width="4.2" height="14" rx="1.2" />
              <rect x="13.8" y="5" width="4.2" height="14" rx="1.2" />
            </svg>
          </Show>
        </button>

        <button
          type="button"
          class="ctrl-btn ctrl-step"
          data-testid="btn-next"
          aria-label="Seuraava vaihe"
          disabled={!props.canNext}
          onClick={props.onNext}
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M5.5 6.4c0-.8.9-1.3 1.6-.8l8 5.6a1 1 0 0 1 0 1.6l-8 5.6c-.7.5-1.6 0-1.6-.8V6.4z" />
            <rect x="17" y="5.5" width="2.5" height="13" rx="1" />
          </svg>
        </button>
      </div>

      <button
        type="button"
        class={`ctrl-btn ctrl-util ctrl-speed ${props.speed === 0.5 ? "ctrl-active" : ""}`}
        data-testid="btn-speed"
        aria-label="Toistonopeus"
        onClick={props.onSpeedToggle}
      >
        {props.speed === 0.5 ? "0.5x" : "1x"}
      </button>
    </footer>
  );
}
