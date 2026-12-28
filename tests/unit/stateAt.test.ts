import { describe, expect, it } from "vitest";
import type { DiagramSequence } from "../../src/schema/diagram";
import type { Tactic } from "../../src/schema/tactic";
import {
  angleBetween,
  clamp,
  computeVisualScale,
  easeInOutQuad,
  getPitchViewBox,
  isBoxInBox,
  isPointInBox,
  lerpAngle,
  lerpPoint,
  miniGoalCorners,
  quadraticBezier,
  wavyArrowPath,
} from "../../src/engine/geometry";
import { diagramStateAt, stateAt } from "../../src/engine/stateAt";

const sampleTactic: Tactic = {
  id: "test-tactic",
  title: "Testitaktiikka",
  pitchMode: "full",
  players: [
    { id: "home-9", team: "home", label: "9", start: { x: 20, y: 40 }, focus: true },
    { id: "home-10", team: "home", label: "10", start: { x: 40, y: 40 }, focus: true },
    { id: "away-4", team: "away", label: "4", start: { x: 30, y: 20 } },
  ],
  phases: [
    {
      id: "p0",
      title: "Aloitus",
      instruction: "Pelaajat pitävät asemansa.",
      moves: {},
      ball: { type: "attached", playerId: "home-9" },
    },
    {
      id: "p1",
      title: "Liike ja syöttö",
      instruction: "9 juoksee kaarella ja 10 saa syötön juoksulinjalle.",
      moves: {
        "home-9": { to: { x: 20, y: 20 }, via: { x: 10, y: 30 } },
        "home-10": { to: { x: 50, y: 30 } },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-9" },
        to: { playerId: "home-10" },
        via: { x: 35, y: 20 },
      },
      annotations: [
        { type: "gap", playerAId: "home-9", playerBId: "home-10", label: "Väli" },
        { type: "marking", fromPlayerId: "home-9", toPlayerId: "away-4" },
        {
          type: "runArrow",
          from: { playerId: "home-9" },
          to: { x: 20, y: 20 },
          via: { x: 10, y: 30 },
        },
      ],
    },
    {
      id: "p2",
      title: "Suora syöttö",
      instruction: "Suora syöttö pisteestä pisteeseen.",
      moves: {},
      ball: {
        type: "inFlight",
        from: { x: 50, y: 30 },
        to: { x: 30, y: 20 },
      },
      annotations: [
        { type: "runArrow", from: { x: 10, y: 10 }, to: { x: 15, y: 15 } },
      ],
    },
  ],
};

describe("geometry utilities", () => {
  it("clamps numbers to [min, max]", () => {
    expect(clamp(-5, 0, 1)).toBe(0);
    expect(clamp(5, 0, 1)).toBe(1);
    expect(clamp(0.4, 0, 1)).toBe(0.4);
  });

  it("computes easeInOutQuad symmetrically", () => {
    expect(easeInOutQuad(0)).toBe(0);
    expect(easeInOutQuad(0.25)).toBeCloseTo(0.125);
    expect(easeInOutQuad(0.5)).toBeCloseTo(0.5);
    expect(easeInOutQuad(0.75)).toBeCloseTo(0.875);
    expect(easeInOutQuad(1)).toBe(1);
  });

  it("interpolates linear and quadratic Bezier points", () => {
    expect(lerpPoint({ x: 0, y: 10 }, { x: 10, y: 20 }, 0.5)).toEqual({
      x: 5,
      y: 15,
    });
    expect(
      quadraticBezier({ x: 0, y: 0 }, { x: 0, y: 10 }, { x: 10, y: 10 }, 0.5)
    ).toEqual({ x: 2.5, y: 7.5 });
  });

  it("computes viewBox for full, half attack/defend, and plain modes", () => {
    expect(getPitchViewBox("full")).toEqual({ x: 0, y: 0, width: 68, height: 105 });
    expect(getPitchViewBox("half")).toEqual({ x: 0, y: 0, width: 68, height: 56 });
    expect(getPitchViewBox("half", "defend")).toEqual({
      x: 0,
      y: 49,
      width: 68,
      height: 56,
    });
    expect(getPitchViewBox("plain")).toEqual({ x: 0, y: 0, width: 68, height: 68 });
    expect(
      getPitchViewBox("plain", "attack", { x: 10, y: 10, width: 30, height: 30 })
    ).toEqual({ x: 10, y: 10, width: 30, height: 30 });
  });

  it("checks point and box inclusion inside cameraBox", () => {
    const box = { x: 0, y: 0, width: 68, height: 56 };
    expect(isPointInBox({ x: 0, y: 56 }, box)).toBe(true);
    expect(isPointInBox({ x: 34, y: 57 }, box)).toBe(false);

    expect(isBoxInBox({ x: 10, y: 10, width: 20, height: 20 }, box)).toBe(true);
    expect(isBoxInBox({ x: 0, y: 0, width: 68, height: 56 }, box)).toBe(true);
    expect(isBoxInBox({ x: -1, y: 10, width: 20, height: 20 }, box)).toBe(false);
    expect(isBoxInBox({ x: 50, y: 10, width: 20, height: 20 }, box)).toBe(false);
    expect(isBoxInBox({ x: 10, y: 40, width: 20, height: 20 }, box)).toBe(false);
  });

  it("computes rotated mini-goal corners across cardinal orientations", () => {
    // 0° faces -y, net extends toward +y, default width = 2.5 m
    const g0 = miniGoalCorners({ x: 20, y: 10, rotation: 0 });
    expect(g0[0].x).toBeCloseTo(18.75);
    expect(g0[0].y).toBeCloseTo(10);
    expect(g0[1].x).toBeCloseTo(21.25);
    expect(g0[1].y).toBeCloseTo(10);
    expect(g0[2].x).toBeCloseTo(21.25);
    expect(g0[2].y).toBeCloseTo(11);
    expect(g0[3].x).toBeCloseTo(18.75);
    expect(g0[3].y).toBeCloseTo(11);

    // 90° faces +x, net extends toward -x, custom width = 4 m
    const g90 = miniGoalCorners({ x: 20, y: 10, rotation: 90, width: 4 });
    expect(g90[0].x).toBeCloseTo(20);
    expect(g90[0].y).toBeCloseTo(8);
    expect(g90[1].x).toBeCloseTo(20);
    expect(g90[1].y).toBeCloseTo(12);
    expect(g90[2].x).toBeCloseTo(19);
    expect(g90[2].y).toBeCloseTo(12);
    expect(g90[3].x).toBeCloseTo(19);
    expect(g90[3].y).toBeCloseTo(8);

    // 180° faces +y, net extends toward -y
    const g180 = miniGoalCorners({ x: 20, y: 10, rotation: 180, width: 2 });
    expect(g180[0].x).toBeCloseTo(21);
    expect(g180[0].y).toBeCloseTo(10);
    expect(g180[2].x).toBeCloseTo(19);
    expect(g180[2].y).toBeCloseTo(9);

    // 270° faces -x, net extends toward +x
    const g270 = miniGoalCorners({ x: 20, y: 10, rotation: 270, width: 2 });
    expect(g270[0].x).toBeCloseTo(20);
    expect(g270[0].y).toBeCloseTo(11);
    expect(g270[2].x).toBeCloseTo(21);
    expect(g270[2].y).toBeCloseTo(9);
  });

  it("computes visual scale linearly between 10 m and 56 m", () => {
    expect(computeVisualScale({ x: 0, y: 0, width: 68, height: 105 })).toBe(1);
    expect(computeVisualScale({ x: 0, y: 0, width: 68, height: 56 })).toBe(1);
    expect(computeVisualScale({ x: 0, y: 0, width: 36, height: 64 })).toBeCloseTo(
      0.45 + ((36 - 10) / 46) * 0.55
    );
    expect(computeVisualScale({ x: 0, y: 0, width: 20, height: 15 })).toBeCloseTo(
      0.45 + ((15 - 10) / 46) * 0.55
    );
    expect(computeVisualScale({ x: 0, y: 0, width: 10, height: 10 })).toBeCloseTo(
      0.45
    );
    expect(computeVisualScale({ x: 0, y: 0, width: 6, height: 8 })).toBeCloseTo(
      0.45
    );
  });

  it("generates deterministic wavy arrow paths and handles degenerate inputs", () => {
    // Zero-length guard
    expect(wavyArrowPath({ x: 10, y: 10 }, { x: 10, y: 10 })).toBe("");

    // Short-distance fallback (< 2.5 * wavelength/2 = 2.5 m by default)
    expect(wavyArrowPath({ x: 10, y: 10 }, { x: 12, y: 10 })).toBe(
      "M 10 10 L 12 10"
    );

    // Tail >= total length fallback
    expect(
      wavyArrowPath({ x: 10, y: 10 }, { x: 14, y: 10 }, undefined, 0.45, 2.0, 5.0)
    ).toBe("M 10 10 L 14 10");

    // Straight wavy path with terminal tail
    const straight = wavyArrowPath({ x: 10, y: 10 }, { x: 20, y: 10 });
    expect(straight.startsWith("M 10 10 Q ")).toBe(true);
    expect(straight.endsWith(" L 20 10")).toBe(true);
    expect(straight).not.toContain("NaN");

    // Curved wavy path via off-curve Bezier control point
    const curved = wavyArrowPath(
      { x: 10, y: 20 },
      { x: 24, y: 20 },
      { x: 17, y: 10 }
    );
    expect(curved.startsWith("M 10 20 Q ")).toBe(true);
    expect(curved.endsWith(" L 24 20")).toBe(true);
    expect(curved).not.toBe(
      wavyArrowPath({ x: 10, y: 20 }, { x: 24, y: 20 })
    );

    // Degenerate via === from or via === to falls back to straight segment
    expect(
      wavyArrowPath({ x: 10, y: 10 }, { x: 20, y: 10 }, { x: 10, y: 10 })
    ).toBe(straight);
    expect(
      wavyArrowPath({ x: 10, y: 10 }, { x: 20, y: 10 }, { x: 20, y: 10 })
    ).toBe(straight);

    // Zero coordinate avoids -0 formatting
    const fromZero = wavyArrowPath({ x: 0, y: 0 }, { x: 0, y: 10 });
    expect(fromZero).not.toMatch(/(?:^|\s)-0(?:\s|$)/);
  });

  it("computes bearing angles and shortest-arc angular interpolation", () => {
    expect(angleBetween({ x: 10, y: 10 }, { x: 10, y: 0 })).toBeCloseTo(0);
    expect(angleBetween({ x: 10, y: 10 }, { x: 20, y: 10 })).toBeCloseTo(90);
    expect(angleBetween({ x: 10, y: 10 }, { x: 10, y: 20 })).toBeCloseTo(180);
    expect(angleBetween({ x: 10, y: 10 }, { x: 0, y: 10 })).toBeCloseTo(270);
    expect(angleBetween({ x: 10, y: 10 }, { x: 10, y: 10 })).toBe(0);

    expect(lerpAngle(350, 10, 0.5)).toBeCloseTo(0);
    expect(lerpAngle(10, 350, 0.5)).toBeCloseTo(0);
    expect(lerpAngle(0, 90, 0.5)).toBeCloseTo(45);
  });
});

describe("stateAt animation engine", () => {
  it("holds positions during empty moves and attaches ball with default offset", () => {
    const frame = stateAt(sampleTactic, 0, 0.5);
    expect(frame.players["home-9"]).toEqual({
      x: 20,
      y: 40,
      team: "home",
      label: "9",
      focus: true,
      facing: 0,
    });
    expect(frame.players["away-4"].focus).toBe(false);
    expect(frame.ball).toEqual({ x: 20, y: 38.8 });
    expect(frame.balls).toEqual([{ x: 20, y: 38.8 }]);
    expect(frame.annotations).toEqual([]);
  });

  it("supports custom attached ball offset", () => {
    const customTactic: Tactic = {
      ...sampleTactic,
      phases: [
        {
          ...sampleTactic.phases[0],
          ball: { type: "attached", playerId: "home-9", offset: { x: 1, y: 2 } },
        },
      ],
    };
    const frame = stateAt(customTactic, 0, 0);
    expect(frame.ball).toEqual({ x: 21, y: 42 });
  });

  it("interpolates curved runs, leading passes, and entity-bound annotations", () => {
    const mid = stateAt(sampleTactic, 1, 0.5);
    // home-9 moves from (20,40) via (10,30) to (20,20) -> at t=0.5 x=15, y=30
    expect(mid.players["home-9"].x).toBeCloseTo(15);
    expect(mid.players["home-9"].y).toBeCloseTo(30);
    // home-10 moves linearly from (40,40) to (50,30) -> at t=0.5 (45,35)
    expect(mid.players["home-10"].x).toBeCloseTo(45);
    expect(mid.players["home-10"].y).toBeCloseTo(35);
    // away-4 did not move
    expect(mid.players["away-4"].x).toBe(30);
    expect(mid.players["away-4"].y).toBe(20);

    // inFlight ball resolves from at progress=0 (20,40) and to at progress=1 (50,30) via (35,20)
    expect(mid.ball.x).toBeCloseTo(35);
    expect(mid.ball.y).toBeCloseTo(27.5);

    // gap & marking track live positions; runArrow.from stays frozen at progress=0 (20,40)
    expect(mid.annotations[0]).toEqual({
      type: "gap",
      from: { x: 15, y: 30 },
      to: { x: 45, y: 35 },
      label: "Väli",
    });
    expect(mid.annotations[1]).toEqual({
      type: "marking",
      from: { x: 15, y: 30 },
      to: { x: 30, y: 20 },
    });
    expect(mid.annotations[2]).toEqual({
      type: "runArrow",
      from: { x: 20, y: 40 },
      to: { x: 20, y: 20 },
      via: { x: 10, y: 30 },
    });
  });

  it("accumulates positions across phases and handles raw-point passes/arrows", () => {
    const frame = stateAt(sampleTactic, 2, 0.5);
    expect(frame.players["home-9"].x).toBe(20);
    expect(frame.players["home-9"].y).toBe(20);
    expect(frame.players["home-10"].x).toBe(50);
    expect(frame.players["home-10"].y).toBe(30);
    expect(frame.ball).toEqual({ x: 40, y: 25 });
    expect(frame.annotations[0]).toEqual({
      type: "runArrow",
      from: { x: 10, y: 10 },
      to: { x: 15, y: 15 },
      via: undefined,
    });
  });

  it("clamps out-of-range phaseIndex and progress", () => {
    const low = stateAt(sampleTactic, -3, -0.5);
    expect(low.phaseIndex).toBe(0);
    expect(low.progress).toBe(0);

    const high = stateAt(sampleTactic, 99, 1.5);
    expect(high.phaseIndex).toBe(2);
    expect(high.progress).toBe(1);
  });

  it("resolves explicit facing specs (angle, ball, playerId, point, phase facings) and fallbacks", () => {
    const facingTactic: Tactic = {
      id: "facing-test",
      title: "Peliasentotesti",
      pitchMode: "full",
      homeRole: "defend",
      players: [
        { id: "home-9", team: "home", label: "9", start: { x: 20, y: 40 }, facing: 0 },
        { id: "home-10", team: "home", label: "10", start: { x: 30, y: 40 }, facing: { x: 40, y: 40 } },
        { id: "away-4", team: "away", label: "4", start: { x: 30, y: 20 } },
      ],
      phases: [
        {
          id: "p0",
          title: "Kääntyminen",
          instruction: "Pelaajat kääntyvät.",
          moves: {
            "home-9": { to: { x: 20, y: 30 }, facing: 90 },
          },
          facings: {
            "home-10": { playerId: "away-4" },
            "away-4": "ball",
          },
          ball: { type: "attached", playerId: "away-4", offset: { x: 0, y: 0 } },
        },
        {
          id: "p1",
          title: "Seuraava vaihe",
          instruction: "Peritty suunta säilyy.",
          moves: {},
          ball: { type: "attached", playerId: "away-4", offset: { x: 0, y: 0 } },
        },
      ],
    };

    const mid = stateAt(facingTactic, 0, 0.5);
    expect(mid.players["home-9"].facing).toBeCloseTo(45);
    expect(mid.players["home-10"].facing).toBeCloseTo(45);

    const end = stateAt(facingTactic, 0, 1);
    expect(end.players["home-9"].facing).toBeCloseTo(90);
    expect(end.players["home-10"].facing).toBeCloseTo(0);
    expect(end.players["away-4"].facing).toBeCloseTo(0);

    const p1 = stateAt(facingTactic, 1, 1);
    expect(p1.players["home-9"].facing).toBeCloseTo(90);
  });
});

describe("diagramStateAt generalized engine", () => {
  it("handles 0-ball phases safely for undefined and 'ball' facings on stationary and moving players", () => {
    const zeroBallSeq: DiagramSequence = {
      players: [
        { id: "h1", team: "home", label: "A", start: { x: 10, y: 20 } },
        { id: "a1", team: "away", label: "B", start: { x: 20, y: 20 }, facing: "ball" },
        { id: "j1", team: "joker", label: "J", start: { x: 15, y: 15 }, focus: false },
        { id: "h2", team: "home", label: "C", start: { x: 10, y: 10 } },
      ],
      phases: [
        {
          id: "p0",
          moves: {
            a1: { to: { x: 20, y: 10 }, facing: "ball" },
            h2: { to: { x: 20, y: 10 } },
          },
        },
      ],
    };

    const startFrame = diagramStateAt(zeroBallSeq, 0, 0);
    expect(startFrame.balls).toEqual([]);
    // defaultFocus = true unless focus: false is explicitly specified
    expect(startFrame.players.h1.focus).toBe(true);
    expect(startFrame.players.j1.focus).toBe(false);
    // Team fallback angles: home=0, away=180, joker=90
    expect(startFrame.players.h1.facing).toBe(0);
    expect(startFrame.players.a1.facing).toBe(180);
    expect(startFrame.players.j1.facing).toBe(90);

    const endFrame = diagramStateAt(zeroBallSeq, 0, 1);
    // Stationary players keep team fallback angle
    expect(endFrame.players.h1.facing).toBe(0);
    expect(endFrame.players.j1.facing).toBe(90);
    // Moving players fall back to movement heading even with facing: "ball"
    expect(endFrame.players.a1.facing).toBeCloseTo(0); // moved up (20,20 -> 20,10)
    expect(endFrame.players.h2.facing).toBeCloseTo(90); // moved right (10,10 -> 20,10)
  });

  it("supports 2+ simultaneous balls and passArrow/dribbleArrow endpoint snapshots", () => {
    const multiBallSeq: DiagramSequence = {
      players: [
        { id: "pA", team: "home", label: "A", start: { x: 10, y: 20 } },
        { id: "pB", team: "home", label: "B", start: { x: 20, y: 20 } },
        { id: "pC", team: "joker", label: "J", start: { x: 15, y: 10 } },
      ],
      phases: [
        {
          id: "p0",
          moves: {
            pA: { to: { x: 10, y: 12 } },
            pB: { to: { x: 26, y: 20 } },
          },
          balls: [
            { type: "inFlight", from: { playerId: "pA" }, to: { playerId: "pB" } },
            { type: "attached", playerId: "pC", offset: { x: 0, y: 1 } },
          ],
          annotations: [
            {
              type: "passArrow",
              from: { playerId: "pA" },
              to: { playerId: "pB" },
            },
            {
              type: "dribbleArrow",
              from: { x: 15, y: 10 },
              to: { x: 25, y: 10 },
              via: { x: 20, y: 6 },
            },
          ],
        },
      ],
    };

    const mid = diagramStateAt(multiBallSeq, 0, 0.5);
    expect(mid.balls).toHaveLength(2);
    // Ball 0 flies from pA start (10,20) to pB end (26,20) -> mid (18,20)
    expect(mid.balls[0].x).toBeCloseTo(18);
    expect(mid.balls[0].y).toBeCloseTo(20);
    // Ball 1 attached to pC (15,10) + (0,1) = (15,11)
    expect(mid.balls[1]).toEqual({ x: 15, y: 11 });

    // passArrow uses startPositions for from, endPositions for to, and sets toIsPlayer = true
    expect(mid.annotations[0]).toEqual({
      type: "passArrow",
      from: { x: 10, y: 20 },
      to: { x: 26, y: 20 },
      via: undefined,
      toIsPlayer: true,
    });
    // dribbleArrow with raw coordinates sets toIsPlayer = false and preserves via
    expect(mid.annotations[1]).toEqual({
      type: "dribbleArrow",
      from: { x: 15, y: 10 },
      to: { x: 25, y: 10 },
      via: { x: 20, y: 6 },
      toIsPlayer: false,
    });
  });
});
