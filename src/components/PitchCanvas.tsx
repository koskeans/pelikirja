import { For, Show, createMemo } from "solid-js";
import type { ConeColor, DiagramScene, Point } from "../schema/diagram";
import {
  PITCH_HEIGHT,
  PITCH_WIDTH,
  computeVisualScale,
  getPitchViewBox,
  miniGoalCorners,
  wavyArrowPath,
} from "../engine/geometry";
import type {
  DiagramFrameState,
  DiagramResolvedAnnotation,
} from "../engine/stateAt";
import { DevCoordGrid } from "./DevCoordGrid";

const CONE_COLORS: Record<ConeColor, string> = {
  red: "#ef4444",
  yellow: "#facc15",
  blue: "#3b82f6",
  white: "#f8fafc",
  orange: "#f97316",
};

interface PitchCanvasProps {
  scene: DiagramScene;
  ariaLabel?: string;
  frame: () => DiagramFrameState;
  showGrid?: () => boolean;
}

function lineOrCurvePath(from: Point, to: Point, via?: Point): string {
  if (via) {
    return `M ${from.x} ${from.y} Q ${via.x} ${via.y} ${to.x} ${to.y}`;
  }
  return `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
}

function shortenArrowEnd(
  from: Point,
  to: Point,
  via: Point | undefined,
  toIsPlayer: boolean,
  scale: number
): Point {
  if (!toIsPlayer) return to;
  const chordLen = Math.hypot(to.x - from.x, to.y - from.y);
  if (chordLen <= 2.2 * scale) return to;

  const ref = via && !(via.x === to.x && via.y === to.y) ? via : from;
  const dx = to.x - ref.x;
  const dy = to.y - ref.y;
  const len = Math.hypot(dx, dy);
  if (len === 0) return to;

  const trim = 1.6 * scale;
  return {
    x: to.x - (dx / len) * trim,
    y: to.y - (dy / len) * trim,
  };
}

export function PitchCanvas(props: PitchCanvasProps) {
  let svgEl: SVGSVGElement | undefined;

  const baseBox = createMemo(() =>
    getPitchViewBox(
      props.scene.pitchMode,
      props.scene.halfSide,
      props.scene.cameraBox
    )
  );

  const scale = createMemo(() => computeVisualScale(baseBox()));
  const bleed = createMemo(() => Math.max(1.6, 2 * scale()));

  const paddedBox = createMemo(() => {
    const b = baseBox();
    const margin = bleed();
    return {
      x: b.x - margin,
      y: b.y - margin,
      width: b.width + margin * 2,
      height: b.height + margin * 2,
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
        aria-label={props.ariaLabel ?? props.scene.title ?? ""}
      >
        <defs>
          <marker
            id="run-arrowhead"
            viewBox="0 0 10 10"
            refX="7.5"
            refY="5"
            markerUnits="userSpaceOnUse"
            markerWidth={1.5 * scale()}
            markerHeight={1.5 * scale()}
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0a0b0d" />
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
        <Show when={props.scene.pitchMode !== "plain"}>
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

        {/* Static drill equipment layer (below annotations and players) */}
        <Show when={props.scene.equipment}>
          {(equipment) => (
            <g id="equipment-layer" data-testid="equipment-layer">
              {/* Marked rectangular zones */}
              <For each={equipment().zones ?? []}>
                {(zone) => {
                  const s = () => scale();
                  const dimText = `${zone.width} × ${zone.height} m`;
                  const pillW = () => Math.max(6.8, dimText.length * 0.92) * s();
                  const pillH = () => 2.2 * s();
                  const midX = zone.x + zone.width / 2;
                  const bottomY = zone.y + zone.height;
                  const corners = [
                    { x: zone.x, y: zone.y },
                    { x: zone.x + zone.width, y: zone.y },
                    { x: zone.x + zone.width, y: zone.y + zone.height },
                    { x: zone.x, y: zone.y + zone.height },
                  ];

                  return (
                    <g data-testid="equipment-zone">
                      <rect
                        x={zone.x}
                        y={zone.y}
                        width={zone.width}
                        height={zone.height}
                        fill="rgba(255, 255, 255, 0.06)"
                        stroke="rgba(255, 255, 255, 0.72)"
                        stroke-width={0.22 * s()}
                        stroke-dasharray={`${0.9 * s()} ${0.7 * s()}`}
                      />
                      <Show when={zone.label}>
                        <text
                          x={midX}
                          y={zone.y + 1.8 * s()}
                          text-anchor="middle"
                          fill="#f8fafc"
                          font-size={String(1.45 * s())}
                          font-weight="700"
                          paint-order="stroke"
                          stroke="rgba(10, 11, 13, 0.75)"
                          stroke-width={0.35 * s()}
                        >
                          {zone.label}
                        </text>
                      </Show>
                      <Show when={zone.showDimensions}>
                        <g>
                          <rect
                            x={midX - pillW() / 2}
                            y={bottomY - pillH() / 2}
                            width={pillW()}
                            height={pillH()}
                            rx={0.8 * s()}
                            fill="rgba(10, 11, 13, 0.85)"
                            stroke="rgba(255, 255, 255, 0.6)"
                            stroke-width={0.18 * s()}
                          />
                          <text
                            x={midX}
                            y={bottomY + 0.42 * s()}
                            text-anchor="middle"
                            fill="#f8fafc"
                            font-size={String(1.25 * s())}
                            font-weight="700"
                          >
                            {dimText}
                          </text>
                        </g>
                      </Show>
                      <Show when={zone.cornerCones}>
                        {(coneColor) => (
                          <For each={corners}>
                            {(corner) => (
                              <circle
                                cx={corner.x}
                                cy={corner.y}
                                r={0.55 * s()}
                                fill={CONE_COLORS[coneColor()]}
                                stroke="#0a0b0d"
                                stroke-width={0.18 * s()}
                              />
                            )}
                          </For>
                        )}
                      </Show>
                    </g>
                  );
                }}
              </For>

              {/* Rotated mini-goals (3-sided net polygon) */}
              <For each={equipment().miniGoals ?? []}>
                {(goal) => {
                  const [fl, fr, br, bl] = miniGoalCorners(goal);
                  const s = () => scale();
                  return (
                    <g data-testid="equipment-mini-goal">
                      <polygon
                        points={`${fl.x},${fl.y} ${fr.x},${fr.y} ${br.x},${br.y} ${bl.x},${bl.y}`}
                        fill="rgba(255, 255, 255, 0.18)"
                      />
                      <polyline
                        points={`${fl.x},${fl.y} ${bl.x},${bl.y} ${br.x},${br.y} ${fr.x},${fr.y}`}
                        fill="none"
                        stroke="#ffffff"
                        stroke-width={0.35 * s()}
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <circle cx={fl.x} cy={fl.y} r={0.22 * s()} fill="#ffffff" />
                      <circle cx={fr.x} cy={fr.y} r={0.22 * s()} fill="#ffffff" />
                    </g>
                  );
                }}
              </For>

              {/* Standalone cones */}
              <For each={equipment().cones ?? []}>
                {(cone) => (
                  <circle
                    data-testid="equipment-cone"
                    cx={cone.x}
                    cy={cone.y}
                    r={0.55 * scale()}
                    fill={CONE_COLORS[cone.color]}
                    stroke="#0a0b0d"
                    stroke-width={0.18 * scale()}
                  />
                )}
              </For>
            </g>
          )}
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
                    stroke="rgba(255, 255, 255, 0.36)"
                    stroke-width={0.22 * scale()}
                    stroke-dasharray={`${0.7 * scale()} ${0.9 * scale()}`}
                    stroke-linecap="round"
                  />
                </Show>

                <Show when={ann.type === "gap"}>
                  {(() => {
                    const gapAnn = ann as Extract<
                      DiagramResolvedAnnotation,
                      { type: "marking" | "gap" }
                    >;
                    const midX = (gapAnn.from.x + gapAnn.to.x) / 2;
                    const midY = (gapAnn.from.y + gapAnn.to.y) / 2;
                    const s = scale();
                    return (
                      <g>
                        <line
                          x1={gapAnn.from.x}
                          y1={gapAnn.from.y}
                          x2={gapAnn.to.x}
                          y2={gapAnn.to.y}
                          stroke="#facc15"
                          stroke-width={0.55 * s}
                          stroke-dasharray={`${1.4 * s} ${0.9 * s}`}
                        />
                        <Show when={gapAnn.label}>
                          <rect
                            x={midX - 6.8 * s}
                            y={midY - 1.9 * s}
                            width={13.6 * s}
                            height={3.4 * s}
                            rx={1.2 * s}
                            fill="rgba(10, 11, 13, 0.88)"
                            stroke="#C6F135"
                            stroke-width={0.28 * s}
                          />
                          <text
                            x={midX}
                            y={midY + 0.55 * s}
                            text-anchor="middle"
                            fill="#C6F135"
                            font-size={String(2.0 * s)}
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
                  {(() => {
                    const runAnn = ann as Extract<
                      DiagramResolvedAnnotation,
                      { type: "runArrow" }
                    >;
                    const s = scale();
                    return (
                      <path
                        d={lineOrCurvePath(runAnn.from, runAnn.to, runAnn.via)}
                        fill="none"
                        stroke="#0a0b0d"
                        stroke-width={0.22 * s}
                        stroke-dasharray={`${1.6 * s} ${1.0 * s}`}
                        stroke-linecap="round"
                        marker-end="url(#run-arrowhead)"
                      />
                    );
                  })()}
                </Show>

                <Show when={ann.type === "passArrow"}>
                  {(() => {
                    const passAnn = ann as Extract<
                      DiagramResolvedAnnotation,
                      { type: "passArrow" | "dribbleArrow" }
                    >;
                    const s = scale();
                    const endPt = shortenArrowEnd(
                      passAnn.from,
                      passAnn.to,
                      passAnn.via,
                      passAnn.toIsPlayer,
                      s
                    );
                    return (
                      <path
                        d={lineOrCurvePath(passAnn.from, endPt, passAnn.via)}
                        fill="none"
                        stroke="#0a0b0d"
                        stroke-width={0.26 * s}
                        stroke-linecap="round"
                        marker-end="url(#run-arrowhead)"
                      />
                    );
                  })()}
                </Show>

                <Show when={ann.type === "dribbleArrow"}>
                  {(() => {
                    const dribbleAnn = ann as Extract<
                      DiagramResolvedAnnotation,
                      { type: "passArrow" | "dribbleArrow" }
                    >;
                    const s = scale();
                    const endPt = shortenArrowEnd(
                      dribbleAnn.from,
                      dribbleAnn.to,
                      dribbleAnn.via,
                      dribbleAnn.toIsPlayer,
                      s
                    );
                    const d = wavyArrowPath(
                      dribbleAnn.from,
                      endPt,
                      dribbleAnn.via,
                      0.45 * s,
                      2.0 * s,
                      1.0 * s
                    );
                    return (
                      <Show when={d.length > 0}>
                        <path
                          d={d}
                          fill="none"
                          stroke="#0a0b0d"
                          stroke-width={0.26 * s}
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          marker-end="url(#run-arrowhead)"
                        />
                      </Show>
                    );
                  })()}
                </Show>
              </>
            )}
          </For>
        </g>

        {/* Players layer — iterates static scene.players for fine-grained SolidJS updates */}
        <g id="players-layer">
          <For each={props.scene.players}>
            {(player) => {
              const pos = () => props.frame().players[player.id];
              const isJoker = player.team === "joker";
              const isHome = player.team === "home";
              const isDefending = () => {
                if (isJoker) return false;
                const homeRole = props.scene.homeRole ?? "attack";
                return isHome ? homeRole === "defend" : homeRole === "attack";
              };
              const fillColor = isJoker
                ? "#f59e0b"
                : isHome
                  ? "#2563eb"
                  : "#dc2626";
              const textColor = isJoker ? "#0a0b0d" : "#ffffff";

              return (
                <g
                  data-testid={`player-${player.id}`}
                  transform={`translate(${pos().x}, ${pos().y}) scale(${0.7 * scale()})`}
                  opacity={pos().focus ? 1 : 0.45}
                >
                  {/* Body + curved arms rotated to player's body orientation (0 deg = up/-y) */}
                  <g
                    transform={`rotate(${pos().facing})`}
                    filter="url(#token-shadow)"
                  >
                    <Show
                      when={isDefending()}
                      fallback={
                        <>
                          {/* Attacking or joker team: curved arms flush against circle, curving toward facing */}
                          <path
                            d="M -2.75 -0.45 C -2.75 1.15, -1.45 1.72, 0 1.72 C 1.45 1.72, 2.75 1.15, 2.75 -0.45"
                            fill="none"
                            stroke={fillColor}
                            stroke-width="0.58"
                            stroke-linecap="round"
                          />
                          <circle
                            r="1.75"
                            fill={fillColor}
                            stroke={isJoker ? "#0a0b0d" : "none"}
                            stroke-width={isJoker ? "0.28" : "0"}
                          />
                        </>
                      }
                    >
                      {/* Defending team: curved arms flush at triangle base curving toward facing + triangle pointing to facing */}
                      <path
                        d="M -2.85 -0.2 C -2.8 1.0, -1.7 1.28, 0 1.28 C 1.7 1.28, 2.8 1.0, 2.85 -0.2"
                        fill="none"
                        stroke={fillColor}
                        stroke-width="0.58"
                        stroke-linecap="round"
                      />
                      <path
                        d="M 0 -2.4 L 1.9 1.25 L -1.9 1.25 Z"
                        fill={fillColor}
                        stroke={fillColor}
                        stroke-width="0.32"
                        stroke-linejoin="round"
                      />
                    </Show>
                  </g>

                  {/* Upright label (never rotated) */}
                  <text
                    y="0.6"
                    text-anchor="middle"
                    fill={textColor}
                    font-size="1.7"
                    font-weight="700"
                  >
                    {player.label}
                  </text>
                </g>
              );
            }}
          </For>
        </g>

        {/* Balls layer (0..N balls) */}
        <g id="ball-layer">
          <For each={props.frame().balls}>
            {(ball, idx) => (
              <g
                data-testid={idx() === 0 ? "ball" : `ball-${idx()}`}
                transform={`translate(${ball.x}, ${ball.y})`}
              >
                <circle
                  r={0.85 * scale()}
                  fill="#ffffff"
                  stroke="#0a0b0d"
                  stroke-width={0.28 * scale()}
                  filter="url(#token-shadow)"
                />
                <circle r={0.26 * scale()} fill="#0a0b0d" />
              </g>
            )}
          </For>
        </g>

        {/* Dev-only metric coordinate helper */}
        <Show when={import.meta.env.DEV && props.showGrid?.()}>
          <DevCoordGrid viewBox={baseBox()} svgRef={() => svgEl} />
        </Show>
      </svg>
    </div>
  );
}
