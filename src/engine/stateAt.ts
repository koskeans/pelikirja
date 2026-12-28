import type {
  BallSpec,
  DiagramAnnotationSpec,
  DiagramSequence,
  DiagramTeam,
  FacingSpec,
  Point,
} from "../schema/diagram";
import type { Tactic } from "../schema/tactic";
import {
  angleBetween,
  clamp,
  easeInOutQuad,
  lerpAngle,
  lerpPoint,
  quadraticBezier,
} from "./geometry";

const DEFAULT_BALL_OFFSET: Point = { x: 0, y: -1.2 };

export interface DiagramResolvedPlayer {
  x: number;
  y: number;
  team: DiagramTeam;
  label: string;
  focus: boolean;
  facing: number;
}

export interface ResolvedPlayer extends DiagramResolvedPlayer {
  team: "home" | "away";
}

export type DiagramResolvedAnnotation =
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
    }
  | {
      type: "passArrow" | "dribbleArrow";
      from: Point;
      to: Point;
      via?: Point;
      toIsPlayer: boolean;
    };

export type ResolvedAnnotation = DiagramResolvedAnnotation;

export interface DiagramFrameState {
  phaseIndex: number;
  progress: number;
  players: Record<string, DiagramResolvedPlayer>;
  balls: Point[];
  annotations: DiagramResolvedAnnotation[];
}

export interface FrameState extends DiagramFrameState {
  players: Record<string, ResolvedPlayer>;
  ball: Point;
}

function teamFallbackAngle(team: DiagramTeam): number {
  if (team === "home") return 0;
  if (team === "away") return 180;
  return 90;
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
  ball: Point | undefined,
  fallback: number
): number {
  if (spec === undefined) {
    if (ball) {
      const dx = ball.x - from.x;
      const dy = ball.y - from.y;
      if (dx * dx + dy * dy > 0.25) {
        return angleBetween(from, ball);
      }
    }
    return fallback;
  }
  if (typeof spec === "number") {
    return ((spec % 360) + 360) % 360;
  }
  if (spec === "ball") {
    return ball ? angleBetween(from, ball) : fallback;
  }
  if ("playerId" in spec) {
    return angleBetween(from, positions[spec.playerId]);
  }
  return angleBetween(from, spec);
}

function resolveAnnotations(
  annotations: readonly DiagramAnnotationSpec[] | undefined,
  startPositions: Record<string, Point>,
  endPositions: Record<string, Point>,
  livePlayers: Record<string, DiagramResolvedPlayer>
): DiagramResolvedAnnotation[] {
  if (!annotations || annotations.length === 0) {
    return [];
  }

  return annotations.map((ann): DiagramResolvedAnnotation => {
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

    if (ann.type === "runArrow") {
      const from =
        "playerId" in ann.from ? startPositions[ann.from.playerId] : ann.from;
      return {
        type: "runArrow",
        from: { x: from.x, y: from.y },
        to: { x: ann.to.x, y: ann.to.y },
        via: ann.via ? { x: ann.via.x, y: ann.via.y } : undefined,
      };
    }

    const from =
      "playerId" in ann.from ? startPositions[ann.from.playerId] : ann.from;
    const toIsPlayer = "playerId" in ann.to;
    const to = "playerId" in ann.to ? endPositions[ann.to.playerId] : ann.to;
    return {
      type: ann.type,
      from: { x: from.x, y: from.y },
      to: { x: to.x, y: to.y },
      via: ann.via ? { x: ann.via.x, y: ann.via.y } : undefined,
      toIsPlayer,
    };
  });
}

export function diagramStateAt(
  sequence: DiagramSequence,
  phaseIndex: number,
  progress: number,
  defaultFocus = true
): DiagramFrameState {
  const clampedPhaseIndex = clamp(
    Math.floor(phaseIndex),
    0,
    sequence.phases.length - 1
  );
  const clampedProgress = clamp(progress, 0, 1);
  const eased = easeInOutQuad(clampedProgress);

  const startPositions: Record<string, Point> = {};
  const startFacings: Record<string, FacingSpec | undefined> = {};
  for (const player of sequence.players) {
    startPositions[player.id] = { x: player.start.x, y: player.start.y };
    startFacings[player.id] = player.facing;
  }

  for (let i = 0; i < clampedPhaseIndex; i++) {
    const prevPhase = sequence.phases[i];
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

  const activePhase = sequence.phases[clampedPhaseIndex];
  const endPositions: Record<string, Point> = {};
  const livePositions: Record<string, Point> = {};

  for (const player of sequence.players) {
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

  const phaseBalls = activePhase.balls ?? [];
  const startBalls = phaseBalls.map((b) =>
    resolveBall(b, startPositions, endPositions, startPositions, 0)
  );
  const endBalls = phaseBalls.map((b) =>
    resolveBall(b, startPositions, endPositions, endPositions, 1)
  );
  const balls = phaseBalls.map((b) =>
    resolveBall(b, startPositions, endPositions, livePositions, eased)
  );

  const startBall = startBalls[0];
  const endBall = endBalls[0];

  const players: Record<string, DiagramResolvedPlayer> = {};
  for (const player of sequence.players) {
    const start = startPositions[player.id];
    const end = endPositions[player.id];
    const current = livePositions[player.id];
    const move = activePhase.moves[player.id];
    const fallbackAngle = teamFallbackAngle(player.team);
    const moved = Boolean(move && (start.x !== end.x || start.y !== end.y));

    const startDeg = resolveFacingSpec(
      startFacings[player.id],
      start,
      startPositions,
      startBall,
      fallbackAngle
    );

    const explicitTargetFacing =
      activePhase.facings?.[player.id] ?? move?.facing;
    const endFallback = moved ? angleBetween(start, end) : fallbackAngle;

    let endDeg: number;
    if (explicitTargetFacing !== undefined) {
      endDeg = resolveFacingSpec(
        explicitTargetFacing,
        end,
        endPositions,
        endBall,
        endFallback
      );
    } else if (moved) {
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
      focus: player.focus ?? defaultFocus,
      facing: lerpAngle(startDeg, endDeg, eased),
    };
  }

  const annotations = resolveAnnotations(
    activePhase.annotations,
    startPositions,
    endPositions,
    players
  );

  return {
    phaseIndex: clampedPhaseIndex,
    progress: clampedProgress,
    players,
    balls,
    annotations,
  };
}

export function stateAt(
  tactic: Tactic,
  phaseIndex: number,
  progress: number
): FrameState {
  const frame = diagramStateAt(
    {
      players: tactic.players,
      phases: tactic.phases.map((phase) => ({
        ...phase,
        balls: [phase.ball],
      })),
    },
    phaseIndex,
    progress,
    false
  );

  return {
    ...frame,
    players: frame.players as Record<string, ResolvedPlayer>,
    ball: frame.balls[0],
  };
}
