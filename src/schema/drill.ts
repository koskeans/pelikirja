import { z } from "zod";
import {
  DRILL_CATEGORY_IDS,
  DRILL_THEME_IDS,
  type DrillCategoryId,
  type DrillThemeId,
} from "../data/drills/labels";
import {
  BallSpecSchema,
  CameraBoxSchema,
  DiagramAnnotationSpecSchema,
  DiagramEquipmentSchema,
  DiagramTeamSchema,
  FacingSpecSchema,
  HalfSideSchema,
  MoveSpecSchema,
  PitchModeSchema,
  PointSchema,
  TeamRoleSchema,
  validateDiagramBoundsAndRefs,
} from "./diagram";

export type { DrillCategoryId, DrillThemeId };

export const DrillThemeIdSchema = z.enum(DRILL_THEME_IDS);
export const DrillCategoryIdSchema = z.enum(DRILL_CATEGORY_IDS);
export const DrillStatusSchema = z.enum(["active", "archived"]);

const DRILL_ID_REGEX = /^[a-z0-9-]+$/;
const DRILL_LABEL_REGEX = /^(?:|[1-9]|1[01]|[A-H]|J|MV|GK)$/;

const PRIVACY_LEAK_PATTERNS: readonly { label: string; regex: RegExp }[] = [
  { label: "ISO date", regex: /\b\d{4}-\d{2}-\d{2}\b/ },
  { label: "Finnish date", regex: /\b\d{1,2}\.\d{1,2}\.\d{4}\b/ },
  { label: "24-hour clock time", regex: /\b(?:[01]\d|2[0-3]):[0-5]\d\b/ },
  { label: "email address", regex: /\b[^\s@]+@[^\s@]+\.[^\s@]+\b/ },
  {
    label: "Finnish phone number",
    regex: /(?:\+358[\s-]?(?:4\d|50)|\b0[45]\d)[\s-]?\d{3}[\s-]?\d{3,4}\b/,
  },
];

export const DrillPlayerEntitySchema = z.object({
  id: z.string().min(1),
  team: DiagramTeamSchema,
  label: z
    .string()
    .regex(
      DRILL_LABEL_REGEX,
      'DrillPlayerEntity.label must be blank, "1"-"11", "A"-"H", "J", "MV", or "GK"'
    ),
  start: PointSchema,
  focus: z.boolean().optional(),
  facing: FacingSpecSchema.optional(),
});

export const DrillPhaseSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(50).optional(),
  instruction: z.string().min(1).max(160).optional(),
  durationMs: z.number().int().positive().optional(),
  moves: z.record(z.string(), MoveSpecSchema),
  facings: z.record(z.string(), FacingSpecSchema).optional(),
  balls: z.array(BallSpecSchema).max(4).optional(),
  annotations: z.array(DiagramAnnotationSpecSchema).optional(),
});

export const DrillDiagramSchema = z
  .object({
    pitchMode: PitchModeSchema,
    halfSide: HalfSideSchema.optional(),
    homeRole: TeamRoleSchema.optional(),
    cameraBox: CameraBoxSchema.optional(),
    players: z.array(DrillPlayerEntitySchema).min(1),
    equipment: DiagramEquipmentSchema.optional(),
    phases: z.array(DrillPhaseSchema).min(1).max(10),
  })
  .superRefine((diagram, ctx) => {
    validateDiagramBoundsAndRefs(diagram, diagram.phases, ctx, {
      checkAllPlayers: true,
    });

    const zones = diagram.equipment?.zones ?? [];
    const standaloneCones = diagram.equipment?.cones?.length ?? 0;
    const cornerConesCount =
      zones.filter((zone) => zone.cornerCones !== undefined).length * 4;
    const totalCones = standaloneCones + cornerConesCount;

    if (totalCones > 30) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["equipment", "cones"],
        message: `Total cone count (${totalCones}) exceeds maximum of 30`,
      });
    }
    if (zones.length > 8) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["equipment", "zones"],
        message: `Zone count (${zones.length}) exceeds maximum of 8`,
      });
    }
    const miniGoals = diagram.equipment?.miniGoals?.length ?? 0;
    if (miniGoals > 12) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["equipment", "miniGoals"],
        message: `Mini-goal count (${miniGoals}) exceeds maximum of 12`,
      });
    }

    diagram.phases.forEach((phase, pIdx) => {
      const arrowCount = (phase.annotations ?? []).filter(
        (ann) =>
          ann.type === "runArrow" ||
          ann.type === "passArrow" ||
          ann.type === "dribbleArrow"
      ).length;
      if (arrowCount > 20) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["phases", pIdx, "annotations"],
          message: `Phase arrow count (${arrowCount}) exceeds maximum of 20`,
        });
      }

      if (diagram.phases.length > 1) {
        if (!phase.title) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["phases", pIdx, "title"],
            message: "Multi-phase drill requires phase title (1..50 chars)",
          });
        }
        if (!phase.instruction) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["phases", pIdx, "instruction"],
            message:
              "Multi-phase drill requires phase instruction (1..160 chars)",
          });
        }
      }
    });
  });

export const DrillSetupSchema = z
  .object({
    dimensionsLabel: z.string().min(1).max(60),
    minPlayers: z.number().int().positive(),
    idealPlayers: z.number().int().positive(),
    maxPlayers: z.number().int().positive(),
    durationMin: z.number().int().positive().optional(),
    equipmentSummary: z.array(z.string().min(1)),
  })
  .superRefine((setup, ctx) => {
    if (setup.minPlayers > setup.idealPlayers) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["minPlayers"],
        message: "minPlayers must be <= idealPlayers",
      });
    }
    if (setup.idealPlayers > setup.maxPlayers) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["idealPlayers"],
        message: "idealPlayers must be <= maxPlayers",
      });
    }
  });

export const AbsenceVariationSchema = z.object({
  playerCount: z.string().min(1).max(40),
  adjustment: z.string().min(1).max(240),
});

export const DrillSchema = z
  .object({
    id: z
      .string()
      .min(1)
      .regex(DRILL_ID_REGEX, "Drill id must be URL-safe kebab-case [a-z0-9-]"),
    title: z.string().min(1).max(80),
    themeId: DrillThemeIdSchema,
    secondaryThemes: z.array(DrillThemeIdSchema).max(2).optional(),
    category: DrillCategoryIdSchema,
    status: DrillStatusSchema,
    objective: z.string().min(1).max(220),
    coachingPoints: z.array(z.string().min(1)).min(2).max(6),
    flow: z.array(z.string().min(1)).min(1),
    setup: DrillSetupSchema,
    absenceVariations: z.array(AbsenceVariationSchema).optional(),
    progressions: z.array(z.string().min(1)),
    diagram: DrillDiagramSchema,
  })
  .superRefine((drill, ctx) => {
    if (drill.secondaryThemes) {
      const seen = new Set<DrillThemeId>();
      drill.secondaryThemes.forEach((sec, idx) => {
        if (sec === drill.themeId) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["secondaryThemes", idx],
            message: `secondaryThemes must not repeat primary themeId "${drill.themeId}"`,
          });
        }
        if (seen.has(sec)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["secondaryThemes", idx],
            message: `Duplicate secondaryTheme "${sec}"`,
          });
        }
        seen.add(sec);
      });
    }

    if (
      drill.category !== "warmup" &&
      (!drill.absenceVariations || drill.absenceVariations.length < 1)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["absenceVariations"],
        message:
          'absenceVariations must include at least 1 entry for categories other than "warmup"',
      });
    }

    const scanText = (text: string | undefined, path: (string | number)[]) => {
      if (!text) return;
      for (const pattern of PRIVACY_LEAK_PATTERNS) {
        if (pattern.regex.test(text)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path,
            message: `Potential privacy leak (${pattern.label}) detected`,
          });
        }
      }
    };

    scanText(drill.id, ["id"]);
    scanText(drill.title, ["title"]);
    scanText(drill.objective, ["objective"]);
    drill.coachingPoints.forEach((pt, idx) =>
      scanText(pt, ["coachingPoints", idx])
    );
    drill.flow.forEach((step, idx) => scanText(step, ["flow", idx]));
    scanText(drill.setup.dimensionsLabel, ["setup", "dimensionsLabel"]);
    drill.setup.equipmentSummary.forEach((item, idx) =>
      scanText(item, ["setup", "equipmentSummary", idx])
    );
    drill.absenceVariations?.forEach((v, idx) => {
      scanText(v.playerCount, ["absenceVariations", idx, "playerCount"]);
      scanText(v.adjustment, ["absenceVariations", idx, "adjustment"]);
    });
    drill.progressions.forEach((prog, idx) =>
      scanText(prog, ["progressions", idx])
    );
    drill.diagram.phases.forEach((phase, idx) => {
      scanText(phase.title, ["diagram", "phases", idx, "title"]);
      scanText(phase.instruction, ["diagram", "phases", idx, "instruction"]);
    });
  });

export type DrillStatus = z.infer<typeof DrillStatusSchema>;
export type DrillPlayerEntity = z.infer<typeof DrillPlayerEntitySchema>;
export type DrillPhase = z.infer<typeof DrillPhaseSchema>;
export type DrillDiagram = z.infer<typeof DrillDiagramSchema>;
export type DrillSetup = z.infer<typeof DrillSetupSchema>;
export type AbsenceVariation = z.infer<typeof AbsenceVariationSchema>;
export type Drill = z.infer<typeof DrillSchema>;

export interface DrillCatalogEntry {
  id: string;
  title: string;
  themeId: DrillThemeId;
  secondaryThemes: DrillThemeId[];
  category: DrillCategoryId;
  status: DrillStatus;
  minPlayers: number;
  idealPlayers: number;
  maxPlayers: number;
  dimensionsLabel: string;
  animated: boolean;
  objective: string;
}

export function projectDrillCatalog(
  drills: readonly Drill[]
): DrillCatalogEntry[] {
  return [...drills]
    .sort((a, b) => a.id.localeCompare(b.id, "en"))
    .map((drill) => ({
      id: drill.id,
      title: drill.title,
      themeId: drill.themeId,
      secondaryThemes: [...(drill.secondaryThemes ?? [])],
      category: drill.category,
      status: drill.status,
      minPlayers: drill.setup.minPlayers,
      idealPlayers: drill.setup.idealPlayers,
      maxPlayers: drill.setup.maxPlayers,
      dimensionsLabel: drill.setup.dimensionsLabel,
      animated: drill.diagram.phases.length > 1,
      objective: drill.objective,
    }));
}

export function validateDrillLibrary(
  drills: readonly Drill[],
  catalogJson: unknown
): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();

  for (const drill of drills) {
    if (ids.has(drill.id)) {
      errors.push(`Duplicate drill id: "${drill.id}"`);
    }
    ids.add(drill.id);

    const parsed = DrillSchema.safeParse(drill);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        errors.push(
          `Drill "${drill.id}" [${issue.path.join(".")}]: ${issue.message}`
        );
      }
    }
  }

  const expectedCatalog = projectDrillCatalog(drills);
  if (JSON.stringify(catalogJson) !== JSON.stringify(expectedCatalog)) {
    errors.push(
      'Drill catalog (src/data/drills/catalog.json) is out of sync with src/data/drills/index.ts. Run "npm run sync:drills".'
    );
  }

  return errors;
}
