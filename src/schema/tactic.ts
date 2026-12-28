import { z } from "zod";
import {
  BallSpecSchema,
  CameraBoxSchema,
  FacingSpecSchema,
  HalfSideSchema,
  MoveSpecSchema,
  PitchModeSchema,
  PointOrPlayerRefSchema,
  PointSchema,
  TeamRoleSchema,
  validateDiagramBoundsAndRefs,
  type BallSpec,
  type CameraBox,
  type FacingSpec,
  type HalfSide,
  type MoveSpec,
  type PitchMode,
  type Point,
  type TeamRole,
} from "./diagram";

export {
  BallSpecSchema,
  CameraBoxSchema,
  FacingSpecSchema,
  HalfSideSchema,
  MoveSpecSchema,
  PitchModeSchema,
  PointSchema,
  TeamRoleSchema,
};

export type {
  BallSpec,
  CameraBox,
  FacingSpec,
  HalfSide,
  MoveSpec,
  PitchMode,
  Point,
  TeamRole,
};

export const TeamSchema = z.enum(["home", "away"]);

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
    validateDiagramBoundsAndRefs(
      tactic,
      tactic.phases.map((phase) => ({
        ...phase,
        balls: [phase.ball],
      })),
      ctx,
      { checkAllPlayers: false }
    );
  });

export const ThemePlaylistSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(60),
  summary: z.string().min(1).max(160).optional(),
  status: z.enum(["active", "archived"]),
  tacticIds: z.array(z.string().min(1)).min(1),
});

export type PlayerEntity = z.infer<typeof PlayerEntitySchema>;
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
