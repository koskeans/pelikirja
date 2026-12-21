import { Show } from "solid-js";
import type { PitchMode } from "../schema/tactic";

export const MODE_LABELS: Record<PitchMode, string> = {
  full: "11v11",
  half: "Puolikenttä",
  plain: "Vihreä tausta",
};

export function PitchModeGlyph(props: { mode: PitchMode }) {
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
