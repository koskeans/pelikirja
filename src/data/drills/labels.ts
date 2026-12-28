export const DRILL_THEME_IDS = [
  "high-press",
  "build-up",
  "pocket-play",
  "superiority-concepts",
  "progression",
  "finishing",
  "defending",
  "transitions",
  "passing",
  "warmup",
] as const;

export type DrillThemeId = (typeof DRILL_THEME_IDS)[number];

export const DRILL_THEME_LABELS_FI: Record<DrillThemeId, string> = {
  "high-press": "Korkea prässi",
  "build-up": "Pelin avaaminen",
  "pocket-play": "Taskupeli",
  "superiority-concepts": "Edun käsitteet",
  progression: "Eteneminen",
  finishing: "Maalinteko",
  defending: "Puolustaminen",
  transitions: "Tilanteenvaihdot",
  passing: "Syöttäminen",
  warmup: "Alkulämmittely",
};

export const DRILL_CATEGORY_IDS = [
  "warmup",
  "passing-circuit",
  "rondo",
  "positional",
  "ssg",
  "finishing",
] as const;

export type DrillCategoryId = (typeof DRILL_CATEGORY_IDS)[number];

export const DRILL_CATEGORY_LABELS_FI: Record<DrillCategoryId, string> = {
  warmup: "Alkulämmittely",
  "passing-circuit": "Syöttökierto",
  rondo: "Rondo",
  positional: "Hallintapeli",
  ssg: "Pienpeli",
  finishing: "Viimeistely",
};
