import { describe, expect, it } from "vitest";
import catalogJson from "../../src/data/drills/catalog.json";
import { DRILLS } from "../../src/data/drills";
import { filterDrillCatalog } from "../../src/data/drills/filter";
import { diagramStateAt } from "../../src/engine/stateAt";
import {
  DrillSchema,
  projectDrillCatalog,
  validateDrillLibrary,
  type Drill,
} from "../../src/schema/drill";

const baseValidDrill: Drill = DRILLS.find((d) => d.id === "rondo-4v4-plus-4")!;

describe("drill library validation & catalog parity", () => {
  it("validates all registered drills and asserts exact catalog.json parity", () => {
    expect(DRILLS.length).toBeGreaterThanOrEqual(4);
    const errors = validateDrillLibrary(DRILLS, catalogJson);
    expect(errors).toEqual([]);
  });

  it("detects catalog drift and duplicate drill IDs", () => {
    const driftErrors = validateDrillLibrary(DRILLS, []);
    expect(driftErrors.some((e) => e.includes("out of sync"))).toBe(true);

    const dupErrors = validateDrillLibrary(
      [baseValidDrill, baseValidDrill],
      projectDrillCatalog([baseValidDrill, baseValidDrill])
    );
    expect(dupErrors.some((e) => e.includes("Duplicate drill id"))).toBe(true);
  });

  it("produces finite non-NaN coordinates for every drill, phase, and progress", () => {
    for (const drill of DRILLS) {
      for (let p = 0; p < drill.diagram.phases.length; p++) {
        for (const progress of [0, 0.5, 1]) {
          const frame = diagramStateAt(drill.diagram, p, progress, true);
          for (const ball of frame.balls) {
            expect(Number.isFinite(ball.x)).toBe(true);
            expect(Number.isFinite(ball.y)).toBe(true);
          }
          for (const player of Object.values(frame.players)) {
            expect(Number.isFinite(player.x)).toBe(true);
            expect(Number.isFinite(player.y)).toBe(true);
            expect(Number.isFinite(player.facing)).toBe(true);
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
});

describe("filterDrillCatalog", () => {
  const pilotFixtureIds = new Set([
    "cone-activation-pairs",
    "rondo-4v4-plus-4",
    "ssg-5v3-plus-jokers",
    "passing-circuit-diamond-double",
  ]);
  const pilotDrills = DRILLS.filter((d) => pilotFixtureIds.has(d.id));
  const archivedFixture: Drill = {
    ...baseValidDrill,
    id: "archived-rondo-fixture",
    title: "Arkistoitu harjoite (äö-testi)",
    status: "archived",
  };
  const pool: readonly Drill[] = [...pilotDrills, archivedFixture];

  it("excludes archived drills by default and includes them only when includeArchived is true", () => {
    const activeOnly = filterDrillCatalog(pool, {});
    expect(activeOnly.some((d) => d.id === "archived-rondo-fixture")).toBe(
      false
    );
    expect(activeOnly).toHaveLength(pilotDrills.length);

    const withArchived = filterDrillCatalog(pool, { includeArchived: true });
    expect(withArchived.some((d) => d.id === "archived-rondo-fixture")).toBe(
      true
    );
  });

  it("matches primary and secondary themes and category filters", () => {
    // Primary theme match
    const warmup = filterDrillCatalog(pool, { themeId: "warmup" });
    expect(warmup.map((d) => d.id)).toEqual(["cone-activation-pairs"]);

    // Secondary theme match (superiority-concepts is secondary on rondo and ssg)
    const superiority = filterDrillCatalog(pool, {
      themeId: "superiority-concepts",
    });
    expect(superiority.map((d) => d.id).sort()).toEqual([
      "rondo-4v4-plus-4",
      "ssg-5v3-plus-jokers",
    ]);

    // Category filter
    const circuits = filterDrillCatalog(pool, { category: "passing-circuit" });
    expect(circuits.map((d) => d.id)).toEqual([
      "passing-circuit-diamond-double",
    ]);
  });

  it("filters by playerCount and ignores undefined, NaN, or <= 0", () => {
    expect(filterDrillCatalog(pool, { playerCount: undefined })).toHaveLength(
      pilotDrills.length
    );
    expect(filterDrillCatalog(pool, { playerCount: Number.NaN })).toHaveLength(
      pilotDrills.length
    );
    expect(filterDrillCatalog(pool, { playerCount: 0 })).toHaveLength(
      pilotDrills.length
    );
    expect(filterDrillCatalog(pool, { playerCount: -4 })).toHaveLength(
      pilotDrills.length
    );

    const for18 = filterDrillCatalog(pool, { playerCount: 18 });
    expect(for18.map((d) => d.id).sort()).toEqual([
      "cone-activation-pairs",
      "passing-circuit-diamond-double",
    ]);
  });

  it("matches trimmed Finnish searchText against title and objective", () => {
    const byTitle = filterDrillCatalog(pool, { searchText: "  TÖTSÄ  " });
    expect(byTitle.map((d) => d.id)).toEqual(["cone-activation-pairs"]);

    const byObjective = filterDrillCatalog(pool, {
      searchText: "vastaprässiin",
    });
    expect(byObjective.map((d) => d.id)).toEqual(["ssg-5v3-plus-jokers"]);

    const archivedSearch = filterDrillCatalog(pool, {
      searchText: "ÄÖ-TESTI",
      includeArchived: true,
    });
    expect(archivedSearch.map((d) => d.id)).toEqual(["archived-rondo-fixture"]);
  });
});

describe("DrillSchema privacy, bounds, and cap guards", () => {
  it("enforces closed token-label allowlist while accepting valid labels", () => {
    const validLabels = ["", "1", "11", "A", "H", "J", "MV", "GK"];
    for (const label of validLabels) {
      const candidate: Drill = {
        ...baseValidDrill,
        diagram: {
          ...baseValidDrill.diagram,
          players: [
            { ...baseValidDrill.diagram.players[0], label },
            ...baseValidDrill.diagram.players.slice(1),
          ],
        },
      };
      expect(DrillSchema.safeParse(candidate).success).toBe(true);
    }

    for (const badLabel of ["Matti", "12", "0", "I", "X"]) {
      const candidate: Drill = {
        ...baseValidDrill,
        diagram: {
          ...baseValidDrill.diagram,
          players: [
            { ...baseValidDrill.diagram.players[0], label: badLabel },
            ...baseValidDrill.diagram.players.slice(1),
          ],
        },
      };
      expect(DrillSchema.safeParse(candidate).success).toBe(false);
    }
  });

  it("rejects dates, 24-hour times, emails, and Finnish phone numbers while allowing ratios and formations", () => {
    // Allowed non-leaks: "1:30" ratio and "4-2-3-1" / "3-2-3-2" formations
    const safeText: Drill = {
      ...baseValidDrill,
      objective:
        "Pelataan 4-2-3-1 perusmuodossa ja 3-2-3-2 prässissä työ-leposuhteella 1:30.",
    };
    expect(DrillSchema.safeParse(safeText).success).toBe(true);

    const leakSamples = [
      "Harjoitus 2026-04-26 iltapäivällä",
      "Treenit 26.4.2026 kentällä",
      "Aloitus klo 18:00 kenttä 2",
      "Yhteys valmentaja@example.fi",
      "Soita 040 123 4567 jos myöhästyt",
      "Ilmoita +358 40 123 4567",
    ];

    for (const sample of leakSamples) {
      const leaky: Drill = {
        ...baseValidDrill,
        objective: sample,
      };
      const res = DrillSchema.safeParse(leaky);
      expect(res.success).toBe(false);
      if (!res.success) {
        expect(
          res.error.issues.some((i) => i.message.includes("privacy leak"))
        ).toBe(true);
      }
    }
  });

  it("rejects out-of-bounds cones, zones, and rotated mini-goal corners", () => {
    const boxWidth = baseValidDrill.diagram.cameraBox!.width;
    const outCone: Drill = {
      ...baseValidDrill,
      diagram: {
        ...baseValidDrill.diagram,
        equipment: {
          cones: [{ x: boxWidth + 5, y: 10, color: "red" }],
        },
      },
    };
    expect(DrillSchema.safeParse(outCone).success).toBe(false);

    const outZone: Drill = {
      ...baseValidDrill,
      diagram: {
        ...baseValidDrill.diagram,
        equipment: {
          zones: [{ x: boxWidth - 4, y: 4, width: 12, height: 10 }],
        },
      },
    };
    expect(DrillSchema.safeParse(outZone).success).toBe(false);

    // Mini-goal at y=0.5 facing down (rotation=180) extends net to y=-0.5 outside viewBox
    const outMiniGoal: Drill = {
      ...baseValidDrill,
      diagram: {
        ...baseValidDrill.diagram,
        equipment: {
          miniGoals: [{ x: 14, y: 0.5, width: 2.5, rotation: 180 }],
        },
      },
    };
    const mgRes = DrillSchema.safeParse(outMiniGoal);
    expect(mgRes.success).toBe(false);
    if (!mgRes.success) {
      expect(
        mgRes.error.issues.some((i) =>
          i.message.includes("outside active viewBox")
        )
      ).toBe(true);
    }
  });

  it("enforces per-drill entity caps (cones including cornerCones, zones, miniGoals, arrows, balls)", () => {
    // 27 standalone cones + 1 zone with cornerCones (4) = 31 > 30
    const tooManyCones: Drill = {
      ...baseValidDrill,
      diagram: {
        ...baseValidDrill.diagram,
        equipment: {
          zones: [
            { x: 4, y: 4, width: 10, height: 10, cornerCones: "yellow" },
          ],
          cones: Array.from({ length: 27 }, (_, i) => ({
            x: 5 + (i % 10),
            y: 5 + Math.floor(i / 10),
            color: "red" as const,
          })),
        },
      },
    };
    expect(DrillSchema.safeParse(tooManyCones).success).toBe(false);

    // 9 zones > 8
    const tooManyZones: Drill = {
      ...baseValidDrill,
      diagram: {
        ...baseValidDrill.diagram,
        equipment: {
          zones: Array.from({ length: 9 }, () => ({
            x: 4,
            y: 4,
            width: 5,
            height: 5,
          })),
        },
      },
    };
    expect(DrillSchema.safeParse(tooManyZones).success).toBe(false);

    // 13 mini-goals > 12
    const tooManyMiniGoals: Drill = {
      ...baseValidDrill,
      diagram: {
        ...baseValidDrill.diagram,
        equipment: {
          miniGoals: Array.from({ length: 13 }, () => ({
            x: 14,
            y: 12,
            width: 2,
            rotation: 0,
          })),
        },
      },
    };
    expect(DrillSchema.safeParse(tooManyMiniGoals).success).toBe(false);

    // 21 arrows > 20
    const tooManyArrows: Drill = {
      ...baseValidDrill,
      diagram: {
        ...baseValidDrill.diagram,
        phases: [
          {
            ...baseValidDrill.diagram.phases[0],
            annotations: Array.from({ length: 21 }, () => ({
              type: "runArrow" as const,
              from: { x: 6, y: 6 },
              to: { x: 10, y: 10 },
            })),
          },
        ],
      },
    };
    expect(DrillSchema.safeParse(tooManyArrows).success).toBe(false);

    // 5 balls > 4
    const tooManyBalls: Drill = {
      ...baseValidDrill,
      diagram: {
        ...baseValidDrill.diagram,
        phases: [
          {
            ...baseValidDrill.diagram.phases[0],
            balls: Array.from({ length: 5 }, () => ({
              type: "attached" as const,
              playerId: "j-bottom",
            })),
          },
        ],
      },
    };
    expect(DrillSchema.safeParse(tooManyBalls).success).toBe(false);
  });

  it("requires absenceVariations on non-warmup drills and CalloutBand limits on multi-phase drills", () => {
    const missingAbsence: Drill = {
      ...baseValidDrill,
      absenceVariations: [],
    };
    expect(DrillSchema.safeParse(missingAbsence).success).toBe(false);

    const warmupWithoutAbsence = DRILLS.find(
      (d) => d.id === "cone-activation-pairs"
    )!;
    expect(warmupWithoutAbsence.absenceVariations).toBeUndefined();
    expect(DrillSchema.safeParse(warmupWithoutAbsence).success).toBe(true);

    // Multi-phase missing title / overflowing instruction (> 160 chars)
    const badMultiPhase: Drill = {
      ...baseValidDrill,
      diagram: {
        ...baseValidDrill.diagram,
        phases: [
          {
            id: "p1",
            moves: {},
          },
          {
            id: "p2",
            title: "A".repeat(51),
            instruction: "B".repeat(161),
            moves: {},
          },
        ],
      },
    };
    expect(DrillSchema.safeParse(badMultiPhase).success).toBe(false);
  });
});
