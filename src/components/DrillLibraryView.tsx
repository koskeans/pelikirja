import { For, Show, createMemo, createSignal } from "solid-js";
import { DRILLS } from "../data/drills";
import { filterDrillCatalog } from "../data/drills/filter";
import {
  DRILL_CATEGORY_IDS,
  DRILL_CATEGORY_LABELS_FI,
  DRILL_THEME_IDS,
  DRILL_THEME_LABELS_FI,
  type DrillCategoryId,
  type DrillThemeId,
} from "../data/drills/labels";

interface DrillLibraryViewProps {
  onSelectDrill: (id: string) => void;
}

export function DrillLibraryView(props: DrillLibraryViewProps) {
  const [themeId, setThemeId] = createSignal<DrillThemeId | "">("");
  const [category, setCategory] = createSignal<DrillCategoryId | "">("");
  const [playersInput, setPlayersInput] = createSignal("");
  const [searchText, setSearchText] = createSignal("");

  const parsedPlayers = createMemo(() => {
    const raw = playersInput().trim();
    if (!raw) return undefined;
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : undefined;
  });

  const filteredDrills = createMemo(() =>
    filterDrillCatalog(DRILLS, {
      themeId: themeId() || undefined,
      category: category() || undefined,
      playerCount: parsedPlayers(),
      searchText: searchText(),
    })
  );

  const hasActiveFilter = createMemo(
    () =>
      themeId() !== "" ||
      category() !== "" ||
      playersInput().trim() !== "" ||
      searchText().trim() !== ""
  );

  const clearFilters = () => {
    setThemeId("");
    setCategory("");
    setPlayersInput("");
    setSearchText("");
  };

  return (
    <main class="drill-library-shell" data-testid="drill-library-view">
      <header class="drill-library-header">
        <h1 class="home-title">Harjoitekirjasto</h1>
        <p class="home-subtitle">
          Valmentajan harjoitepankki — suodata teeman, kategorian tai
          pelaajamäärän mukaan.
        </p>
      </header>

      <section class="drill-filters" aria-label="Suodattimet">
        <div class="drill-filter-row">
          <label class="drill-filter-field">
            <span class="drill-filter-label">Teema</span>
            <select
              class="drill-filter-input"
              data-testid="drill-filter-theme"
              value={themeId()}
              onChange={(e) =>
                setThemeId(e.currentTarget.value as DrillThemeId | "")
              }
            >
              <option value="">Kaikki teemat</option>
              <For each={DRILL_THEME_IDS}>
                {(id) => (
                  <option value={id}>{DRILL_THEME_LABELS_FI[id]}</option>
                )}
              </For>
            </select>
          </label>

          <label class="drill-filter-field">
            <span class="drill-filter-label">Kategoria</span>
            <select
              class="drill-filter-input"
              data-testid="drill-filter-category"
              value={category()}
              onChange={(e) =>
                setCategory(e.currentTarget.value as DrillCategoryId | "")
              }
            >
              <option value="">Kaikki kategoriat</option>
              <For each={DRILL_CATEGORY_IDS}>
                {(id) => (
                  <option value={id}>{DRILL_CATEGORY_LABELS_FI[id]}</option>
                )}
              </For>
            </select>
          </label>
        </div>

        <div class="drill-filter-row">
          <label class="drill-filter-field drill-filter-players-field">
            <span class="drill-filter-label">Pelaajamäärä</span>
            <input
              type="number"
              inputmode="numeric"
              min="1"
              max="40"
              class="drill-filter-input"
              data-testid="drill-filter-players"
              placeholder="esim. 12"
              value={playersInput()}
              onInput={(e) => setPlayersInput(e.currentTarget.value)}
            />
          </label>

          <label class="drill-filter-field drill-filter-search-field">
            <span class="drill-filter-label">Haku</span>
            <input
              type="search"
              class="drill-filter-input"
              data-testid="drill-filter-search"
              placeholder="Hae nimellä tai tavoitteella..."
              value={searchText()}
              onInput={(e) => setSearchText(e.currentTarget.value)}
            />
          </label>
        </div>

        <div class="drill-filter-summary">
          <span class="drill-result-count" data-testid="drill-result-count">
            {filteredDrills().length}{" "}
            {filteredDrills().length === 1 ? "harjoite" : "harjoitetta"}
          </span>
          <Show when={hasActiveFilter()}>
            <button
              type="button"
              class="drill-reset-btn"
              data-testid="drill-filter-reset"
              onClick={clearFilters}
            >
              Tyhjennä suodattimet
            </button>
          </Show>
        </div>
      </section>

      <Show
        when={filteredDrills().length > 0}
        fallback={
          <div class="drill-empty-state" data-testid="drill-empty-state">
            <p>Ei harjoitteita valituilla suodattimilla.</p>
          </div>
        }
      >
        <div class="drill-list">
          <For each={filteredDrills()}>
            {(drill) => (
              <button
                type="button"
                class="drill-row-card"
                data-testid={`drill-card-${drill.id}`}
                onClick={() => props.onSelectDrill(drill.id)}
              >
                <div class="drill-row-main">
                  <div class="drill-row-badges">
                    <span class="drill-badge drill-badge-theme">
                      {DRILL_THEME_LABELS_FI[drill.themeId]}
                    </span>
                    <span class="drill-badge drill-badge-category">
                      {DRILL_CATEGORY_LABELS_FI[drill.category]}
                    </span>
                    <Show when={drill.diagram.phases.length > 1}>
                      <span class="drill-badge drill-badge-animated">
                        Animoitu
                      </span>
                    </Show>
                  </div>
                  <h2 class="drill-row-title">{drill.title}</h2>
                  <div class="drill-row-meta">
                    <span>{drill.setup.dimensionsLabel}</span>
                    <span class="meta-sep">•</span>
                    <span>
                      {drill.setup.minPlayers}–{drill.setup.maxPlayers} pel.
                    </span>
                    <Show when={drill.setup.durationMin}>
                      {(min) => (
                        <>
                          <span class="meta-sep">•</span>
                          <span>{min()} min</span>
                        </>
                      )}
                    </Show>
                  </div>
                </div>
                <span class="tactic-chevron" aria-hidden="true">
                  <svg
                    viewBox="0 0 20 20"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M7.5 4.5L13 10l-5.5 5.5" />
                  </svg>
                </span>
              </button>
            )}
          </For>
        </div>
      </Show>
    </main>
  );
}
