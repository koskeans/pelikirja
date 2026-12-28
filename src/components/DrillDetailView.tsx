import { For, Show, createMemo, createSignal, onCleanup } from "solid-js";
import type { Drill } from "../schema/drill";
import { DRILLS_BY_ID } from "../data/drills";
import {
  DRILL_CATEGORY_LABELS_FI,
  DRILL_THEME_LABELS_FI,
} from "../data/drills/labels";
import { createPlaybackController } from "../engine/playback";
import { diagramStateAt } from "../engine/stateAt";
import { CalloutBand } from "./CalloutBand";
import { PitchCanvas } from "./PitchCanvas";
import { PlaybackControls, type PrimaryActionMode } from "./PlaybackControls";

interface DrillDetailViewProps {
  drillId: string;
  onBackToLibrary: () => void;
}

interface DrillCardProps {
  drill: Drill;
  onBackToLibrary: () => void;
}

function DrillCard(props: DrillCardProps) {
  const isMultiPhase = () => props.drill.diagram.phases.length > 1;
  const ctrl = createPlaybackController(props.drill.diagram);
  const [showGrid, setShowGrid] = createSignal(false);
  const [showLegend, setShowLegend] = createSignal(false);

  let restoreTitle: (() => void) | undefined;

  const handlePrint = () => {
    if (typeof window === "undefined") return;
    const prevTitle = document.title;
    const cleanup = () => {
      document.title = prevTitle;
      window.removeEventListener("afterprint", cleanup);
      restoreTitle = undefined;
    };
    restoreTitle?.();
    document.title = `${props.drill.title} — Pelikirja`;
    restoreTitle = cleanup;
    window.addEventListener("afterprint", cleanup);
    window.print();
  };

  onCleanup(() => {
    restoreTitle?.();
  });

  const frame = createMemo(() =>
    diagramStateAt(props.drill.diagram, ctrl.phaseIndex(), ctrl.progress(), true)
  );

  const activePhase = createMemo(
    () => props.drill.diagram.phases[ctrl.phaseIndex()]
  );

  const canRestart = createMemo(
    () => ctrl.phaseIndex() > 0 || ctrl.progress() > 0 || ctrl.isPlaying()
  );

  const primaryMode = createMemo<PrimaryActionMode>(() => {
    if (ctrl.isPlaying()) return "pause";
    if (ctrl.progress() >= 1) {
      return ctrl.phaseIndex() < props.drill.diagram.phases.length - 1
        ? "next"
        : "replay";
    }
    return "play";
  });

  return (
    <main class="drill-detail-shell" data-testid="drill-detail-view">
      <header class="top-bar">
        <button
          type="button"
          class="back-btn"
          data-testid="btn-back"
          aria-label="Takaisin harjoitekirjastoon"
          onClick={props.onBackToLibrary}
        >
          <svg
            viewBox="0 0 20 20"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12.5 4.5L7 10l5.5 5.5" />
          </svg>
          <span>Harjoitteet</span>
        </button>

        <div class="top-title-wrap">
          <span class="top-bar-sublabel">
            {DRILL_CATEGORY_LABELS_FI[props.drill.category]}
          </span>
        </div>

        <div class="top-right">
          <Show when={isMultiPhase()}>
            <span class="phase-counter" data-testid="phase-counter">
              {ctrl.phaseIndex() + 1} / {props.drill.diagram.phases.length}
            </span>
          </Show>
          <Show when={import.meta.env.DEV}>
            <button
              type="button"
              class={`grid-toggle ${showGrid() ? "ctrl-active" : ""}`}
              data-testid="btn-dev-grid"
              onClick={() => setShowGrid((v) => !v)}
            >
              Grid
            </button>
          </Show>
          <button
            type="button"
            class="print-btn"
            data-testid="btn-drill-print"
            aria-label="Tulosta tai tallenna PDF"
            onClick={handlePrint}
          >
            <svg
              viewBox="0 0 20 20"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 7V3h10v4" />
              <rect x="3" y="7" width="14" height="7" rx="1.5" />
              <path d="M5.5 11.5h9V17h-9z" />
            </svg>
            <span>PDF</span>
          </button>
          <button
            type="button"
            class={`legend-toggle-btn ${showLegend() ? "ctrl-active" : ""}`}
            data-testid="drill-legend-toggle"
            aria-label="Näytä symbolien selite"
            aria-expanded={showLegend()}
            onClick={() => setShowLegend((v) => !v)}
          >
            ?
          </button>
        </div>
      </header>

      <div class="drill-detail-body">
        {/* 1. Header metadata block */}
        <section class="drill-header-card">
          <Show when={props.drill.status === "archived"}>
            <div
              class="drill-archived-banner"
              data-testid="drill-archived-banner"
            >
              Arkistoitu — harjoite ei näy oletuslistauksessa, mutta suora linkki
              toimii edelleen.
            </div>
          </Show>

          <div class="drill-row-badges">
            <span class="drill-badge drill-badge-theme">
              {DRILL_THEME_LABELS_FI[props.drill.themeId]}
            </span>
            <For each={props.drill.secondaryThemes ?? []}>
              {(sec) => (
                <span class="drill-badge drill-badge-secondary">
                  {DRILL_THEME_LABELS_FI[sec]}
                </span>
              )}
            </For>
            <span class="drill-badge drill-badge-category">
              {DRILL_CATEGORY_LABELS_FI[props.drill.category]}
            </span>
          </div>

          <h1 class="drill-detail-title">{props.drill.title}</h1>

          <div class="drill-meta-chips">
            <span class="drill-meta-chip">
              {props.drill.setup.dimensionsLabel}
            </span>
            <span class="drill-meta-chip">
              {props.drill.setup.minPlayers}–{props.drill.setup.maxPlayers} pel.
              (ihanne {props.drill.setup.idealPlayers})
            </span>
            <Show when={props.drill.setup.durationMin}>
              {(min) => <span class="drill-meta-chip">{min()} min</span>}
            </Show>
          </div>

          <Show when={showLegend()}>
            <div class="drill-legend" data-testid="drill-legend">
              <div class="drill-legend-title">Symbolien selite</div>
              <ul class="drill-legend-list">
                <li>
                  <span class="legend-swatch legend-pass" aria-hidden="true" />
                  <span>Yhtenäinen nuoli = Syöttö</span>
                </li>
                <li>
                  <span class="legend-swatch legend-run" aria-hidden="true" />
                  <span>Katkonuoli = Juoksu / liike ilman palloa</span>
                </li>
                <li>
                  <span
                    class="legend-swatch legend-dribble"
                    aria-hidden="true"
                  />
                  <span>Aaltonuoli = Kuljetus pallolla</span>
                </li>
                <li>
                  <span class="legend-swatch legend-joker" aria-hidden="true">
                    J
                  </span>
                  <span>Keltainen merkki = Jokeri (neutraali pelaaja)</span>
                </li>
              </ul>
            </div>
          </Show>
        </section>

        {/* 2. Metric SVG Diagram (+ CalloutBand & PlaybackControls only when multi-phase) */}
        <section class="drill-diagram-slot" data-testid="drill-diagram-slot">
          <PitchCanvas
            scene={props.drill.diagram}
            ariaLabel={props.drill.title}
            frame={frame}
            showGrid={showGrid}
          />
          <div class="drill-print-legend" data-testid="drill-print-legend">
            <span>— Syöttö</span>
            <span>- - Juoksu</span>
            <span>~ Kuljetus</span>
            <span>J = Jokeri</span>
          </div>
          <Show when={isMultiPhase()}>
            <div class="drill-playback-stack">
              <CalloutBand
                title={activePhase().title ?? ""}
                instruction={activePhase().instruction ?? ""}
                phaseIndex={ctrl.phaseIndex()}
                phaseCount={props.drill.diagram.phases.length}
                progress={ctrl.progress()}
                onSelectPhase={ctrl.goToPhase}
              />
              <PlaybackControls
                canRestart={canRestart()}
                primaryMode={primaryMode()}
                onRestart={ctrl.restart}
                onPrimaryAction={ctrl.togglePlay}
              />
            </div>
            <div class="drill-print-phases" data-testid="drill-print-phases">
              <div class="drill-print-phases-title">Vaiheet</div>
              <ol class="drill-print-phases-list">
                <For each={props.drill.diagram.phases}>
                  {(phase) => (
                    <li>
                      <strong>{phase.title}:</strong> {phase.instruction}
                    </li>
                  )}
                </For>
              </ol>
            </div>
          </Show>
        </section>

        {/* 3. Coaching key points & learning objective */}
        <section class="drill-section-card drill-section-accent drill-area-coaching">
          <h2 class="drill-section-heading">
            Opetettavat avainasiat ja oppimistavoite
          </h2>
          <p class="drill-objective-text">{props.drill.objective}</p>
          <ul class="drill-bullet-list">
            <For each={props.drill.coachingPoints}>
              {(point) => <li>{point}</li>}
            </For>
          </ul>
        </section>

        {/* 4. Drill flow */}
        <section class="drill-section-card drill-area-flow">
          <h2 class="drill-section-heading">Harjoitteen kulku</h2>
          <ol class="drill-flow-list">
            <For each={props.drill.flow}>{(step) => <li>{step}</li>}</For>
          </ol>
        </section>

        {/* 5. Setup & equipment */}
        <section class="drill-section-card drill-area-setup">
          <h2 class="drill-section-heading">Järjestelyt ja välineet</h2>
          <dl class="drill-setup-grid">
            <div class="drill-setup-item">
              <dt>Alueen mitat</dt>
              <dd>{props.drill.setup.dimensionsLabel}</dd>
            </div>
            <div class="drill-setup-item">
              <dt>Pelaajamäärä</dt>
              <dd>
                min {props.drill.setup.minPlayers} / ihanne{" "}
                {props.drill.setup.idealPlayers} / max{" "}
                {props.drill.setup.maxPlayers}
              </dd>
            </div>
            <Show when={props.drill.setup.durationMin}>
              {(min) => (
                <div class="drill-setup-item">
                  <dt>Suosituskesto</dt>
                  <dd>{min()} min</dd>
                </div>
              )}
            </Show>
          </dl>
          <Show when={props.drill.setup.equipmentSummary.length > 0}>
            <div class="drill-sub-block">
              <h3 class="drill-subheading">Välineet</h3>
              <ul class="drill-bullet-list">
                <For each={props.drill.setup.equipmentSummary}>
                  {(item) => <li>{item}</li>}
                </For>
              </ul>
            </div>
          </Show>
        </section>

        {/* 6. Absence variations & progressions */}
        <Show
          when={
            (props.drill.absenceVariations &&
              props.drill.absenceVariations.length > 0) ||
            props.drill.progressions.length > 0
          }
        >
          <section class="drill-section-card drill-area-variations">
            <h2 class="drill-section-heading">
              Poissaolot, pelaajamäärävariaatiot ja progressiot
            </h2>

            <Show
              when={
                props.drill.absenceVariations &&
                props.drill.absenceVariations.length > 0
              }
            >
              <div class="drill-absence-list">
                <For each={props.drill.absenceVariations ?? []}>
                  {(variant) => (
                    <div class="drill-absence-card">
                      <div class="drill-absence-count">
                        {variant.playerCount}
                      </div>
                      <p class="drill-absence-text">{variant.adjustment}</p>
                    </div>
                  )}
                </For>
              </div>
            </Show>

            <Show when={props.drill.progressions.length > 0}>
              <div class="drill-sub-block">
                <h3 class="drill-subheading">Progressiot</h3>
                <ul class="drill-bullet-list">
                  <For each={props.drill.progressions}>
                    {(prog) => <li>{prog}</li>}
                  </For>
                </ul>
              </div>
            </Show>
          </section>
        </Show>
      </div>
    </main>
  );
}

export function DrillDetailView(props: DrillDetailViewProps) {
  const drill = createMemo(() => DRILLS_BY_ID[props.drillId]);

  return (
    <Show
      when={drill()}
      keyed
      fallback={
        <main class="drill-detail-shell" data-testid="drill-not-found">
          <header class="top-bar">
            <button
              type="button"
              class="back-btn"
              data-testid="btn-back"
              onClick={props.onBackToLibrary}
            >
              <svg
                viewBox="0 0 20 20"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M12.5 4.5L7 10l5.5 5.5" />
              </svg>
              <span>Harjoitteet</span>
            </button>
            <div class="top-title-wrap">
              <span class="top-bar-sublabel">Harjoitekirjasto</span>
            </div>
            <div class="top-right" />
          </header>

          <div class="drill-not-found-body">
            <h1>Harjoitetta ei löytynyt</h1>
            <p>
              Tunnisteella <code>{props.drillId}</code> ei löytynyt julkaistua
              harjoitetta. Linkki voi olla virheellinen tai harjoitetta ei ole
              vielä julkaistu.
            </p>
            <button
              type="button"
              class="ctrl-btn ctrl-primary"
              data-testid="btn-not-found-library"
              onClick={props.onBackToLibrary}
            >
              Avaa harjoitekirjasto
            </button>
          </div>
        </main>
      }
    >
      {(found) => (
        <DrillCard drill={found} onBackToLibrary={props.onBackToLibrary} />
      )}
    </Show>
  );
}
