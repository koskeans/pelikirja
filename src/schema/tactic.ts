import { z } from "zod";
import {
  PITCH_HEIGHT,
  PITCH_WIDTH,
  getPitchViewBox,
  isPointInBox,
  type CameraBox,
  type HalfSide,
  type PitchMode,
  type Point,
} from "../engine/geometry";

export type { CameraBox, HalfSide, PitchMode, Point };

export const DEFAULT_DURATION_MS = 1800;
export const DEFAULT_AUTO_ADVANCE_DELAY_MS = 2500;
export const DEFAULT_BALL_OFFSET: Point = { x: 0, y: -1.2 };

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
export const TeamSchema = z.enum(["home", "away"]);
export const TeamRoleSchema = z.enum(["attack", "defend"]);

const PlayerRefSchema = z.object({
  playerId: z.string().min(1),
});

export const FacingSpecSchema = z.union([
  z.number().min(-360).max(360),
  z.literal("ball"),
  PlayerRefSchema,
  PointSchema,
]);

export const PlayerEntitySchema = z.object({
  id: z.string().min(1),
  team: TeamSchema,
  label: z
    .string()
    .regex(
      /^(?:[1-9]|1[01])$/,
      'PlayerEntity.label must be a positional number from "1" to "11"'
    ),
  start: PointSchema,
  focus: z.boolean().optional(),
  facing: FacingSpecSchema.optional(),
});

export const MoveSpecSchema = z.object({
  to: PointSchema,
  via: PointSchema.optional(),
  facing: FacingSpecSchema.optional(),
});

const PointOrPlayerRefSchema = z.union([PointSchema, PlayerRefSchema]);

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

export const AnnotationSpecSchema = z.discriminatedUnion("type", [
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
]);

export const PhaseSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(50),
  instruction: z.string().min(1).max(160),
  durationMs: z.number().int().positive().optional(),
  autoAdvanceDelayMs: z.number().int().nonnegative().optional(),
  moves: z.record(z.string(), MoveSpecSchema),
  facings: z.record(z.string(), FacingSpecSchema).optional(),
  ball: BallSpecSchema,
  annotations: z.array(AnnotationSpecSchema).optional(),
});

export const TacticSchema = z
  .object({
    id: z.string().min(1),
    title: z.string().min(1).max(50),
    pitchMode: PitchModeSchema,
    halfSide: HalfSideSchema.optional(),
    homeRole: TeamRoleSchema.optional(),
    cameraBox: CameraBoxSchema.optional(),
    players: z.array(PlayerEntitySchema).min(1),
    phases: z.array(PhaseSchema).min(1),
  })
  .superRefine((tactic, ctx) => {
    const playerMap = new Map<string, PlayerEntity>();
    tactic.players.forEach((p, idx) => {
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
      tactic.pitchMode,
      tactic.halfSide,
      tactic.cameraBox
    );

    const checkInViewBox = (pt: Point, path: (string | number)[], label: string) => {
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

    tactic.players.forEach((p, idx) => {
      if (p.focus) {
        checkInViewBox(p.start, ["players", idx, "start"], `Focus player "${p.id}" start`);
      }
      checkFacingRef(p.facing, ["players", idx, "facing"]);
    });

    tactic.phases.forEach((phase, pIdx) => {
      for (const [playerId, move] of Object.entries(phase.moves)) {
        checkPlayerRef(playerId, ["phases", pIdx, "moves", playerId]);
        checkFacingRef(move.facing, ["phases", pIdx, "moves", playerId, "facing"]);
        const entity = playerMap.get(playerId);
        if (entity?.focus) {
          checkInViewBox(
            move.to,
            ["phases", pIdx, "moves", playerId, "to"],
            `Focus player "${playerId}" move.to`
          );
          if (move.via) {
            checkInViewBox(
              move.via,
              ["phases", pIdx, "moves", playerId, "via"],
              `Focus player "${playerId}" move.via`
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

      if (phase.ball.type === "attached") {
        checkPlayerRef(phase.ball.playerId, ["phases", pIdx, "ball", "playerId"]);
      } else {
        if ("playerId" in phase.ball.from) {
          checkPlayerRef(phase.ball.from.playerId, ["phases", pIdx, "ball", "from"]);
        } else {
          checkInViewBox(phase.ball.from, ["phases", pIdx, "ball", "from"], "Ball from");
        }
        if ("playerId" in phase.ball.to) {
          checkPlayerRef(phase.ball.to.playerId, ["phases", pIdx, "ball", "to"]);
        } else {
          checkInViewBox(phase.ball.to, ["phases", pIdx, "ball", "to"], "Ball to");
        }
        if (phase.ball.via) {
          checkInViewBox(phase.ball.via, ["phases", pIdx, "ball", "via"], "Ball via");
        }
      }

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
        }
      });
    });
  });

export const ThemePlaylistSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(60),
  summary: z.string().min(1).max(160).optional(),
  status: z.enum(["active", "archived"]),
  tacticIds: z.array(z.string().min(1)).min(1),
});

export type TeamRole = z.infer<typeof TeamRoleSchema>;
export type FacingSpec = z.infer<typeof FacingSpecSchema>;
export type PlayerEntity = z.infer<typeof PlayerEntitySchema>;
export type MoveSpec = z.infer<typeof MoveSpecSchema>;
export type BallSpec = z.infer<typeof BallSpecSchema>;
export type AnnotationSpec = z.infer<typeof AnnotationSpecSchema>;
export type Phase = z.infer<typeof PhaseSchema>;
export type Tactic = z.infer<typeof TacticSchema>;
export type ThemePlaylist = z.infer<typeof ThemePlaylistSchema>;

export function validatePlaybook(
  tactics: readonly Tactic[],
  themes: readonly ThemePlaylist[]
): string[] {
  const errors: string[] = [];
  const tacticIds = new Set<string>();

  for (const tactic of tactics) {
    if (tacticIds.has(tactic.id)) {
      errors.push(`Duplicate tactic id: "${tactic.id}"`);
    }
    tacticIds.add(tactic.id);

    const parsed = TacticSchema.safeParse(tactic);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        errors.push(
          `Tactic "${tactic.id}" [${issue.path.join(".")}]: ${issue.message}`
        );
      }
    }
  }

  const themeIds = new Set<string>();
  for (const theme of themes) {
    if (themeIds.has(theme.id)) {
      errors.push(`Duplicate theme id: "${theme.id}"`);
    }
    themeIds.add(theme.id);

    const parsed = ThemePlaylistSchema.safeParse(theme);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        errors.push(
          `Theme "${theme.id}" [${issue.path.join(".")}]: ${issue.message}`
        );
      }
    }

    for (const refId of theme.tacticIds) {
      if (!tacticIds.has(refId)) {
        errors.push(
          `Theme "${theme.id}" references unknown tacticId "${refId}"`
        );
      }
    }
  }

  return errors;
}
