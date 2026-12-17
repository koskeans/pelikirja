interface CalloutBandProps {
  title: string;
  instruction: string;
}

export function CalloutBand(props: CalloutBandProps) {
  return (
    <section
      class="callout-band"
      data-testid="callout-band"
      aria-live="polite"
    >
      <h2 class="callout-title" data-testid="callout-title">
        {props.title}
      </h2>
      <p class="callout-text" data-testid="callout-text">
        {props.instruction}
      </p>
    </section>
  );
}
