import { describe, expect, it } from "vitest";
import { TACTICS } from "../../src/data/tactics";
import { THEMES } from "../../src/data/themes";
import { stateAt } from "../../src/engine/stateAt";
import {
  TacticSchema,
  validatePlaybook,
  type Tactic,
} from "../../src/schema/tactic";

describe("playbook validation", () => {
  it("validates all registered tactics and themes with zero errors", () => {
    const errors = validatePlaybook(TACTICS, THEMES);
    expect(errors).toEqual([]);
  });

  it("produces finite non-NaN coordinates for every tactic, phase, and progress", () => {
    for (const tactic of TACTICS) {
      for (let p = 0; p < tactic.phases.length; p++) {
        for (const progress of [0, 0.5, 1]) {
          const frame = stateAt(tactic, p, progress);
          expect(Number.isFinite(frame.ball.x)).toBe(true);
          expect(Number.isFinite(frame.ball.y)).toBe(true);
          for (const player of Object.values(frame.players)) {
            expect(Number.isFinite(player.x)).toBe(true);
            expect(Number.isFinite(player.y)).toBe(true);
          }
          for (const ann of frame.annotations) {
            expect(Number.isFinite(ann.from.x)).toBe(true);
            expect(Number.isFinite(ann.from.y)).toBe(true);
            expect(Number.isFinite(ann.to.x)).toBe(true);
            expect(Number.isFinite(ann.to.y)).toBe(true);
          }
        }
      }
    }
  });

  it("rejects real player names and out-of-range positional numbers", () => {
    const badTactic: Tactic = {
      ...TACTICS[0],
      players: [
        { id: "home-9", team: "home", label: "Matti", start: { x: 34, y: 25 }, focus: true },
      ],
      phases: [
        {
          id: "p1",
          title: "Testi",
          instruction: "Ohje",
          moves: {},
          ball: { type: "attached", playerId: "home-9" },
        },
      ],
    };
    const result = TacticSchema.safeParse(badTactic);
    expect(result.success).toBe(false);
  });

  it("rejects unknown playerId references and focus players outside active viewBox", () => {
    const badTactic: Tactic = {
      id: "bad-ref",
      title: "Virheellinen",
      pitchMode: "half",
      halfSide: "attack",
      players: [
        { id: "home-9", team: "home", label: "9", start: { x: 34, y: 80 }, focus: true },
      ],
      phases: [
        {
          id: "p1",
          title: "Vaihe",
          instruction: "Ohje",
          moves: { "unknown-id": { to: { x: 30, y: 30 } } },
          ball: { type: "attached", playerId: "home-9" },
        },
      ],
    };
    const result = TacticSchema.safeParse(badTactic);
    expect(result.success).toBe(false);
    if (!result.success) {
      const messages = result.error.issues.map((i) => i.message);
      expect(messages.some((m) => m.includes('Unknown playerId "unknown-id"'))).toBe(true);
      expect(messages.some((m) => m.includes("outside active viewBox"))).toBe(true);
    }
  });

  it("rejects empty phases and broken theme references", () => {
    const emptyPhases = TacticSchema.safeParse({
      ...TACTICS[0],
      phases: [],
    });
    expect(emptyPhases.success).toBe(false);

    const errors = validatePlaybook(TACTICS, [
      { id: "broken", title: "Rikki", status: "active", tacticIds: ["non-existent"] },
    ]);
    expect(errors.some((e) => e.includes("non-existent"))).toBe(true);
  });
});
