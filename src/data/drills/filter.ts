import type { Drill } from "../../schema/drill";
import type { DrillCategoryId, DrillThemeId } from "./labels";

export interface DrillFilterQuery {
  themeId?: DrillThemeId;
  category?: DrillCategoryId;
  playerCount?: number;
  searchText?: string;
  includeArchived?: boolean;
}

export function filterDrillCatalog(
  drills: readonly Drill[],
  query: DrillFilterQuery
): Drill[] {
  const trimmedSearch = query.searchText?.trim().toLocaleLowerCase("fi") ?? "";
  const validPlayerCount =
    query.playerCount !== undefined &&
    Number.isFinite(query.playerCount) &&
    query.playerCount > 0
      ? query.playerCount
      : undefined;

  return drills.filter((drill) => {
    if (!query.includeArchived && drill.status === "archived") {
      return false;
    }

    if (query.themeId) {
      const matchesPrimary = drill.themeId === query.themeId;
      const matchesSecondary =
        drill.secondaryThemes?.includes(query.themeId) ?? false;
      if (!matchesPrimary && !matchesSecondary) {
        return false;
      }
    }

    if (query.category && drill.category !== query.category) {
      return false;
    }

    if (
      validPlayerCount !== undefined &&
      (validPlayerCount < drill.setup.minPlayers ||
        validPlayerCount > drill.setup.maxPlayers)
    ) {
      return false;
    }

    if (trimmedSearch.length > 0) {
      const haystackTitle = drill.title.toLocaleLowerCase("fi");
      const haystackObjective = drill.objective.toLocaleLowerCase("fi");
      if (
        !haystackTitle.includes(trimmedSearch) &&
        !haystackObjective.includes(trimmedSearch)
      ) {
        return false;
      }
    }

    return true;
  });
}
