import { For } from "solid-js";

interface CalloutBandProps {
  title: string;
  instruction: string;
  phaseIndex: number;
  phaseCount: number;
  progress: number;
  onSelectPhase: (index: number) => void;
}

export function CalloutBand(props: CalloutBandProps) {
  const indices = () => Array.from({ length: props.phaseCount }, (_, i) => i);

  const segmentFill = (idx: number) => {
    if (idx < props.phaseIndex) return "100%";
    if (idx > props.phaseIndex) return "0%";
    return `${Math.max(8, Math.round(props.progress * 100))}%`;
  };

  return (
    <section
      class="callout-band"
      data-testid="callout-band"
      aria-live="polite"
    >
      <div class="phase-progress-bar" role="tablist" aria-label="Vaiheet">
        <For each={indices()}>
          {(idx) => (
            <button
              type="button"
              role="tab"
              aria-selected={idx === props.phaseIndex}
              aria-label={`Vaihe ${idx + 1}`}
              class={`phase-segment ${idx === props.phaseIndex ? "is-current" : ""}`}
              onClick={() => props.onSelectPhase(idx)}
            >
              <span
                class="phase-segment-fill"
                style={{ width: segmentFill(idx) }}
              />
            </button>
          )}
        </For>
      </div>

      <div class="callout-body">
        <div class="callout-heading">
          <span class="callout-step-num">
            {String(props.phaseIndex + 1).padStart(2, "0")}
          </span>
          <h2 class="callout-title" data-testid="callout-title">
            {props.title}
          </h2>
        </div>
        <p class="callout-text" data-testid="callout-text">
          {props.instruction}
        </p>
      </div>
    </section>
  );
}
