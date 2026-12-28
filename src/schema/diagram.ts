import { z } from "zod";
import {
  PITCH_HEIGHT,
  PITCH_WIDTH,
  getPitchViewBox,
  isBoxInBox,
  isPointInBox,
  miniGoalCorners,
  type CameraBox,
  type HalfSide,
  type PitchMode,
  type Point,
} from "../engine/geometry";

export type { CameraBox, HalfSide, PitchMode, Point };

export const PointSchema = z.object({
  x: z.number().min(0).max(PITCH_WIDTH),
  y: z.number().min(0).max(PITCH_HEIGHT),
});

export const CameraBoxSchema = z
  .object({
    x: z.number().min(0).max(PITCH_WIDTH),
    y: z.number().min(0).max(PITCH_HEIGHT),
    width: z.number().positive(),
    height: z.number().positive(),
  })
  .refine((b) => b.x + b.width <= PITCH_WIDTH, {
    message: "cameraBox exceeds pitch width (68m)",
  })
  .refine((b) => b.y + b.height <= PITCH_HEIGHT, {
    message: "cameraBox exceeds pitch height (105m)",
  });

export const PitchModeSchema = z.enum(["full", "half", "plain"]);
export const HalfSideSchema = z.enum(["attack", "defend"]);
export const TeamRoleSchema = z.enum(["attack", "defend"]);
export const DiagramTeamSchema = z.enum(["home", "away", "joker"]);
export const ConeColorSchema = z.enum([
  "red",
  "yellow",
  "blue",
  "white",
  "orange",
]);

export const ConeSchema = z.object({
  x: z.number().min(0).max(PITCH_WIDTH),
  y: z.number().min(0).max(PITCH_HEIGHT),
  color: ConeColorSchema,
});

export const ZoneSchema = z
  .object({
    x: z.number().min(0).max(PITCH_WIDTH),
    y: z.number().min(0).max(PITCH_HEIGHT),
    width: z.number().positive(),
    height: z.number().positive(),
    label: z.string().max(40).optional(),
    showDimensions: z.boolean().optional(),
    cornerCones: ConeColorSchema.optional(),
  })
  .refine((box) => box.x + box.width <= PITCH_WIDTH, {
    message: "zone exceeds pitch width (68m)",
  })
  .refine((box) => box.y + box.height <= PITCH_HEIGHT, {
    message: "zone exceeds pitch height (105m)",
  });

export const MiniGoalSchema = z.object({
  x: z.number().min(0).max(PITCH_WIDTH),
  y: z.number().min(0).max(PITCH_HEIGHT),
  width: z.number().min(1).max(8).optional(),
  rotation: z.number().min(-360).max(360),
});

export const DiagramEquipmentSchema = z.object({
  cones: z.array(ConeSchema).optional(),
  zones: z.array(ZoneSchema).optional(),
  miniGoals: z.array(MiniGoalSchema).optional(),
});

export const PlayerRefSchema = z.object({
  playerId: z.string().min(1),
});

export const FacingSpecSchema = z.union([
  z.number().min(-360).max(360),
  z.literal("ball"),
  PlayerRefSchema,
  PointSchema,
]);

export const MoveSpecSchema = z.object({
  to: PointSchema,
  via: PointSchema.optional(),
  facing: FacingSpecSchema.optional(),
});

export const PointOrPlayerRefSchema = z.union([PointSchema, PlayerRefSchema]);

export const BallSpecSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("attached"),
    playerId: z.string().min(1),
    offset: z
      .object({
        x: z.number().min(-5).max(5),
        y: z.number().min(-5).max(5),
      })
      .optional(),
  }),
  z.object({
    type: z.literal("inFlight"),
    from: PointOrPlayerRefSchema,
    to: PointOrPlayerRefSchema,
    via: PointSchema.optional(),
  }),
]);

export const DiagramAnnotationSpecSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("marking"),
    fromPlayerId: z.string().min(1),
    toPlayerId: z.string().min(1),
  }),
  z.object({
    type: z.literal("gap"),
    playerAId: z.string().min(1),
    playerBId: z.string().min(1),
    label: z.string().max(30).optional(),
  }),
  z.object({
    type: z.literal("runArrow"),
    from: PointOrPlayerRefSchema,
    to: PointSchema,
    via: PointSchema.optional(),
  }),
  z.object({
    type: z.literal("passArrow"),
    from: PointOrPlayerRefSchema,
    to: PointOrPlayerRefSchema,
    via: PointSchema.optional(),
  }),
  z.object({
    type: z.literal("dribbleArrow"),
    from: PointOrPlayerRefSchema,
    to: PointOrPlayerRefSchema,
    via: PointSchema.optional(),
  }),
]);

export type TeamRole = z.infer<typeof TeamRoleSchema>;
export type DiagramTeam = z.infer<typeof DiagramTeamSchema>;
export type ConeColor = z.infer<typeof ConeColorSchema>;
export type Cone = z.infer<typeof ConeSchema>;
export type Zone = z.infer<typeof ZoneSchema>;
export type MiniGoal = z.infer<typeof MiniGoalSchema>;
export type DiagramEquipment = z.infer<typeof DiagramEquipmentSchema>;
export type FacingSpec = z.infer<typeof FacingSpecSchema>;
export type MoveSpec = z.infer<typeof MoveSpecSchema>;
export type BallSpec = z.infer<typeof BallSpecSchema>;
export type DiagramAnnotationSpec = z.infer<typeof DiagramAnnotationSpecSchema>;

export interface DiagramPlayerEntity {
  id: string;
  team: DiagramTeam;
  label: string;
  start: Point;
  focus?: boolean;
  facing?: FacingSpec;
}

export interface DiagramScene {
  title?: string;
  pitchMode: PitchMode;
  halfSide?: HalfSide;
  homeRole?: TeamRole;
  cameraBox?: CameraBox;
  players: readonly DiagramPlayerEntity[];
  equipment?: DiagramEquipment;
}

export interface DiagramPhase {
  id: string;
  durationMs?: number;
  moves: Record<string, MoveSpec>;
  facings?: Record<string, FacingSpec>;
  balls?: readonly BallSpec[];
  annotations?: readonly DiagramAnnotationSpec[];
}

export interface DiagramSequence {
  players: readonly DiagramPlayerEntity[];
  phases: readonly DiagramPhase[];
}

export function validateDiagramBoundsAndRefs(
  scene: DiagramScene,
  phases: readonly DiagramPhase[],
  ctx: z.RefinementCtx,
  options: { checkAllPlayers: boolean }
): void {
  const playerMap = new Map<string, DiagramPlayerEntity>();
  scene.players.forEach((p, idx) => {
    if (playerMap.has(p.id)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["players", idx, "id"],
        message: `Duplicate player id "${p.id}"`,
      });
    }
    playerMap.set(p.id, p);
  });

  const viewBox = getPitchViewBox(
    scene.pitchMode,
    scene.halfSide,
    scene.cameraBox
  );

  const checkInViewBox = (
    pt: Point,
    path: (string | number)[],
    label: string
  ) => {
    if (!isPointInBox(pt, viewBox)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path,
        message: `${label} (${pt.x}, ${pt.y}) is outside active viewBox`,
      });
    }
  };

  const checkPlayerRef = (id: string, path: (string | number)[]) => {
    if (!playerMap.has(id)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path,
        message: `Unknown playerId "${id}"`,
      });
    }
  };

  const checkFacingRef = (
    facing: FacingSpec | undefined,
    path: (string | number)[]
  ) => {
    if (facing && typeof facing === "object" && "playerId" in facing) {
      checkPlayerRef(facing.playerId, path);
    }
  };

  scene.players.forEach((p, idx) => {
    if (options.checkAllPlayers || p.focus) {
      const prefix = options.checkAllPlayers ? "Player" : "Focus player";
      checkInViewBox(
        p.start,
        ["players", idx, "start"],
        `${prefix} "${p.id}" start`
      );
    }
    checkFacingRef(p.facing, ["players", idx, "facing"]);
  });

  if (scene.equipment) {
    scene.equipment.cones?.forEach((cone, idx) => {
      checkInViewBox(
        cone,
        ["equipment", "cones", idx],
        `Cone #${idx}`
      );
    });

    scene.equipment.zones?.forEach((zone, idx) => {
      if (!isBoxInBox(zone, viewBox)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["equipment", "zones", idx],
          message: `Zone #${idx} (${zone.x}, ${zone.y}, ${zone.width}x${zone.height}) is outside active viewBox`,
        });
      }
    });

    scene.equipment.miniGoals?.forEach((goal, idx) => {
      const corners = miniGoalCorners(goal);
      corners.forEach((corner, cIdx) => {
        if (!isPointInBox(corner, viewBox)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["equipment", "miniGoals", idx],
            message: `Mini-goal #${idx} corner ${cIdx} (${corner.x.toFixed(2)}, ${corner.y.toFixed(2)}) is outside active viewBox`,
          });
        }
      });
    });
  }

  phases.forEach((phase, pIdx) => {
    for (const [playerId, move] of Object.entries(phase.moves)) {
      checkPlayerRef(playerId, ["phases", pIdx, "moves", playerId]);
      checkFacingRef(move.facing, [
        "phases",
        pIdx,
        "moves",
        playerId,
        "facing",
      ]);
      const entity = playerMap.get(playerId);
      if (options.checkAllPlayers || entity?.focus) {
        const prefix = options.checkAllPlayers ? "Player" : "Focus player";
        checkInViewBox(
          move.to,
          ["phases", pIdx, "moves", playerId, "to"],
          `${prefix} "${playerId}" move.to`
        );
        if (move.via) {
          checkInViewBox(
            move.via,
            ["phases", pIdx, "moves", playerId, "via"],
            `${prefix} "${playerId}" move.via`
          );
        }
      }
    }

    if (phase.facings) {
      for (const [playerId, facing] of Object.entries(phase.facings)) {
        checkPlayerRef(playerId, ["phases", pIdx, "facings", playerId]);
        checkFacingRef(facing, ["phases", pIdx, "facings", playerId]);
      }
    }

    phase.balls?.forEach((ball, bIdx) => {
      if (ball.type === "attached") {
        checkPlayerRef(ball.playerId, [
          "phases",
          pIdx,
          "balls",
          bIdx,
          "playerId",
        ]);
      } else {
        if ("playerId" in ball.from) {
          checkPlayerRef(ball.from.playerId, [
            "phases",
            pIdx,
            "balls",
            bIdx,
            "from",
          ]);
        } else {
          checkInViewBox(
            ball.from,
            ["phases", pIdx, "balls", bIdx, "from"],
            "Ball from"
          );
        }
        if ("playerId" in ball.to) {
          checkPlayerRef(ball.to.playerId, [
            "phases",
            pIdx,
            "balls",
            bIdx,
            "to",
          ]);
        } else {
          checkInViewBox(
            ball.to,
            ["phases", pIdx, "balls", bIdx, "to"],
            "Ball to"
          );
        }
        if (ball.via) {
          checkInViewBox(
            ball.via,
            ["phases", pIdx, "balls", bIdx, "via"],
            "Ball via"
          );
        }
      }
    });

    phase.annotations?.forEach((ann, aIdx) => {
      if (ann.type === "marking") {
        checkPlayerRef(ann.fromPlayerId, [
          "phases",
          pIdx,
          "annotations",
          aIdx,
          "fromPlayerId",
        ]);
        checkPlayerRef(ann.toPlayerId, [
          "phases",
          pIdx,
          "annotations",
          aIdx,
          "toPlayerId",
        ]);
      } else if (ann.type === "gap") {
        checkPlayerRef(ann.playerAId, [
          "phases",
          pIdx,
          "annotations",
          aIdx,
          "playerAId",
        ]);
        checkPlayerRef(ann.playerBId, [
          "phases",
          pIdx,
          "annotations",
          aIdx,
          "playerBId",
        ]);
      } else if (ann.type === "runArrow") {
        if ("playerId" in ann.from) {
          checkPlayerRef(ann.from.playerId, [
            "phases",
            pIdx,
            "annotations",
            aIdx,
            "from",
          ]);
        } else {
          checkInViewBox(
            ann.from,
            ["phases", pIdx, "annotations", aIdx, "from"],
            "runArrow.from"
          );
        }
        checkInViewBox(
          ann.to,
          ["phases", pIdx, "annotations", aIdx, "to"],
          "runArrow.to"
        );
        if (ann.via) {
          checkInViewBox(
            ann.via,
            ["phases", pIdx, "annotations", aIdx, "via"],
            "runArrow.via"
          );
        }
      } else {
        if ("playerId" in ann.from) {
          checkPlayerRef(ann.from.playerId, [
            "phases",
            pIdx,
            "annotations",
            aIdx,
            "from",
          ]);
        } else {
          checkInViewBox(
            ann.from,
            ["phases", pIdx, "annotations", aIdx, "from"],
            `${ann.type}.from`
          );
        }
        if ("playerId" in ann.to) {
          checkPlayerRef(ann.to.playerId, [
            "phases",
            pIdx,
            "annotations",
            aIdx,
            "to",
          ]);
        } else {
          checkInViewBox(
            ann.to,
            ["phases", pIdx, "annotations", aIdx, "to"],
            `${ann.type}.to`
          );
        }
        if (ann.via) {
          checkInViewBox(
            ann.via,
            ["phases", pIdx, "annotations", aIdx, "via"],
            `${ann.type}.via`
          );
        }
      }
    });
  });
}
