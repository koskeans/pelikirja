import { For, Show, createMemo } from "solid-js";
import type { Tactic } from "../schema/tactic";
import {
  PITCH_HEIGHT,
  PITCH_WIDTH,
  getPitchViewBox,
} from "../engine/geometry";
import type { FrameState, ResolvedAnnotation } from "../engine/stateAt";
import { DevCoordGrid } from "./DevCoordGrid";

const BLEED = 2;

interface PitchCanvasProps {
  tactic: Tactic;
  frame: () => FrameState;
  showGrid?: () => boolean;
}

function runArrowPath(
  ann: Extract<ResolvedAnnotation, { type: "runArrow" }>
): string {
  if (ann.via) {
    return `M ${ann.from.x} ${ann.from.y} Q ${ann.via.x} ${ann.via.y} ${ann.to.x} ${ann.to.y}`;
  }
  return `M ${ann.from.x} ${ann.from.y} L ${ann.to.x} ${ann.to.y}`;
}

export function PitchCanvas(props: PitchCanvasProps) {
  let svgEl: SVGSVGElement | undefined;

  const baseBox = createMemo(() =>
    getPitchViewBox(
      props.tactic.pitchMode,
      props.tactic.halfSide,
      props.tactic.cameraBox
    )
  );

  const paddedBox = createMemo(() => {
    const b = baseBox();
    return {
      x: b.x - BLEED,
      y: b.y - BLEED,
      width: b.width + BLEED * 2,
      height: b.height + BLEED * 2,
    };
  });

  const viewBoxAttr = createMemo(() => {
    const b = paddedBox();
    return `${b.x} ${b.y} ${b.width} ${b.height}`;
  });

  const stripes = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <div class="pitch-wrapper">
      <svg
        ref={(el) => {
          svgEl = el;
        }}
        class="pitch-svg"
        data-testid="pitch-svg"
        viewBox={viewBoxAttr()}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={props.tactic.title}
      >
        <defs>
          <marker
            id="run-arrowhead"
            viewBox="0 0 10 10"
            refX="7.5"
            refY="5"
            markerWidth="4.2"
            markerHeight="4.2"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38bdf8" />
          </marker>
          <filter
            id="token-shadow"
            x="-35%"
            y="-35%"
            width="170%"
            height="170%"
          >
            <feDropShadow
              dx="0"
              dy="0.45"
              stdDeviation="0.55"
              flood-color="#050806"
              flood-opacity="0.55"
            />
          </filter>
        </defs>

        {/* Pitch turf background */}
        <rect
          x={paddedBox().x}
          y={paddedBox().y}
          width={paddedBox().width}
          height={paddedBox().height}
          fill="#0F3D22"
        />
        <For each={stripes}>
          {(i) => (
            <rect
              x={0}
              y={i * (PITCH_HEIGHT / stripes.length)}
              width={PITCH_WIDTH}
              height={PITCH_HEIGHT / stripes.length}
              fill={i % 2 === 0 ? "#165B33" : "#134F2C"}
            />
          )}
        </For>

        {/* FIFA metric pitch lines (hidden in plain mode) */}
        <Show when={props.tactic.pitchMode !== "plain"}>
          <g
            id="pitch-lines"
            fill="none"
            stroke="rgba(255,255,255,0.82)"
            stroke-width="0.35"
          >
            {/* Outer boundary */}
            <rect x="0" y="0" width={PITCH_WIDTH} height={PITCH_HEIGHT} />
            {/* Halfway line & center circle */}
            <line x1="0" y1="52.5" x2={PITCH_WIDTH} y2="52.5" />
            <circle cx="34" cy="52.5" r="9.15" />
            <circle cx="34" cy="52.5" r="0.45" fill="rgba(255,255,255,0.9)" />

            {/* Top penalty area & goal (attacking end y = 0) */}
            <rect x="13.84" y="0" width="40.32" height="16.5" />
            <rect x="24.84" y="0" width="18.32" height="5.5" />
            <rect
              x="30.34"
              y="-1.4"
              width="7.32"
              height="1.4"
              stroke-width="0.4"
            />
            <circle cx="34" cy="11" r="0.38" fill="rgba(255,255,255,0.9)" />
            <path d="M 26.69 16.5 A 9.15 9.15 0 0 0 41.31 16.5" />

            {/* Bottom penalty area & goal (defending end y = 105) */}
            <rect x="13.84" y="88.5" width="40.32" height="16.5" />
            <rect x="24.84" y="99.5" width="18.32" height="5.5" />
            <rect
              x="30.34"
              y="105"
              width="7.32"
              height="1.4"
              stroke-width="0.4"
            />
            <circle cx="34" cy="94" r="0.38" fill="rgba(255,255,255,0.9)" />
            <path d="M 26.69 88.5 A 9.15 9.15 0 0 1 41.31 88.5" />
          </g>
        </Show>

        {/* Visual annotations */}
        <g id="annotations-layer">
          <For each={props.frame().annotations}>
            {(ann) => (
              <>
                <Show when={ann.type === "marking"}>
                  <line
                    x1={ann.from.x}
                    y1={ann.from.y}
                    x2={ann.to.x}
                    y2={ann.to.y}
                    stroke="#f97316"
                    stroke-width="0.45"
                    stroke-dasharray="0.9 0.9"
                    stroke-linecap="round"
                  />
                </Show>

                <Show when={ann.type === "gap"}>
                  {(() => {
                    const gapAnn = ann as Extract<
                      ResolvedAnnotation,
                      { type: "marking" | "gap" }
                    >;
                    const midX = (gapAnn.from.x + gapAnn.to.x) / 2;
                    const midY = (gapAnn.from.y + gapAnn.to.y) / 2;
                    return (
                      <g>
                        <line
                          x1={gapAnn.from.x}
                          y1={gapAnn.from.y}
                          x2={gapAnn.to.x}
                          y2={gapAnn.to.y}
                          stroke="#facc15"
                          stroke-width="0.55"
                          stroke-dasharray="1.4 0.9"
                        />
                        <Show when={gapAnn.label}>
                          <rect
                            x={midX - 6.8}
                            y={midY - 1.9}
                            width="13.6"
                            height="3.4"
                            rx="1.2"
                            fill="rgba(10, 11, 13, 0.88)"
                            stroke="#C6F135"
                            stroke-width="0.28"
                          />
                          <text
                            x={midX}
                            y={midY + 0.55}
                            text-anchor="middle"
                            fill="#C6F135"
                            font-size="2.0"
                            font-weight="700"
                          >
                            {gapAnn.label}
                          </text>
                        </Show>
                      </g>
                    );
                  })()}
                </Show>

                <Show when={ann.type === "runArrow"}>
                  <path
                    d={runArrowPath(
                      ann as Extract<ResolvedAnnotation, { type: "runArrow" }>
                    )}
                    fill="none"
                    stroke="#38bdf8"
                    stroke-width="0.6"
                    stroke-dasharray="1.8 1.1"
                    stroke-linecap="round"
                    marker-end="url(#run-arrowhead)"
                  />
                </Show>
              </>
            )}
          </For>
        </g>

        {/* Players layer — iterates static tactic.players for fine-grained SolidJS updates */}
        <g id="players-layer">
          <For each={props.tactic.players}>
            {(player) => {
              const pos = () => props.frame().players[player.id];
              const isHome = player.team === "home";
              const isFocus = Boolean(player.focus);
              const isDefending = () => {
                const homeRole = props.tactic.homeRole ?? "attack";
                return isHome ? homeRole === "defend" : homeRole === "attack";
              };
              const fillColor = isHome ? "#1d4ed8" : "#dc2626";
              const armColor = isFocus
                ? isHome
                  ? "#C6F135"
                  : "#fda4af"
                : "rgba(248, 250, 252, 0.88)";

              return (
                <g
                  data-testid={`player-${player.id}`}
                  transform={`translate(${pos().x}, ${pos().y})`}
                  opacity={isFocus ? 1 : 0.45}
                >
                  <Show when={isFocus}>
                    <circle
                      r="3.4"
                      fill="none"
                      stroke={isHome ? "#C6F135" : "#fb7185"}
                      stroke-width="0.32"
                      stroke-dasharray="1.1 0.8"
                      opacity="0.82"
                    />
                  </Show>

                  {/* Body + curved arms rotated to player's body orientation (0 deg = up/-y) */}
                  <g transform={`rotate(${pos().facing})`}>
                    <Show
                      when={isDefending()}
                      fallback={
                        <>
                          {/* Attacking team: curved arms cradling back/bottom of circle, curving toward facing */}
                          <path
                            d="M -2.75 -0.7 C -2.85 1.8, -1.6 2.65, 0 2.65 C 1.6 2.65, 2.85 1.8, 2.75 -0.7"
                            fill="none"
                            stroke={armColor}
                            stroke-width="0.52"
                            stroke-linecap="round"
                          />
                          <circle
                            r="2.05"
                            fill={fillColor}
                            stroke="#f8fafc"
                            stroke-width="0.34"
                            filter="url(#token-shadow)"
                          />
                        </>
                      }
                    >
                      {/* Defending team: curved arms at triangle base curving toward facing + triangle pointing to facing */}
                      <path
                        d="M -2.95 -0.35 C -2.95 1.45, -1.75 2.15, 0 2.15 C 1.75 2.15, 2.95 1.45, 2.95 -0.35"
                        fill="none"
                        stroke={armColor}
                        stroke-width="0.52"
                        stroke-linecap="round"
                      />
                      <path
                        d="M 0 -2.85 L 2.25 1.5 L -2.25 1.5 Z"
                        fill={fillColor}
                        stroke="#f8fafc"
                        stroke-width="0.34"
                        stroke-linejoin="round"
                        filter="url(#token-shadow)"
                      />
                    </Show>
                  </g>

                  {/* Upright positional number (never rotated) */}
                  <text
                    y="0.7"
                    text-anchor="middle"
                    fill="#ffffff"
                    font-size="1.95"
                    font-weight="700"
                  >
                    {player.label}
                  </text>
                </g>
              );
            }}
          </For>
        </g>

        {/* Ball */}
        <g
          id="ball-layer"
          data-testid="ball"
          transform={`translate(${props.frame().ball.x}, ${props.frame().ball.y})`}
        >
          <circle
            r="1.05"
            fill="#ffffff"
            stroke="#0a0b0d"
            stroke-width="0.32"
            filter="url(#token-shadow)"
          />
          <circle r="0.32" fill="#0a0b0d" />
        </g>

        {/* Dev-only metric coordinate helper */}
        <Show when={import.meta.env.DEV && props.showGrid?.()}>
          <DevCoordGrid viewBox={baseBox()} svgRef={() => svgEl} />
        </Show>
      </svg>
    </div>
  );
}
