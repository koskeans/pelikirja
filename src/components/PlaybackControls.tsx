import { Match, Switch } from "solid-js";

export type PrimaryActionMode = "play" | "pause" | "next" | "replay";

interface PlaybackControlsProps {
  canRestart: boolean;
  primaryMode: PrimaryActionMode;
  onRestart: () => void;
  onPrimaryAction: () => void;
}

export function PlaybackControls(props: PlaybackControlsProps) {
  return (
    <footer class="controls-bar" data-testid="playback-controls">
      <button
        type="button"
        class="ctrl-btn ctrl-restart"
        data-testid="btn-restart"
        aria-label="Alkuun"
        disabled={!props.canRestart}
        onClick={props.onRestart}
      >
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
        <span>Alkuun</span>
      </button>

      <button
        type="button"
        class="ctrl-btn ctrl-primary"
        data-testid="btn-play"
        aria-label={
          props.primaryMode === "pause"
            ? "Tauko"
            : props.primaryMode === "next"
              ? "Seuraava vaihe"
              : props.primaryMode === "replay"
                ? "Toista alusta"
                : "Toista vaihe"
        }
        onClick={props.onPrimaryAction}
      >
        <Switch>
          <Match when={props.primaryMode === "pause"}>
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="6" y="5" width="4.2" height="14" rx="1.2" />
              <rect x="13.8" y="5" width="4.2" height="14" rx="1.2" />
            </svg>
            <span>Tauko</span>
          </Match>
          <Match when={props.primaryMode === "next"}>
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
            <span>Seuraava</span>
          </Match>
          <Match when={props.primaryMode === "replay"}>
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              stroke-width="2.4"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span>Alusta</span>
          </Match>
          <Match when={props.primaryMode === "play"}>
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M7.5 5.4c0-.8.9-1.3 1.6-.9l10.4 6.6a1 1 0 0 1 0 1.8L9.1 19.5c-.7.4-1.6-.1-1.6-.9V5.4z" />
            </svg>
            <span>Toista</span>
          </Match>
        </Switch>
      </button>
    </footer>
  );
}
