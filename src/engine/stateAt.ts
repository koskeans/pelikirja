import type {
  AnnotationSpec,
  BallSpec,
  FacingSpec,
  Point,
  Tactic,
} from "../schema/tactic";
import {
  angleBetween,
  clamp,
  easeInOutQuad,
  lerpAngle,
  lerpPoint,
  quadraticBezier,
} from "./geometry";

const DEFAULT_BALL_OFFSET: Point = { x: 0, y: -1.2 };

export interface ResolvedPlayer {
  x: number;
  y: number;
  team: "home" | "away";
  label: string;
  focus: boolean;
  facing: number;
}

export type ResolvedAnnotation =
  | {
      type: "marking" | "gap";
      from: Point;
      to: Point;
      label?: string;
    }
  | {
      type: "runArrow";
      from: Point;
      to: Point;
      via?: Point;
    };

export interface FrameState {
  phaseIndex: number;
  progress: number;
  players: Record<string, ResolvedPlayer>;
  ball: Point;
  annotations: ResolvedAnnotation[];
}

function resolveBall(
  ball: BallSpec,
  startPositions: Record<string, Point>,
  endPositions: Record<string, Point>,
  livePositions: Record<string, Point>,
  eased: number
): Point {
  if (ball.type === "attached") {
    const carrier = livePositions[ball.playerId];
    const offset = ball.offset ?? DEFAULT_BALL_OFFSET;
    return {
      x: carrier.x + offset.x,
      y: carrier.y + offset.y,
    };
  }

  const from =
    "playerId" in ball.from ? startPositions[ball.from.playerId] : ball.from;
  const to = "playerId" in ball.to ? endPositions[ball.to.playerId] : ball.to;

  return ball.via
    ? quadraticBezier(from, ball.via, to, eased)
    : lerpPoint(from, to, eased);
}

function resolveFacingSpec(
  spec: FacingSpec | undefined,
  from: Point,
  positions: Record<string, Point>,
  ball: Point,
  fallback: number
): number {
  if (spec === undefined) {
    const dx = ball.x - from.x;
    const dy = ball.y - from.y;
    if (dx * dx + dy * dy > 0.25) {
      return angleBetween(from, ball);
    }
    return fallback;
  }
  if (typeof spec === "number") {
    return ((spec % 360) + 360) % 360;
  }
  if (spec === "ball") {
    return angleBetween(from, ball);
  }
  if ("playerId" in spec) {
    return angleBetween(from, positions[spec.playerId]);
  }
  return angleBetween(from, spec);
}

function resolveAnnotations(
  annotations: readonly AnnotationSpec[] | undefined,
  startPositions: Record<string, Point>,
  livePlayers: Record<string, ResolvedPlayer>
): ResolvedAnnotation[] {
  if (!annotations || annotations.length === 0) {
    return [];
  }

  return annotations.map((ann): ResolvedAnnotation => {
    if (ann.type === "marking") {
      const from = livePlayers[ann.fromPlayerId];
      const to = livePlayers[ann.toPlayerId];
      return {
        type: "marking",
        from: { x: from.x, y: from.y },
        to: { x: to.x, y: to.y },
      };
    }

    if (ann.type === "gap") {
      const a = livePlayers[ann.playerAId];
      const b = livePlayers[ann.playerBId];
      return {
        type: "gap",
        from: { x: a.x, y: a.y },
        to: { x: b.x, y: b.y },
        label: ann.label,
      };
    }

    const from =
      "playerId" in ann.from ? startPositions[ann.from.playerId] : ann.from;
    return {
      type: "runArrow",
      from: { x: from.x, y: from.y },
      to: { x: ann.to.x, y: ann.to.y },
      via: ann.via ? { x: ann.via.x, y: ann.via.y } : undefined,
    };
  });
}

export function stateAt(
  tactic: Tactic,
  phaseIndex: number,
  progress: number
): FrameState {
  const clampedPhaseIndex = clamp(
    Math.floor(phaseIndex),
    0,
    tactic.phases.length - 1
  );
  const clampedProgress = clamp(progress, 0, 1);
  const eased = easeInOutQuad(clampedProgress);

  const startPositions: Record<string, Point> = {};
  const startFacings: Record<string, FacingSpec | undefined> = {};
  for (const player of tactic.players) {
    startPositions[player.id] = { x: player.start.x, y: player.start.y };
    startFacings[player.id] = player.facing;
  }

  for (let i = 0; i < clampedPhaseIndex; i++) {
    const prevPhase = tactic.phases[i];
    for (const [playerId, move] of Object.entries(prevPhase.moves)) {
      startPositions[playerId] = { x: move.to.x, y: move.to.y };
      if (move.facing !== undefined) {
        startFacings[playerId] = move.facing;
      }
    }
    if (prevPhase.facings) {
      for (const [playerId, facing] of Object.entries(prevPhase.facings)) {
        startFacings[playerId] = facing;
      }
    }
  }

  const activePhase = tactic.phases[clampedPhaseIndex];
  const endPositions: Record<string, Point> = {};
  const livePositions: Record<string, Point> = {};

  for (const player of tactic.players) {
    const start = startPositions[player.id];
    const move = activePhase.moves[player.id];
    const end = move ? move.to : start;
    endPositions[player.id] = { x: end.x, y: end.y };

    livePositions[player.id] = move
      ? move.via
        ? quadraticBezier(start, move.via, end, eased)
        : lerpPoint(start, end, eased)
      : start;
  }

  const startBall = resolveBall(
    activePhase.ball,
    startPositions,
    endPositions,
    startPositions,
    0
  );
  const endBall = resolveBall(
    activePhase.ball,
    startPositions,
    endPositions,
    endPositions,
    1
  );
  const ball = resolveBall(
    activePhase.ball,
    startPositions,
    endPositions,
    livePositions,
    eased
  );

  const players: Record<string, ResolvedPlayer> = {};
  for (const player of tactic.players) {
    const start = startPositions[player.id];
    const end = endPositions[player.id];
    const current = livePositions[player.id];
    const move = activePhase.moves[player.id];
    const fallbackAngle = player.team === "home" ? 0 : 180;

    const startDeg = resolveFacingSpec(
      startFacings[player.id],
      start,
      startPositions,
      startBall,
      fallbackAngle
    );

    const explicitTargetFacing =
      activePhase.facings?.[player.id] ?? move?.facing;

    let endDeg: number;
    if (explicitTargetFacing !== undefined) {
      endDeg = resolveFacingSpec(
        explicitTargetFacing,
        end,
        endPositions,
        endBall,
        fallbackAngle
      );
    } else if (move && (start.x !== end.x || start.y !== end.y)) {
      endDeg = angleBetween(start, end);
    } else {
      endDeg = resolveFacingSpec(
        startFacings[player.id],
        end,
        endPositions,
        endBall,
        fallbackAngle
      );
    }

    players[player.id] = {
      x: current.x,
      y: current.y,
      team: player.team,
      label: player.label,
      focus: Boolean(player.focus),
      facing: lerpAngle(startDeg, endDeg, eased),
    };
  }

  const annotations = resolveAnnotations(
    activePhase.annotations,
    startPositions,
    players
  );

  return {
    phaseIndex: clampedPhaseIndex,
    progress: clampedProgress,
    players,
    ball,
    annotations,
  };
}
