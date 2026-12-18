import { describe, expect, it } from "vitest";
import type { Tactic } from "../../src/schema/tactic";
import {
  angleBetween,
  clamp,
  easeInOutQuad,
  getPitchViewBox,
  isPointInBox,
  lerpAngle,
  lerpPoint,
  quadraticBezier,
} from "../../src/engine/geometry";
import { stateAt } from "../../src/engine/stateAt";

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

  it("checks point inclusion inside cameraBox", () => {
    const box = { x: 0, y: 0, width: 68, height: 56 };
    expect(isPointInBox({ x: 0, y: 56 }, box)).toBe(true);
    expect(isPointInBox({ x: 34, y: 57 }, box)).toBe(false);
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
    expect(frame.ball).toEqual({ x: 20, y: 38.8 });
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
