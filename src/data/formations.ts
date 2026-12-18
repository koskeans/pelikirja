import type { PlayerEntity } from "../schema/tactic";

export type FormationPresetId =
  | "home-4-4-2"
  | "away-4-4-2"
  | "home-3-2-3-2"
  | "away-4-2-3-1";

export interface FormationOptions {
  overrides?: Record<string, Partial<Omit<PlayerEntity, "id" | "team">>>;
  include?: string[];
  exclude?: string[];
}

const HOME_4_4_2: readonly PlayerEntity[] = [
  { id: "home-1", team: "home", label: "1", start: { x: 34, y: 98 } },
  { id: "home-2", team: "home", label: "2", start: { x: 56, y: 80 } },
  { id: "home-3", team: "home", label: "3", start: { x: 12, y: 80 } },
  { id: "home-4", team: "home", label: "4", start: { x: 43, y: 82 } },
  { id: "home-5", team: "home", label: "5", start: { x: 25, y: 82 } },
  { id: "home-6", team: "home", label: "6", start: { x: 27, y: 58 } },
  { id: "home-7", team: "home", label: "7", start: { x: 56, y: 54 } },
  { id: "home-8", team: "home", label: "8", start: { x: 41, y: 58 } },
  { id: "home-9", team: "home", label: "9", start: { x: 40, y: 34 } },
  { id: "home-10", team: "home", label: "10", start: { x: 28, y: 34 } },
  { id: "home-11", team: "home", label: "11", start: { x: 12, y: 54 } },
];

const AWAY_4_4_2: readonly PlayerEntity[] = [
  { id: "away-1", team: "away", label: "1", start: { x: 34, y: 7 } },
  { id: "away-2", team: "away", label: "2", start: { x: 10, y: 24 } },
  { id: "away-3", team: "away", label: "3", start: { x: 58, y: 24 } },
  { id: "away-4", team: "away", label: "4", start: { x: 24, y: 18 } },
  { id: "away-5", team: "away", label: "5", start: { x: 44, y: 18 } },
  { id: "away-6", team: "away", label: "6", start: { x: 34, y: 36 } },
  { id: "away-7", team: "away", label: "7", start: { x: 12, y: 46 } },
  { id: "away-8", team: "away", label: "8", start: { x: 44, y: 42 } },
  { id: "away-9", team: "away", label: "9", start: { x: 28, y: 66 } },
  { id: "away-10", team: "away", label: "10", start: { x: 40, y: 66 } },
  { id: "away-11", team: "away", label: "11", start: { x: 56, y: 46 } },
];

const HOME_3_2_3_2: readonly PlayerEntity[] = [
  { id: "home-1", team: "home", label: "1", start: { x: 34, y: 98 } },
  // Back 3
  { id: "home-3", team: "home", label: "3", start: { x: 19, y: 48 } },
  { id: "home-5", team: "home", label: "5", start: { x: 34, y: 48 } },
  { id: "home-2", team: "home", label: "2", start: { x: 49, y: 48 } },
  // Double pivot (2)
  { id: "home-6", team: "home", label: "6", start: { x: 26, y: 37 } },
  { id: "home-4", team: "home", label: "4", start: { x: 42, y: 37 } },
  // Upper 3
  { id: "home-11", team: "home", label: "11", start: { x: 18, y: 27 } },
  { id: "home-8", team: "home", label: "8", start: { x: 34, y: 27 } },
  { id: "home-7", team: "home", label: "7", start: { x: 50, y: 27 } },
  // Front 2
  { id: "home-10", team: "home", label: "10", start: { x: 27, y: 17 } },
  { id: "home-9", team: "home", label: "9", start: { x: 41, y: 17 } },
];

const AWAY_4_2_3_1: readonly PlayerEntity[] = [
  { id: "away-1", team: "away", label: "1", start: { x: 34, y: 5.5 } },
  { id: "away-2", team: "away", label: "2", start: { x: 8, y: 21 } },
  { id: "away-4", team: "away", label: "4", start: { x: 23, y: 14 } },
  { id: "away-5", team: "away", label: "5", start: { x: 45, y: 14 } },
  { id: "away-3", team: "away", label: "3", start: { x: 60, y: 21 } },
  { id: "away-6", team: "away", label: "6", start: { x: 26, y: 28 } },
  { id: "away-8", team: "away", label: "8", start: { x: 42, y: 28 } },
  { id: "away-7", team: "away", label: "7", start: { x: 11, y: 39 } },
  { id: "away-10", team: "away", label: "10", start: { x: 34, y: 38 } },
  { id: "away-11", team: "away", label: "11", start: { x: 57, y: 39 } },
  { id: "away-9", team: "away", label: "9", start: { x: 34, y: 49 } },
];

const PRESETS: Record<FormationPresetId, readonly PlayerEntity[]> = {
  "home-4-4-2": HOME_4_4_2,
  "away-4-4-2": AWAY_4_4_2,
  "home-3-2-3-2": HOME_3_2_3_2,
  "away-4-2-3-1": AWAY_4_2_3_1,
};

export function createFormation(
  presetId: FormationPresetId,
  options: FormationOptions = {}
): PlayerEntity[] {
  const { overrides = {}, include, exclude } = options;
  const includeSet = include ? new Set(include) : undefined;
  const excludeSet = exclude ? new Set(exclude) : undefined;

  return PRESETS[presetId]
    .filter((p) => {
      if (includeSet && !includeSet.has(p.id)) return false;
      if (excludeSet && excludeSet.has(p.id)) return false;
      return true;
    })
    .map((p) => {
      const ov = overrides[p.id];
      if (!ov) {
        return { ...p, start: { ...p.start } };
      }
      return {
        ...p,
        ...ov,
        start: ov.start ? { ...ov.start } : { ...p.start },
      };
    });
}
