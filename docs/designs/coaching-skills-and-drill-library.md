# Pelikirja — Coaching Skills & Drill Library

*   **Author:** koskeans
*   **Status:** Approved
*   **Date:** 2026-12-28

--------------------------------------------------------------------------------

## Overview

Pelikirja is a public, portrait-first static web application on GitHub Pages that serves 15-year-old football players as a mobile tactical playbook (`11` match tactics across `4` themes).

This design extends Pelikirja along **two separate tracks** to solve weekly planning and pitch-side drill execution without adding coach-only screens to the player playbook:

1.  **Track 1 — Local, club-agnostic AI coaching skills (shipped first):** Structured AI skills under `.agents/skills/` referencing `game-principles` and `football-dictionary`. They audit a coach's private local season and period plans, define progressive weekly steps with observable on-pitch cues, and generate Finnish WhatsApp session plans linking to Pelikirja drills. No season plans, period plans, club names, or schedules are committed to the public repository.
2.  **Track 2 — Public, unauthenticated Drill Library (shipped second):** A coach-oriented Drill Library (`#/drills`, `#/drills/<id>`) isolated from player navigation (`#/`). Rather than importing an unmaintained 300-drill archive where half the entries are near-duplicates, the library targets a curated set of roughly **30–100 canonical drills**, with player-count adaptations, progressions, and variations defined inside each drill. Each mobile drill card pairs structured pitch-side coaching fields with a shared metric SVG diagram engine supporting both 1-phase static setups and optional multi-phase step/animated sequences.

Both tracks share a generated JSON drill catalog contract: Track 1 skills check drills against `game-principles` and deduplication rules, while Track 2 hosts mobile-readable drill cards that make Track 1's WhatsApp session plans executable by any coach on the pitch.

## The Problem

Weekly coaching preparation and pitch-side delivery break down in two places:

1.  **Period progression is invisible and unverified:** Training plans are built manually in Excel as one static weekly template per 8–15 week period and adapted ad-hoc in WhatsApp. Broad goals without weekly progression or observable on-pitch cues leave coaches at the end of a period without clear evidence that players learned the theme before moving on.
2.  **Drills are undocumented:** Drills often omit learning objectives, coaching key points, setup dimensions, and adjustments for last-minute absences or injuries. When the head coach is absent or an assistant coach runs a station, executing the planned drill accurately is hard. Earlier drawing tools accumulated roughly 300 entries over 5–6 years (about half abandoned due to near-duplicates), and static diagrams with 15–20 overlapping arrows were hard to read for multi-step passing circuits.

**Proposed Solution:** Process private local season plans through club-agnostic AI coaching skills (Track 1) and publish curated, executable drills in a route-isolated Drill Library inside Pelikirja (Track 2) on top of the shared metric SVG diagram engine.

## Goals

*   **Local period and session planning (Track 1):** A coach can audit a local season or period plan against `game-principles`, break a period into progressive weekly steps with observable on-pitch cues, and generate a WhatsApp session plan without committing private club, player, or schedule data to git.
*   **Pitch-side executable drill cards (Track 2):** An assistant coach opening `#/drills/<id>` on a phone immediately sees, in order: (1) header with title, theme/category badges, and dimension/player-count metadata chips, (2) the metric SVG diagram, (3) coaching key points and learning objective, (4) drill flow, (5) full setup and equipment details, and (6) player-count/absence variations and progressions.
*   **Curated canonical library (~30–100 drills):** AI skills inspect a generated drill catalog before authoring and prefer adding a variation or progression to an existing drill over creating near-duplicates. Drills support `active` and `archived` status; archived drills stay hidden from default browse results while remaining routable by direct URL as long as their ID stays in the deployed bundle.
*   **Single diagram engine for static setups and passing circuits:** Warmups, rondos, and small-sided games (SSGs) render as 1-phase static diagrams without inactive playback controls, while multi-step passing circuits reuse the same metric SVG engine for optional multi-phase stepping and animation.
*   **No bundle, UI, or privacy regression to the player playbook:** Players visiting `#/` download `0 KB` of Drill Library UI or data and see no drill links in their navigation. Existing `1`–`11` tactic privacy validation stays unchanged, and drills enforce a closed token-label allowlist plus automated leak checks in CI.
*   **Phased rollout:** Track 1 planning skills and Finnish drill vocabulary ship first and work immediately in plain text; Track 2 diagram primitives, `#/drills` routes, generated catalog, and `create-drill` ship on top.

## Non-Goals

*   **Web UI for season or period plans:** Season and period plans stay local and private outside the public repository and GitHub Pages site.
*   **Web UI for training session templates (`harjoituspohjat`) in v1:** WhatsApp session plans generated by Track 1 skills with direct `#/drills/<id>` links cover weekly distribution in v1.
*   **Bulk migration of 100–300 legacy drills:** The library grows incrementally with canonical drills that meet schema and coaching-field requirements rather than importing unvetted legacy archives.
*   **Drag-and-drop visual editor, user authentication, backend server, or usage analytics:** Pelikirja remains a static, code-driven GitHub Pages application.
*   **Offline Service Worker caching in v1:** Mitigated initially by including brief dimensions, player splits, and cues beside each URL in WhatsApp session text and by single-chunk drill loading once `#/drills` opens.
*   **Prerendered WhatsApp Open Graph preview cards per drill in v1:** Static SPA routes share the site default preview; WhatsApp session text carries each drill's title and summary directly above its URL.

## Open Questions

None — all architectural questions identified during ideation have been resolved and incorporated into the Technical Plan.

## Critical User Journeys (CUJs)

### CUJ 1: Coach audits a local period plan and prepares a progressive weekly session (Track 1)

*   **Given:** The coach keeps a local draft season or period plan outside tracked git paths (inside the gitignored `context/` directory or an external local folder) and wants to plan the next training week aligned with `game-principles`.
*   **When:** The coach invokes the local `plan-training` skill in an AI coding CLI to review the period plan, set progressive weekly cues, and assemble a session for a target player count.
*   **Then:** The skill flags gaps or conflicts against `game-principles` and proposes concrete weekly progression cues. It reads the generated JSON drill catalog to select matching active drills, verifies every referenced drill ID exists (warning if a new drill has uncommitted or unpushed local changes), and outputs a Finnish WhatsApp session message with direct `#/drills/<id>` links. No private club, schedule, or player files are staged or committed to git.

### CUJ 2: Assistant coach runs a drill on the pitch and adapts to absences (Track 2)

*   **Given:** The assistant coach received the WhatsApp session plan before training and stands on the pitch at 18:00 without the head coach present. Two players call in sick, reducing attendance from 14 to 12.
*   **When:** The assistant coach taps a `#/drills/<id>` link from WhatsApp on a portrait mobile screen.
*   **Then:** The app opens the Drill Library route directly without modifying player `seenTactics` storage. The scrollable card shows the header (title, theme, dimensions, player count), the metric SVG diagram, coaching key points and learning objective, drill flow, full setup details, and absence adjustments. A 1-phase static drill omits playback controls; a multi-phase passing circuit displays `CalloutBand` and `PlaybackControls` directly beneath the diagram to step through or animate phases without 15–20 overlapping static arrows. Tapping Back navigates to `#/drills` rather than redirecting to `#/`.

### CUJ 3: Coach authors a curated drill with AI assistance and publishes it (Track 1 + Track 2)

*   **Given:** During session planning, the coach identifies a drill gap not covered by existing canonical drills in the catalog.
*   **When:** The coach describes the drill (setup dimensions, cones/zones/mini-goals, players/jokers, flow, coaching cues, absence adaptations, and optional multi-phase sequence) to the `create-drill` skill.
*   **Then:** The skill inspects the drill catalog first to verify whether the request belongs as a variation inside an existing canonical drill. If a new drill is warranted, it writes a typed drill module conforming to `DrillSchema` using canonical terms from `football-dictionary`, regenerates `catalog.json`, validates coordinates, `viewBox` bounds, token-label allowlist, catalog parity, and leak checks via `npm run typecheck && npm test`, and confirms via `npm run build` that the player entry bundle (`#/`) gains `0 KB` of drill code and zero `zod` imports.

### CUJ 4: Coach opens an archived or mistyped drill link from an older WhatsApp chat (Track 2)

*   **Given:** A coach scrolls back to an earlier WhatsApp session plan and taps `#/drills/<id>` for a drill later marked `archived`, or opens a mistyped/undeployed URL.
*   **When:** The browser opens that hash URL on GitHub Pages.
*   **Then:** An `archived` drill still renders in full with an `"Arkistoitu"` status banner so historical links remain usable as long as the ID stays in the deployed bundle. An unrecognized drill ID renders an inline not-found state showing the requested ID and a button to open `#/drills` (never silently redirecting to `#/`).

## Technical Plan (Architecture)

### Existing System Baseline

Pelikirja is a static Vite + SolidJS + TypeScript SPA deployed to GitHub Pages at `/pelikirja/` using hash routing (`#/`, `#/theme/<id>`, `#/tactic/<id>`). Key existing contracts extended by this design (see [playbook.md](./playbook.md) for full details):

*   **Coordinate system:** Metric `68 m × 105 m` pitch with origin `(0, 0)` at top-left, `x` left-to-right, `y` top-to-bottom, and the home team always attacking upward toward `y = 0`. Bearing `0°` points upward (`-y`), `90°` right (`+x`), `180°` down (`+y`), and `270°` left (`-x`).
*   **Camera modes & `BLEED`:** `getPitchViewBox(pitchMode, halfSide?, cameraBox?)` crops the metric pitch into `"full"`, `"half"` (`halfSide: "attack" | "defend"`), or `"plain"` (blank green turf using `cameraBox`). `PitchCanvas.tsx` adds a `BLEED` margin (`2 m`) around `viewBox` so tokens near touchlines do not clip.
*   **Player tokens, annotations & `DevCoordGrid`:** `homeRole: "attack" | "defend"` determines whether home/away tokens render as circles (attacking) or triangles (defending). Players with `focus: true` render at full opacity (`1.0`), while non-focus players dim to `0.45`. Existing phase annotations are `marking` (dashed player-to-player line), `gap` (highlighted spacing line with label), and `runArrow` (dashed path). `DevCoordGrid` is a dev-only interactive metric grid overlay (`import.meta.env.DEV`).
*   **Player chrome, `seenTactics` & minor privacy:** `TacticPlayerView.tsx` locks to `100dvh` with a fixed-height `CalloutBand` (phase title ≤ `50` chars, instruction ≤ `160` chars) and 2-button `PlaybackControls`. `seenTactics` (`localStorage` key `pelikirja:seen-tactics:v1`, updated via `seenStore.markSeen`) tracks which match tactics a player has opened to show unread counts on `ThemeListView`; drill routes must never write to it. `TacticSchema` restricts `PlayerEntity.label` to traditional position numbers (`"1"`–`"11"`) so real player names or personally identifiable squad jersey numbers never enter the public repository.
*   **Skills & local `.gitignore`:** `.agents/skills/*/SKILL.md` skills are Markdown workflows executed locally by an AI coding CLI (such as Antigravity or Claude Code). The `context` directory is already listed in `.gitignore`.

### High-Level Architecture

Track 1 (local, club-agnostic AI coaching skills) and Track 2 (a route-isolated, lazy-loaded Drill Library in the static Pelikirja SPA) connect through one generated read-only contract: `src/data/drills/catalog.json`. Route-level `lazy()` loading in `src/App.tsx` keeps `#/` at `0 KB` of drill code while allowing synchronous drill switching once `#/drills` loads.

```text
  TRACK 1: LOCAL PRIVATE COACHING WORKFLOW (OUTSIDE GIT)
  +---------------------------------------------------------------+
  | Local Season / Period Drafts (gitignored context/ or external)|
  +-------------------------------+-------------------------------+
                                  |
                                  v
  +---------------------------------------------------------------+
  | .agents/skills/ (run locally via AI coding CLI)               |
  | - game-principles (shared)     - football-dictionary (shared) |
  | - plan-training (read-only)    - create-drill (repo writer)   |
  | - create-tactic (tactics only)                                |
  +---------------+-------------------------------+---------------+
                  | reads generated catalog.json  | authors drills +
                  | + package.json homepage       | runs sync:drills
                  v                               v
  =================================================================
  TRACK 2: PUBLIC STATIC APP (GITHUB PAGES /pelikirja/)
  +---------------------------------------------------------------+
  | Generated Drill Catalog (src/data/drills/catalog.json)        |
  | Route-Lazy Drill Registry (src/data/drills/index.ts)          |
  +---------------+-------------------------------+---------------+
                  |                               |
                  | lazy() coach route chunk      | eager player routes
                  v                               v
  +-------------------------------+   +---------------------------+
  | Coach Routes (isolated)       |   | Player Routes (unchanged) |
  | #/drills & #/drills/<id>      |   | #/, #/theme/:id,          |
  | - DrillLibraryView (filter)   |   | #/tactic/:id              |
  | - DrillDetailView (card +     |   | (0 KB of drill code)      |
  |   inline not-found state)     |   |                           |
  +---------------+---------------+   +-------------+-------------+
                  |                                 |
                  +----------------+----------------+
                                   v
  +---------------------------------------------------------------+
  | Shared Metric Diagram Core (68 m x 105 m, zero DOM deps)      |
  | - geometry.ts (isBoxInBox, miniGoalCorners, scale, wavyPath)  |
  | - stateAt.ts  (stateAt -> diagramStateAt, 0..N balls)         |
  | - playback.ts (reused directly when phases.length > 1)        |
  | - PitchCanvas.tsx (SVG layers + static equipment)             |
  +---------------------------------------------------------------+
```

### 1. Track 1 — Local AI Coaching Skills Architecture

Skills are split by single responsibility to prevent trigger collisions and maintain a procedural boundary between private local plans and tracked git files:

*   **Shared Canonical Knowledge (existing, expanded):**
    *   `.agents/skills/game-principles/SKILL.md` remains the authoritative reference for tactical principles.
    *   `.agents/skills/football-dictionary/references/glossary.md` gains a **Training & Drill Terms** section defining canonical Finnish and English drill and planning terms (including `drill-progression` distinct from the existing `progression` key).
*   **Narrowing Existing `create-tactic`:**
    *   `.agents/skills/create-tactic/SKILL.md` narrows its frontmatter and scope to player-facing match tactics (`src/data/tactics/`), removing *"drill"* from its trigger description.
*   **Local Planning Skill (`.agents/skills/plan-training/SKILL.md`):**
    *   **Read-only on tracked repo files:** Reads private local season and period drafts only from outside tracked paths (gitignored `context/` or an external local folder). Forbids writing or staging private plans, club names, dates, or player names inside tracked repo paths.
    *   **Period audit & weekly progression:** Audits a local season or period plan against `game-principles`, flags gaps or conflicts, and structures an 8–15 week period into progressive weekly steps with observable on-pitch cues (binary/visual behaviors rather than metrics that require video tracking or post-match statistical analysis).
    *   **Session assembly & WhatsApp output:** During Phase 1 (before `catalog.json` exists), emits plain-text Finnish session plans. Once Phase 2B lands, reads only `src/data/drills/catalog.json` to match active drills by primary/secondary theme, category, and session headcount without scanning full drill modules. Verifies every emitted drill ID exists in the catalog, warns if a linked drill has uncommitted or unpushed local changes (noting GitHub Pages' ~10-minute HTTP cache), builds `#/drills/<id>` links from `package.json`'s `"homepage"` field, and outputs a Finnish WhatsApp message placing each drill's title, duration, dimensions, player split, and 1–2 cues directly above its URL.
*   **Repo Authoring Skill (`.agents/skills/create-drill/SKILL.md`):**
    *   Mirrors `create-tactic`'s guided workflow, beginning with a mandatory **catalog deduplication check**: inspects `src/data/drills/catalog.json` (matching primary and secondary themes) and proposes extending an existing canonical drill with a variation or progression before creating a new entry.
    *   Writes a typed `Drill` module under `src/data/drills/<theme>/<id>.ts`, registers it in `src/data/drills/index.ts`, runs `npm run sync:drills` to regenerate `catalog.json`, checks for club/schedule/player leaks, and validates via `npm run typecheck && npm test`.

### 2. Track 2 — Domain Separation & Schema Architecture (`z.infer` + `import type`)

Following `AGENTS.md` Rule #4, Zod schemas stay strictly in `devDependencies` under `src/schema/`, while browser code imports TypeScript types solely via `import type` (`z.infer`). A Rollup `generateBundle` plugin in `vite.config.ts` enforces zero `zod` imports anywhere in `dist/` and zero Drill Library modules reachable statically from the main player entry chunk.

*   **Shared Diagram Schema (`src/schema/diagram.ts` — dev/test only):**
    *   Extracts shared diagram Zod primitives, `z.infer` scene/sequence types, and a shared `validateDiagramBoundsAndRefs()` validator reused by both `src/schema/tactic.ts` and `src/schema/drill.ts`.
    *   `TacticSchema` (`src/schema/tactic.ts`) preserves its existing strict invariants (`"home" | "away"`, `"1"`–`"11"` labels, single required `ball`, `CalloutBand` text caps) and re-exports existing base types. Existing player tactics remain valid against `TacticSchema` without modification.
*   **Drill Schema (`src/schema/drill.ts` — dev/test only, pure and Node-free):**
    *   Imports canonical theme and category ID lists from `src/data/drills/labels.ts` so runtime UI maps and validation enums share one source of truth without bundling `zod`.
    *   Decouples drill taxonomy from `src/data/themes.ts` (never storing `drillIds[]` in `themes.ts`). Each drill declares one primary `themeId` and up to two distinct `secondaryThemes` so multi-principle drills stay discoverable.
    *   Models structured pitch-side coaching fields (`objective`, `coachingPoints`, `flow`, `setup` with numeric `min`/`ideal`/`max` player counts, `absenceVariations` required on all categories except `"warmup"`, and `progressions`) plus a `DrillDiagram` supporting a third `joker` team, a closed non-identifying token-label allowlist (blank, `1`–`11`, stations `A`–`H`, `J`, `MV`/`GK`), root-level static equipment (cones, dimension-labeled rectangular zones, rotated mini-goals), `0..N` animated balls per phase, solid pass arrows, dashed run arrows, and curved wavy dribble arrows.
    *   Enforces per-drill entity caps, multi-phase `CalloutBand` character limits, full-drill player and equipment `viewBox` containment, universal privacy leak-pattern checks (dates, 24-hour clock times, emails, Finnish phone numbers), and exact catalog parity inside Vitest.

### 3. Shared Pure Diagram Engine & SVG Renderer Extensions

All pure math remains DOM-free and covered at `≥ 85%` branch coverage in `vitest.config.ts`:

*   **`src/engine/geometry.ts`:** Adds zone containment (`isBoxInBox`), rotated mini-goal corner computation (`miniGoalCorners`), proportional visual scaling (`computeVisualScale`, returning `1.0` for full/half tactics and scaling linearly down for smaller drill grids), and deterministic wavy-arrow SVG path generation (`wavyArrowPath`, supporting both straight segments and off-curve quadratic Bézier control points with degenerate-input guards).
*   **`src/engine/stateAt.ts`:** Introduces generalized `diagramStateAt()` supporting `0..N` balls, `joker` fallback facing, safe `0`-ball facing fallback, default `focus: true` for drills, and pass/dribble arrow endpoint resolution. Existing `stateAt(tactic, ...)` delegates directly to `diagramStateAt(..., defaultFocus = false)` and attaches singular `ball`, preserving strict TypeScript compatibility for all tactic callers without duplicating interpolation logic. Static `equipment` is not processed by `stateAt.ts`.
*   **`src/engine/playback.ts`:** Narrows its input contract to `{ phases: readonly { durationMs?: number }[] }` so multi-phase drills reuse `createPlaybackController` directly.
*   **`src/components/PitchCanvas.tsx`:** Accepts a generalized `DiagramScene` plus optional `ariaLabel` and `DiagramFrameState`. Scales tokens, balls, cones, strokes, arrowheads, and bleed margin via `computeVisualScale`, reads player opacity from resolved frame `focus`, renders static `equipment` beneath annotations and players, shortens player-targeted pass/dribble arrowheads so they remain visible outside player tokens, distinguishes `joker` tokens visually from home/away and `gap` lines, and renders `0..N` balls via `<For>`.

### 4. Route Isolation, Route-Lazy Loading & Mobile Drill Card UI

*   **Hash Routing (`src/router.ts`):** Adds `#/drills` (with optional trailing slash) and `#/drills/<slug>` routes using a shared `try/catch` URI decoder so malformed links never throw `URIError`. Player routes remain unchanged and `ThemeListView.tsx` contains zero drill links.
*   **Route-Level Code Splitting & Generated Catalog (`src/App.tsx`, `src/data/drills/`):**
    *   `src/App.tsx` lazy-loads `DrillLibraryView` and `DrillDetailView` inside `<Suspense>` (reusing the existing root `<ErrorBoundary>` full-reload UI) with keyed drill matching so switching between drills resets playback state. Players visiting `#/` download `0 KB` of Drill Library code or data, and `seenStore.markSeen` never runs on drill routes.
    *   A single route-lazy registry (`src/data/drills/index.ts`) backs both coach views so switching drills after initial load is synchronous with zero extra network requests.
    *   `scripts/sync-drill-catalog.mjs` (running natively on Node 20 via Vite's SSR loader with zero extra dependencies) projects `src/data/drills/catalog.json` sorted by `id` for Track 1 AI skills; `tests/unit/drills.validation.test.ts` asserts exact parity on every `npm test`.
    *   `src/main.tsx` registers a `sessionStorage`-guarded `vite:preloadError` listener to recover once from stale hashed chunk filenames after a GitHub Pages deployment.
*   **Drill Library View (`src/components/DrillLibraryView.tsx`):** Uses `src/data/drills/filter.ts` to filter active drills by theme (primary or secondary), category, numeric headcount, and Finnish keyword search, displaying text-only list rows (no inline SVG thumbnails) while keeping archived drills out of default browse.
*   **Pitch-Side Drill Card (`src/components/DrillDetailView.tsx`):** Resolves `DRILLS_BY_ID[props.drillId]` synchronously, rendering an inline Finnish not-found state (linking to `#/drills`) for unknown IDs. Valid drills render in a vertically scrollable portrait layout (with scoped SVG height rules in `src/styles/app.css` so inline SVG does not collapse outside `.player-shell`) with Back always routing to `#/drills`:
    1.  **Header:** Back button (`Harjoitteet`), Title, Theme + Category badges, dimension and player-count metadata chips, `"Arkistoitu"` banner if `status === "archived"`, and a `?` header button toggling a collapsible symbol legend.
    2.  **Metric SVG Diagram:** Renders `PitchCanvas` (with dev-only `DevCoordGrid` toggle). Omits `CalloutBand` and `PlaybackControls` on 1-phase static drills; mounts existing `CalloutBand` and `PlaybackControls` directly beneath `PitchCanvas` on multi-phase drills.
    3.  **Opetettavat avainasiat & oppimistavoite:** Learning objective and coaching key points.
    4.  **Harjoitteen kulku:** Numbered execution steps.
    5.  **Järjestelyt ja välineet:** Pitch dimensions, player range (`min / ihanne / max`), optional duration, and equipment list.
    6.  **Poissaolot, pelaajamäärävariaatiot ja progressiot:** Absence adaptation cards and progressions list.

### 5. Phased Rollout Strategy

To follow `AGENTS.md` Rule #1 (small, logical commits) and validate Track 1 before Track 2:

1.  **Phase 1 (Track 1 Foundation — zero app code):** Expand `football-dictionary/references/glossary.md`, narrow `create-tactic/SKILL.md`, add `"homepage"` to `package.json`, and ship `plan-training/SKILL.md` (operating in plain-text mode until `catalog.json` lands in Phase 2B).
2.  **Phase 2A (Shared Diagram Core):** Extract `src/schema/diagram.ts`, extend `geometry.ts`, `stateAt.ts`, `playback.ts`, `PitchCanvas.tsx`, and `TacticPlayerView.tsx`, verifying existing tactic unit and Playwright E2E tests plus `≥ 85%` pure-engine branch coverage.
3.  **Phase 2B (Drill Library, Pilot Batch & Guards):** Add `src/schema/drill.ts`, `src/data/drills/` (labels, filter, 4 real active pilot drills, route-lazy `index.ts`, generated `catalog.json`), `scripts/sync-drill-catalog.mjs`, `"sync:drills"` in `package.json`, `#/drills` routes and views, `create-drill/SKILL.md`, `vite.config.ts` Rollup bundle guard, `vite:preloadError` recovery, and mobile Playwright E2E tests.

## Alternatives Considered

### Alternative A: Web UI for Season and Period Plans (Unauthenticated Coach Subpage)

*   **Pros:** Gives coaches a single web location to browse season blocks alongside drills without opening Excel.
*   **Cons:** Pelikirja is a public GitHub repository and unauthenticated GitHub Pages site; publishing season or period plans exposes team schedules, period timing, and coaching focus areas publicly, while adding another schema and UI to maintain.
*   **Reason for Rejection:** Rejected on privacy and scope grounds: season and period plans must stay private outside the public repository and website, and local AI coaching skills handle plan auditing and weekly progression without publishing private plans.

### Alternative B: Web UI for Reusable Training Session Templates (`harjoituspohjat`) in v1

*   **Pros:** Lets coaches share a single session URL bundling 3–4 drills with total duration and timing breakdowns.
*   **Cons:** Introduces a second new web data model, route tree, and maintenance burden before validating that drill cards and AI planning skills solve the weekly workflow.
*   **Reason for Rejection:** Rejected on workflow-fit grounds: coaches already distribute weekly training plans in WhatsApp, so a WhatsApp message generated by `plan-training` with direct `#/drills/<id>` links fits existing habits without adding a second web UI in v1.

### Alternative C: Extending `TacticSchema` Directly with Optional Drill Fields

*   **Pros:** Avoids adding a second top-level schema file (`src/schema/drill.ts`) and keeps one registry.
*   **Cons:** Weakens the strict `/^(?:[1-9]|1[01])$/` minor-privacy regex in `src/schema/tactic.ts`, mixes 11v11 match assumptions (`home`/`away`, single required `ball`, fixed `160`-char `CalloutBand`) with scrollable drill cards, and increases regression risk for existing player tactics.
*   **Reason for Rejection:** Rejected on technical grounds: composing a separate `DrillSchema` over a shared `src/schema/diagram.ts` core keeps `TacticSchema` untouched and enforces separate validation boundaries for both domains.

### Alternative D: Eager Single-Bundle Drill Registry or Two-Tier Theme Chunking (`loadDrill.ts`)

*   **Pros:** Eager registration in `src/router.ts` is simplest; two-tier per-theme dynamic `import()` shrinks the drill chunk slightly when a library exceeds 100+ drills.
*   **Cons:** Eager loading forces 15-year-old players visiting `#/` to download coach drill modules; conversely, two-tier theme chunking adds up to 10 theme barrels, async `createResource` loading waterfalls on weak pitch-side reception, and extra failure states for a curated 30–100 drill library (`~20–60 KB` gzipped total).
*   **Reason for Rejection:** Rejected on performance and simplicity grounds: route-level `lazy()` loading around one `src/data/drills/index.ts` keeps `#/` at `0 KB` drill overhead while making drill switching synchronous, paired with a generated `catalog.json` for low-token AI skill lookups.

### Alternative E: One Monolithic AI Coaching Skill

*   **Pros:** Single skill file to maintain under `.agents/skills/`.
*   **Cons:** Combines private local season-plan auditing with public repository drill authoring in one instruction set, increasing context size, trigger ambiguity, and the risk of private club or schedule details leaking into committed repo files.
*   **Reason for Rejection:** Rejected on privacy and maintainability grounds: separating read-only local planning (`plan-training`) from public repo authoring (`create-drill`, `create-tactic`) enforces a procedural boundary between private files and git commits.

### Alternative F: Restricted V1 Primitives (0–1 Animated Ball / Straight-Only Wavy Dribble Arrows) or Mandatory Animation

*   **Pros:** Keeping `stateAt.ts` single-ball and limiting wavy dribble arrows to straight segments reduces pure-engine geometry code and branch-coverage test surface; forcing animation on every drill would standardize playback controls.
*   **Cons:** Restricting v1 to `0–1` animated ball prevents animating mirrored two-ball passing circuits, straight-only dribble arrows cannot depict curved cone-slalom carries in static setups, and mandatory animation adds authoring overhead to warmups, rondos, and SSGs that read faster as 1-phase static diagrams.
*   **Reason for Rejection:** Rejected on diagram-expressiveness and authoring-cost grounds: supporting both 1-phase static setups (without playback controls) and optional multi-phase circuits with `0..N` animated balls and curved Bézier wavy dribble arrows covers recurring drill patterns without penalizing simple setups.

### Alternative G: Muted Footer Link on `ThemeListView` or Dedicated `drills.html` Entrypoint

*   **Pros:** A muted footer link makes `#/drills` reachable from the existing iOS Home Screen app in one tap; a separate `drills.html` + `drills.webmanifest` gives coaches a dedicated home-screen shortcut while keeping `#/` free of drill links.
*   **Cons:** A footer link adds a coach-only element to the player home view; a separate `drills.html` adds a second Vite HTML entry, a second web manifest, and dual-entry URL handling in routing and E2E tests.
*   **Reason for Rejection:** Rejected on route-isolation and maintenance grounds: direct URLs (`#/drills`, `#/drills/<id>`), browser bookmarks, and WhatsApp links provide coach access while keeping `ThemeListView.tsx`, `manifest.webmanifest`, and Vite entrypoints single-page and player-focused.

### Alternative H: Key Coaching Points Above the Diagram or Mandatory Absence Variations on Warmups

*   **Pros:** Placing coaching points above the diagram surfaces mid-drill teaching cues first; requiring `absenceVariations` on all drills uniformly simplifies schema validation.
*   **Cons:** Placing text above the diagram forces coaches setting up cones before training to scroll past paragraphs to see field shape and dimensions; mandating absence variations on queue warmups creates boilerplate.
*   **Reason for Rejection:** Rejected on pitch-side setup-speed and schema-ergonomics grounds: placing the metric SVG diagram directly under the header speeds up cone setup, and requiring `absenceVariations` on all categories except `"warmup"` enforces absence planning where player counts affect drill structure.

## Risks & Mitigations

*   **Stale Hashed Chunks After Deploy & Weak Pitch-Side Reception:** Because Pelikirja uses route-level `lazy()` chunks with no Service Worker, a coach holding an older `index.html` across a GitHub Pages deploy can hit a 404 on replaced chunk hashes, or a weak signal can fail the initial `#/drills` chunk load.
    *   *Mitigation:* Register a `sessionStorage`-guarded `vite:preloadError` reload handler in `src/main.tsx` to recover once from post-deploy chunk skew; rely on the existing root `<ErrorBoundary>` (`window.location.reload()`) if a second load fails; keep all drills in one route-lazy chunk so switching drills after load requires zero network requests; include brief drill summaries (title, duration, dimensions, player split, 1–2 cues) directly inside Track 1's WhatsApp session text.
*   **Free-Text Privacy Leaks Beyond Format Regexes:** Universal regexes in Vitest catch dates, 24-hour clock times, emails, and Finnish phone numbers, but cannot catch proper nouns (real player names, club names, or venue names) typed into free-text fields or commit messages; `git revert` does not scrub leaked data from public git history.
    *   *Mitigation:* Enforce human pre-commit review (`git diff` check per `AGENTS.md` Rule #3), keep private plans strictly in gitignored `context/` or outside the repo, and follow `AGENTS.md`'s `git filter-repo` history-rewrite incident protocol if private data ever enters public git history.
*   **Catalog vs. Drill-Module Drift:** Maintaining `src/data/drills/catalog.json` manually alongside full drill modules invites stale metadata or broken links.
    *   *Mitigation:* Generate `src/data/drills/catalog.json` deterministically from `src/data/drills/index.ts` via `npm run sync:drills` (`scripts/sync-drill-catalog.mjs`) and fail `npm test` whenever `catalog.json` diverges from `projectDrillCatalog(DRILLS)`.
*   **Mobile SVG Rendering & Bundle Size Ceilings:** Excess entities in a single drill could degrade portrait mobile rendering, and unchecked library growth could approach the `< 2 MB` `dist/` cap.
    *   *Mitigation:* Enforce per-drill entity upper bounds in `DrillSchema`, enforce catalog deduplication in `create-drill`, and monitor total uncompressed `dist/` against the existing `< 2 MB` CI gate.

## Non-Functional Requirements

*   **Security & Minor Privacy:**
    *   Season plans, period plans, club names, venues, calendar dates/schedules, and real player names must never be committed to tracked files or published in `dist/`.
    *   `TacticSchema` retains `"1"`–`"11"` validation unchanged. `DrillSchema` enforces a closed token-label allowlist plus Vitest leak-pattern checks while staying pure and Node-free.
    *   `zod` stays strictly in `devDependencies` (`AGENTS.md` Rule #4), enforced on every `npm run build` via a Rollup `generateBundle` plugin in `vite.config.ts`.
*   **Performance, Bundle Size & AI Token Economics:**
    *   Players loading `#/`, `#/theme/:id`, or `#/tactic/:id` download `0 KB` of Drill Library UI or data (enforced by the Rollup `generateBundle` plugin traversing static `chunk.imports`).
    *   Total uncompressed `dist/` stays below the existing `2 MB` (`2,097,152` bytes) CI limit in `.github/workflows/deploy.yml`. At the curated target of `30–100` drills (`~3–5 KB` uncompressed each = `~90–500 KB` uncompressed, `~20–60 KB` gzipped), drill data leaves over `1.3 MB` of uncompressed headroom under the `2 MB` cap.
    *   Generated `src/data/drills/catalog.json` stays compact (`~200–300 B`/drill = `~6–30 KB` for `30–100` drills, roughly `~1.5–7.5k` input tokens) so Track 1 AI skills query all drills in one read.
*   **Test Coverage & Static Verification:**
    *   Pure engine modules (`src/engine/geometry.ts`, `src/engine/stateAt.ts`) stay DOM-free and covered at `≥ 85%` branch coverage in `vitest.config.ts`. `src/data/drills/filter.ts` is unit-tested across all filter branches in `tests/unit/drills.validation.test.ts`.
    *   Playwright mobile E2E tests (both `mobile-standard` `390×844` and `mobile-compact` `375×667` per `playwright.config.ts`) stay scoped to fixed representative drill fixtures so CI runtime stays constant as the library grows.
*   **Rollout & Rollback:**
    *   Implemented in three sequential phases (`Phase 1` → `Phase 2A` → `Phase 2B`) with small commits (`AGENTS.md` Rule #1).
    *   Each phase can be reverted in reverse deployment order (`Phase 2B` before `Phase 2A`) with `git revert <commit>` and a push to `main` (GitHub Pages HTTP cache refreshes in ~10 minutes).
    *   Published drill IDs (`/^[a-z0-9-]+$/`) are immutable external URL contracts; retiring a drill switches `status` to `"archived"` rather than deleting the ID.

## Additional Resources

*   Existing architecture and contracts: [playbook.md](./playbook.md)
*   Repository rules and privacy constraints: [AGENTS.md](../../AGENTS.md)
*   Team tactical principles: [game-principles/SKILL.md](../../.agents/skills/game-principles/SKILL.md)
*   Multilingual coaching glossary: [football-dictionary/SKILL.md](../../.agents/skills/football-dictionary/SKILL.md) and [glossary.md](../../.agents/skills/football-dictionary/references/glossary.md)

## Future Improvements

*   **Lightweight offline caching (`vite-plugin-pwa`, network-first):** Add only if coaches experience pitch-side connectivity failures despite WhatsApp summaries and single-chunk drill loading.
*   **Full-screen diagram expansion toggle:** Revisit if pitch-side testing shows coaches want a dedicated full-screen view for multi-phase passing circuits beyond the inline `PitchCanvas` + `CalloutBand` + `PlaybackControls` card layout.
*   **Optional grid-local drill geometry helpers (`src/data/drillBuilders.ts`):** Pure helpers analogous to `createFormation` (mapping `0..width, 0..height` grid-local coordinates into `68×105 m` pitch coordinates) if authoring dozens of small-area drills reveals repetitive coordinate math.
*   **Dedicated coach home-screen entrypoint (`drills.html` + `drills.webmanifest`):** Revisit if browser bookmarks and WhatsApp links prove too slow during pitch-side transitions.

--------------------------------------------------------------------------------

## Detailed Implementation Plan

All changes execute in three sequential phases (`Phase 1` → `Phase 2A` → `Phase 2B`) with small commits per `AGENTS.md` Rule #1.

### Target Files to Create/Modify

#### Phase 1 — Track 1 Local Coaching Skills & Drill Vocabulary (Zero App Code)

##### 1. `.agents/skills/football-dictionary/references/glossary.md` (Modify)

*   **Type / Scope:** Coaching terminology reference (Markdown)
*   **Proposed Changes:** Append a 4-column `## 9. Training & Drill Terms` table (`| Key | en | fi | Context |`) defining canonical Finnish (`fi`) and English (`en`) terms with unique `kebab-case` keys:
    *   `warmup` (*alkulämmittely*), `passing` (*syöttäminen*), `cone` (*tötsä*), `joker` (*jokeri, neutraali pelaaja*), `mini-goal` (*pienmaali*), `passing-circuit` (*syöttökierto*), `rondo` (*rondo, pallonhallintaneliö*), `small-sided-game` (*pienpeli*), `positional-game` (*pelipaikkakohtainen hallintapeli*), `learning-objective` (*oppimistavoite*), `coaching-key-points` (*valmentajan avainasiat*), `drill-flow` (*harjoitteen kulku*), `variation` (*variaatio*), `drill-progression` (*progressio* — distinct from existing Section 5 key `progression` = *eteneminen*), `absence-adaptation` (*poissaolosovitus*), `period-plan` (*jaksosuunnitelma*), and `session-plan` (*harjoitussuunnitelma*).

##### 2. `.agents/skills/create-tactic/SKILL.md` (Modify)

*   **Type / Scope:** AI authoring skill (Markdown)
*   **Proposed Changes:** Narrow frontmatter `description` and body scope to player-facing match tactics under `src/data/tactics/`, removing the word *"drill"* so drill requests route to `create-drill` instead of `create-tactic`.

##### 3. `package.json` (Modify — Phase 1)

*   **Type / Scope:** Package metadata (JSON)
*   **Proposed Changes:** Add `"homepage": "https://koskeans.github.io/pelikirja/"` as the single public base URL read by `plan-training` when formatting WhatsApp `#/drills/<id>` links. (Do not add `"sync:drills"` until Phase 2B.)

##### 4. `.agents/skills/plan-training/SKILL.md` (Create)

*   **Type / Scope:** Local AI coaching skill (Markdown, read-only on repo)
*   **Proposed Changes:** Create a club-agnostic skill referencing `../game-principles/SKILL.md` and `../football-dictionary/SKILL.md` covering three local workflows:
    *   **Period & season plan audit:** Read local drafts only from outside tracked git paths (gitignored `context/` or an external folder path). Check coverage and conflicts against `game-principles`, and propose progressive weekly steps with observable on-pitch cues (binary/visual behaviors verifying learning before switching periods).
    *   **Session assembly & WhatsApp output:** When `src/data/drills/catalog.json` does not yet exist (Phase 1), emit plain-text Finnish session plans. Once `catalog.json` exists (Phase 2B), read only `catalog.json` to match active drills by primary/secondary theme, category, and session headcount.
    *   **Link verification & privacy firewall:** Confirm every emitted drill ID exists in `catalog.json`, inspect `git status` / `git log` to warn if any linked drill is uncommitted or unpushed (noting GitHub Pages' ~10-minute cache), build `#/drills/<id>` URLs from `package.json`'s `"homepage"`, and format the Finnish WhatsApp message with each drill's title, duration, dimensions, player split, and 1–2 cues directly above its URL. Forbid writing or staging private plans, club names, dates, venues, or player names inside tracked repository paths.

#### Phase 2A — Shared Diagram Core & Pure Engine Extensions

##### 5. `src/schema/diagram.ts` (Create)

*   **Type / Scope:** Dev-only shared Zod diagram schemas & `z.infer` types
*   **Proposed Changes:**
    *   Extract shared Zod primitives and types: `PointSchema`, `CameraBoxSchema`, `PitchModeSchema`, `HalfSideSchema`, `TeamRoleSchema`, `DiagramTeamSchema` (`"home" | "away" | "joker"`), `ConeColorSchema` (`"red" | "yellow" | "blue" | "white" | "orange"`), `ConeSchema`, `ZoneSchema` (`label` max `40` chars, optional `showDimensions`, optional `cornerCones`), `MiniGoalSchema` (`width` `1..8`, `rotation` `-360..360`), `DiagramEquipmentSchema`, `FacingSpecSchema`, `MoveSpecSchema`, `BallSpecSchema`, and `DiagramAnnotationSpecSchema` (adding `passArrow` and `dribbleArrow` with optional off-curve Bézier `via` and `Point | { playerId }` endpoints for `from` and `to`).
    *   Define explicit TypeScript contracts:
        *   `DiagramScene`: `{ title?: string; pitchMode: PitchMode; halfSide?: HalfSide; homeRole?: TeamRole; cameraBox?: CameraBox; players: readonly DiagramPlayerEntity[]; equipment?: DiagramEquipment }`.
        *   `DiagramSequence`: `{ players: readonly DiagramPlayerEntity[]; phases: readonly DiagramPhase[] }` where `DiagramPhase` accepts `balls?: readonly BallSpec[]`, optional `durationMs?: number`, `moves`, optional `facings`, and optional `annotations`.
    *   Export `validateDiagramBoundsAndRefs(scene, phases, ctx, { checkAllPlayers: boolean })` enforcing `viewBox` containment (using `isPointInBox`, `isBoxInBox`, and `miniGoalCorners`) and valid player references, preserving the exact error substrings `'Unknown playerId "..."'` and `"outside active viewBox"` asserted by existing tests.

##### 6. `src/schema/tactic.ts` (Modify)

*   **Type / Scope:** Dev-only Zod schema (TypeScript)
*   **Proposed Changes:** Import shared schemas and `validateDiagramBoundsAndRefs(..., { checkAllPlayers: false })` from `src/schema/diagram.ts`. Delete unused constants (`DEFAULT_DURATION_MS`, `DEFAULT_AUTO_ADVANCE_DELAY_MS`, `DEFAULT_BALL_OFFSET`) while re-exporting all existing types (`PitchMode`, `HalfSide`, `CameraBox`, `Point`, `TeamRole`, `FacingSpec`, `MoveSpec`, `BallSpec`) for backward compatibility with `ThemeListView.tsx` and `PitchModeGlyph.tsx`. Keep `TacticSchema` (`"home" | "away"`, `/^(?:[1-9]|1[01])$/`, single required `ball`, `title <= 50`, `instruction <= 160`), `ThemePlaylistSchema`, and `validatePlaybook()` behavior unchanged.

##### 7. `src/engine/geometry.ts` (Modify)

*   **Type / Scope:** Pure geometry engine (zero DOM dependencies, `≥ 85%` branch coverage)
*   **Proposed Changes:** Add four pure exported helpers:
    *   `isBoxInBox(inner: CameraBox, outer: CameraBox): boolean`: checks all four corners of `inner` lie inside `outer`.
    *   `miniGoalCorners(goal: { x: number; y: number; rotation: number; width?: number }): [Point, Point, Point, Point]`: computes the 4 metric corners in order `[frontLeft, frontRight, backRight, backLeft]` from goal-mouth midpoint `(x, y)`, default `width = 2.5 m`, fixed net depth `1.0 m`, and clockwise `rotation` (`0°` faces `-y`, net extends toward `+y`).
    *   `computeVisualScale(viewBox: CameraBox): number`: returns `1.0` when `Math.min(viewBox.width, viewBox.height) >= 36` and scales linearly down to `0.55` at `10 m` (`clamp(0.55 + ((minDim - 10) / 26) * 0.45, 0.55, 1.0)`).
    *   `wavyArrowPath(from: Point, to: Point, via?: Point, amplitude?: number, wavelength?: number, tailLength?: number): string`: generates a deterministic SVG wavy path along a straight segment or quadratic Bézier curve (off-curve control point `via`) with a straight terminal tail (`default tailLength = 1.0`, `amplitude = 0.45`, `wavelength = 2.0`). Returns `""` when `from === to`, falls back to a straight segment when `via === from` or `via === to`, and falls back to a straight line when total path length `< 2.5 * (wavelength / 2)`.

##### 8. `src/engine/stateAt.ts` (Modify)

*   **Type / Scope:** Pure animation engine (zero DOM dependencies, `≥ 85%` branch coverage)
*   **Proposed Changes:**
    *   Export `diagramStateAt(sequence: DiagramSequence, phaseIndex: number, progress: number, defaultFocus = true): DiagramFrameState` outputting `players: Record<string, DiagramResolvedPlayer>` (with `team: DiagramTeam` and `focus: player.focus ?? defaultFocus`), `balls: Point[]` (`0..N` balls), and `annotations: DiagramResolvedAnnotation[]`.
    *   Have existing `stateAt(tactic: Tactic, phaseIndex: number, progress: number): FrameState` delegate to `diagramStateAt` (normalizing `balls: [phase.ball]`, `defaultFocus = false`) and attach required `ball: frame.balls[0]` so existing tactic callers and tests keep strict TypeScript compatibility with zero duplicated interpolation logic.
    *   Team fallback angles: `home → 0°`, `away → 180°`, `joker → 90°`. On `0`-ball phases, both `spec === undefined` and `spec === "ball"` fall back without throwing (`startDeg` uses team fallback angle; `endDeg` uses movement heading if the player moved, else team fallback angle). When `balls.length >= 1`, default/`"ball"` facing targets `balls[0]`.
    *   Resolve `passArrow` and `dribbleArrow` `{ playerId }` endpoints from `startPositions` for `from` and `endPositions` for `to` (matching `ball.inFlight`), setting `toIsPlayer: true` whenever `to` is `{ playerId }`.

##### 9. `src/engine/playback.ts` (Modify)

*   **Type / Scope:** Reactive playback controller (SolidJS)
*   **Proposed Changes:** Narrow the input parameter type from `Tactic` to `{ phases: readonly { durationMs?: number }[] }` so both `TacticPlayerView` and multi-phase `DrillDetailView` reuse `createPlaybackController` directly.

##### 10. `src/components/PitchCanvas.tsx` (Modify)

*   **Type / Scope:** SolidJS inline SVG renderer
*   **Proposed Changes:**
    *   Standardize `PitchCanvasProps` to `{ scene: DiagramScene; ariaLabel?: string; frame: () => DiagramFrameState; showGrid?: () => boolean }` with `aria-label={props.ariaLabel ?? props.scene.title ?? ""}`.
    *   Compute `scale = computeVisualScale(baseBox())` and `bleed = Math.max(1.6, 2 * scale)`. Scale player tokens (`scale(0.7 * scale)`), ball radius (`0.85 * scale`), cones (`r = 0.55 * scale`), arrow strokes (`0.26 * scale` for `passArrow`/`dribbleArrow`, `0.22 * scale` for `runArrow`), and `<marker>` dimensions (`markerUnits="userSpaceOnUse"`, `markerWidth = 1.5 * scale`, `markerHeight = 1.5 * scale`).
    *   Read player opacity from `pos().focus ? 1 : 0.45` (instead of raw `Boolean(player.focus)`). Render `joker` tokens as amber `#f59e0b` circles with curved arms and dark `#0a0b0d` outline/text (independent of `homeRole`).
    *   Add static `equipment` layer below annotations: marked rectangular zones (zone `label` centered inside top edge; `showDimensions` pill `"<w> × <h> m"` centered on bottom edge; optional corner cones), standalone cones (`red: #ef4444`, `yellow: #facc15`, `blue: #3b82f6`, `white: #f8fafc`, `orange: #f97316`), and rotated mini-goals (3-sided net polygon via `miniGoalCorners()`).
    *   Render `passArrow` (solid `#0a0b0d`), `runArrow` (dashed `#0a0b0d`), and `dribbleArrow` (wavy `#0a0b0d` via `wavyArrowPath(..., 0.45 * scale, 2.0 * scale, 1.0 * scale)`). When `toIsPlayer` is true on `passArrow`/`dribbleArrow`, shorten the end along the final tangent (`via -> to` or `from -> to`) by `1.6 * scale` m (skip shortening if chord length `<= 2.2 * scale` m) so arrowheads stay visible outside player tokens.
    *   Render balls via `<For each={props.frame().balls}>` with `data-testid="ball"` on index `0` and `data-testid="ball-${i}"` for `i > 0`.

##### 11. `src/components/TacticPlayerView.tsx` (Modify)

*   **Type / Scope:** SolidJS component
*   **Proposed Changes:** Pass `scene={props.tactic}` to `PitchCanvas`, preserving existing player-facing tactic layout and behavior.

##### 12. `tests/unit/stateAt.test.ts` (Modify)

*   **Type / Scope:** Vitest unit tests
*   **Proposed Changes:** Add unit tests covering:
    *   `isBoxInBox`, `miniGoalCorners` (`0°`, `90°`, `180°`, `270°`), `computeVisualScale` (`68×105`, `68×56`, `20×15`, `10×10`), and `wavyArrowPath` (straight, curved `via`, zero-length, `via === from|to`, short-distance fallback).
    *   `diagramStateAt` with `0` balls (both omitted and explicit `facing: "ball"` on stationary and moving players), `2+` simultaneous balls, `joker` fallback angle, `defaultFocus = true` vs `focus: false`, `passArrow`/`dribbleArrow` snapshot resolution (`startPositions` → `endPositions`, `toIsPlayer`), and `stateAt` backward compatibility.
    *   Keep `geometry.ts` and `stateAt.ts` above `85%` branch coverage.

#### Phase 2B — Drill Schema, Route-Lazy Drill Library, Skills, Pilot Drills & Guards

##### 13. `src/schema/drill.ts` (Create)

*   **Type / Scope:** Dev-only pure Zod validation & privacy lint module (Node-free)
*   **Proposed Changes:** Import `DRILL_THEME_IDS` and `DRILL_CATEGORY_IDS` from `src/data/drills/labels.ts` (`z.enum(...)`) and define `DrillSchema`, `DrillPhaseSchema`, `z.infer` types, pure `projectDrillCatalog(drills)` (sorting by `a.id.localeCompare(b.id, "en")`), and `validateDrillLibrary(drills, catalogJson): string[]`. Enforce:
    *   URL-safe unique `id` (`/^[a-z0-9-]+$/`), `title` (`1..80` chars), `status` (`"active" | "archived"`), `secondaryThemes` (max `2` unique items distinct from `themeId`), and exact parity between `catalogJson` and `projectDrillCatalog(drills)`.
    *   Structured fields: `objective` (`1..220` chars), `coachingPoints` (`2..6` non-empty strings), `flow` (`min(1)`), `setup` (`dimensionsLabel` non-empty, `minPlayers <= idealPlayers <= maxPlayers` positive integers, optional positive `durationMin`, `equipmentSummary` `min(0)`), `absenceVariations` (`min(1)` for all categories except `"warmup"`), and `progressions` (`min(0)`).
    *   Closed token label allowlist `/^(?:|[1-9]|1[01]|[A-H]|J|MV|GK)$/` and `validateDiagramBoundsAndRefs(..., { checkAllPlayers: true })` (checking all drill players regardless of `focus`).
    *   Per-drill entity upper bounds: max `4` balls per phase, `30` total cones (counting `4` cones per zone with `cornerCones`), `8` zones, `12` mini-goals, `20` arrows per phase, and `1..10` phases. `DrillPhaseSchema` accepts optional positive integer `durationMs` and enforces `title` (`1..50` chars) and `instruction` (`1..160` chars) on every phase when `diagram.phases.length > 1`.
    *   Universal privacy leak scanner over `id`, `title`, `objective`, `coachingPoints`, `flow`, `setup.dimensionsLabel`, `setup.equipmentSummary`, `absenceVariations`, `progressions`, and phase `title`/`instruction`, rejecting: ISO date `/\b\d{4}-\d{2}-\d{2}\b/`, Finnish date `/\b\d{1,2}\.\d{1,2}\.\d{4}\b/`, 24-hour clock time `/\b(?:[01]\d|2[0-3]):[0-5]\d\b/` (does not match `"1:30"` ratios), email `/\b[^\s@]+@[^\s@]+\.[^\s@]+\b/`, and Finnish phone `/\b(?:\+358|0[45]\d)[\s-]?\d{3}[\s-]?\d{3,4}\b/` (does not match `"4-2-3-1"` formations).

##### 14. `src/data/drills/labels.ts` (Create)

*   **Type / Scope:** Runtime Finnish UI label maps (`zod`-free)
*   **Proposed Changes:** Export canonical ID tuples and Finnish UI maps:
    *   `DRILL_THEME_IDS` and `DRILL_THEME_LABELS_FI`: `high-press: "Korkea prässi"`, `build-up: "Pelin avaaminen"`, `pocket-play: "Taskupeli"`, `superiority-concepts: "Edun käsitteet"`, `progression: "Eteneminen"`, `finishing: "Maalinteko"`, `defending: "Puolustaminen"`, `transitions: "Tilanteenvaihdot"`, `passing: "Syöttäminen"`, `warmup: "Alkulämmittely"`.
    *   `DRILL_CATEGORY_IDS` and `DRILL_CATEGORY_LABELS_FI`: `warmup: "Alkulämmittely"`, `passing-circuit: "Syöttökierto"`, `rondo: "Rondo"`, `positional: "Hallintapeli"`, `ssg: "Pienpeli"`, `finishing: "Viimeistely"`.

##### 15. `src/data/drills/filter.ts` (Create)

*   **Type / Scope:** Pure UI catalog filter helper (`zod`-free)
*   **Proposed Changes:** Export `DrillFilterQuery` (`{ themeId?: DrillThemeId; category?: DrillCategoryId; playerCount?: number; searchText?: string; includeArchived?: boolean }`) and `filterDrillCatalog(drills: readonly Drill[], query: DrillFilterQuery): Drill[]`. Exclude `status === "archived"` unless `includeArchived === true`; match `themeId` against `drill.themeId` or `drill.secondaryThemes`; ignore `playerCount` if `undefined`, `NaN`, or `<= 0` (otherwise require `minPlayers <= playerCount <= maxPlayers`); trim `searchText` and match `title` and `objective` using `.toLocaleLowerCase("fi")`.

##### 16. `src/data/drills/<theme>/<id>.ts` (Create — 4 active pilot drills)

*   **Type / Scope:** Typed Drill data modules (`import type { Drill } from "../../../schema/drill"`)
*   **Proposed Changes:** Author 4 club-agnostic Finnish active pilot drills exercising all schema and rendering capabilities (no synthetic archived drill in production):
    *   `src/data/drills/warmup/cone-activation-pairs.ts`: 1-phase static `0`-ball warmup with colored cones and dimension labels (`absenceVariations` omitted to test the `"warmup"` exemption).
    *   `src/data/drills/pocket-play/rondo-4v4-plus-4.ts`: 1-phase static `4v4+4` rondo with marked zone (`showDimensions: true`, corner cones), amber `joker` team, `secondaryThemes: ["superiority-concepts", "transitions"]`, pass arrows, and required absence variations.
    *   `src/data/drills/transitions/ssg-5v3-plus-jokers.ts`: 2-phase transition small-sided game with central zone, rotated mini-goals, wide jokers, `secondaryThemes: ["superiority-concepts", "progression"]`, pass/run arrows, and required absence variations.
    *   `src/data/drills/passing/passing-circuit-diamond-double.ts`: multi-phase, `2`-ball simultaneous passing circuit with colored cones, station labels (`A`–`F`), solid pass arrows, dashed run arrows, curved Bézier wavy dribble arrow, and required absence variations.

##### 17. `src/data/drills/index.ts` (Create)

*   **Type / Scope:** Route-lazy Drill Registry (TypeScript)
*   **Proposed Changes:** Export `DRILLS: readonly Drill[]` and `DRILLS_BY_ID: Readonly<Record<string, Drill>>` imported only inside the lazy-loaded `DrillLibraryView` and `DrillDetailView` modules (never imported by `App.tsx`, `router.ts`, or player views).

##### 18. `scripts/sync-drill-catalog.mjs`, `src/data/drills/catalog.json` & `package.json` (Create / Modify — Phase 2B)

*   **Type / Scope:** Zero-dependency Node 20 catalog generator, generated JSON catalog & npm script
*   **Proposed Changes:**
    *   Create `scripts/sync-drill-catalog.mjs` using already-installed Vite (`createServer({ server: { middlewareMode: true }, appType: "custom" })` + `ssrLoadModule("/src/data/drills/index.ts")` and `/src/schema/drill.ts`'s `projectDrillCatalog`) to write pretty-printed, `id`-sorted JSON (`~200–300 B`/drill) to `src/data/drills/catalog.json` for Track 1 AI skills (zero new npm dependencies, runs natively on Node 20).
    *   Generate initial `src/data/drills/catalog.json` covering the 4 active pilot drills.
    *   Update `package.json` in Phase 2B to add `"sync:drills": "node scripts/sync-drill-catalog.mjs"`.

##### 19. `src/router.ts` (Modify)

*   **Type / Scope:** Hash router (SolidJS)
*   **Proposed Changes:** Extend `Route` union with `{ kind: "drills" }` (`/^\/drills\/?$/`) and `{ kind: "drill"; id: string }` (`/^\/drills\/([^/]+)$/`). Add `navigateToDrills()` and `navigateToDrill(id)`. Use a shared `safeDecode(segment)` helper wrapping `decodeURIComponent` in `try/catch` across `/theme/`, `/tactic/`, and `/drills/` branches (returning the raw undecoded slug for `#/drills/<bad>` so the inline not-found state renders it, and falling back to `{ kind: "home" }` on malformed `/theme/` or `/tactic/`). Do not import `src/data/drills/` in `router.ts`.

##### 20. `src/main.tsx` (Modify)

*   **Type / Scope:** Application bootstrap (TypeScript)
*   **Proposed Changes:** Register `window.addEventListener("vite:preloadError", (event) => ...)` guarding `sessionStorage` with `try/catch` (matching `src/storage/seenTactics.ts`) using timestamp key `"pelikirja:preload-reload-at"`. Call `event.preventDefault()` and `window.location.reload()` only if no reload occurred within the last `15_000 ms`, allowing any immediate repeat failure to propagate to the root `<ErrorBoundary>`.

##### 21. `src/components/DrillLibraryView.tsx` (Create)

*   **Type / Scope:** Lazy-loaded SolidJS component
*   **Proposed Changes:** Render the mobile Drill Library browse screen at `#/drills` using `DRILLS` and `filterDrillCatalog`:
    *   Header and stacked mobile filter controls with explicit test IDs: theme selector (`data-testid="drill-filter-theme"`, matching primary and secondary themes), category selector (`data-testid="drill-filter-category"`), numeric headcount input (`data-testid="drill-filter-players"`), and Finnish keyword search (`data-testid="drill-filter-search"`).
    *   Active result count and text-only list rows (`data-testid="drill-card-<id>"`, no inline SVG thumbnails) displaying title, Finnish theme/category badges, `dimensionsLabel`, `min–max pel.`, and an `"Animoitu"` badge when `diagram.phases.length > 1`. Archived drills are excluded from browse.

##### 22. `src/components/DrillDetailView.tsx` (Create)

*   **Type / Scope:** Lazy-loaded SolidJS component
*   **Proposed Changes:** Resolve `DRILLS_BY_ID[props.drillId]` synchronously. If undefined, render an inline Finnish not-found view (`data-testid="drill-not-found"`) showing `props.drillId` and a button navigating to `#/drills`. Otherwise render the vertically scrollable portrait card (`.drill-detail-shell`) in fixed order:
    1.  Header (`Harjoitteet` Back → `#/drills`, Title, Theme + Category badges, `dimensionsLabel` and `min–max pel.` metadata chips, `"Arkistoitu"` banner if `status === "archived"`, and `?` button `data-testid="drill-legend-toggle"` toggling a collapsible symbol legend for solid pass / dashed run / wavy dribble / amber joker).
    2.  Diagram slot (`.drill-diagram-slot`): renders `PitchCanvas` with `scene={drill.diagram}`, `ariaLabel={drill.title}`, `diagramStateAt` frame signal, and dev-only `DevCoordGrid` toggle (mounted for both 1-phase and multi-phase drills). Omits `CalloutBand` and `PlaybackControls` on 1-phase static drills; mounts existing `CalloutBand` (passing `title={activePhase().title ?? ""}` and `instruction={activePhase().instruction ?? ""}`) and `PlaybackControls` directly beneath `PitchCanvas` on multi-phase drills.
    3.  `Opetettavat avainasiat ja oppimistavoite` (`objective` + `coachingPoints`).
    4.  `Harjoitteen kulku` (numbered `flow` steps).
    5.  `Järjestelyt ja välineet` (`setup` dimensions, `min / ihanne / max` players, optional duration, equipment list).
    6.  `Poissaolot, pelaajamäärävariaatiot ja progressiot` (`absenceVariations` cards + `progressions` list).

##### 23. `src/App.tsx` (Modify)

*   **Type / Scope:** Root SolidJS app router shell
*   **Proposed Changes:** Lazily import `DrillLibraryView` and `DrillDetailView` via SolidJS `lazy(() => import("./components/DrillLibraryView").then((m) => ({ default: m.DrillLibraryView })))` (and likewise for `DrillDetailView`) inside `<Suspense>` under the existing root `<ErrorBoundary>`. Mount `DrillDetailView` inside `<Match when={activeDrillId()} keyed>` so navigating between `#/drills/<id1>` and `#/drills/<id2>` remounts the view and resets playback state. Leave `ThemeListView` (`#/`) unchanged (zero drill links) and restrict `seenStore.markSeen` to tactics.

##### 24. `src/styles/app.css` (Modify)

*   **Type / Scope:** Application stylesheet (CSS)
*   **Proposed Changes:** Add scoped styles for `.drill-detail-shell`, filter controls, metadata chips, collapsible symbol legend, `"Arkistoitu"` banner, inline not-found state, and absence variation cards. Include scoped SVG sizing overrides (`.drill-detail-shell .pitch-wrapper { flex: 0 0 auto; }` and `.drill-detail-shell .pitch-svg { width: 100%; height: auto; max-height: 55dvh; }`) while leaving `.player-shell` (`100dvh`) styles unchanged.

##### 25. `.agents/skills/create-drill/SKILL.md` (Create)

*   **Type / Scope:** AI drill-authoring skill (Markdown)
*   **Proposed Changes:** Create a guided workflow mirroring `create-tactic`: (1) load `game-principles` and `football-dictionary`, (2) inspect `src/data/drills/catalog.json` first (primary and secondary themes) and propose extending an existing canonical drill with a variation/progression before creating a new entry, (3) author the typed drill module + `src/data/drills/index.ts` export using canonical Finnish terms and the closed label allowlist, (4) run `npm run sync:drills` to regenerate `catalog.json`, (5) confirm zero club/schedule/player leaks, and (6) run `npm run typecheck && npm test`.

##### 26. `vite.config.ts` (Modify)

*   **Type / Scope:** Vite / Rollup build configuration (TypeScript)
*   **Proposed Changes:** Add a Rollup `generateBundle` plugin that normalizes module IDs to `/`, locates every `chunk.isEntry` chunk, recursively traverses static `chunk.imports` (excluding `chunk.dynamicImports`), and fails `npm run build` if: (a) any emitted chunk contains `node_modules/zod/`, or (b) any static chunk reachable from an entry chunk contains `src/data/drills/`, `DrillLibraryView`, or `DrillDetailView`.

##### 27. `AGENTS.md` (Modify)

*   **Type / Scope:** Repository developer & agent guide (Markdown)
*   **Proposed Changes:** Document the shared `src/schema/diagram.ts` + `z.infer`/`import type` pattern, the closed drill token-label allowlist, the local-only `context/` boundary for Track 1 plans, and the "Adding a New Drill" checklist (`npm run sync:drills`, `npm run typecheck && npm test`).

##### 28. `tests/unit/drills.validation.test.ts` (Create)

*   **Type / Scope:** Vitest schema, catalog parity, privacy & filter unit tests
*   **Proposed Changes:**
    *   Import `DRILLS` from `src/data/drills/index.ts` and `catalogJson` from `src/data/drills/catalog.json`; assert `validateDrillLibrary(DRILLS, catalogJson)` returns zero errors (verifying exact catalog parity directly inside `npm test`).
    *   Test `filterDrillCatalog()` across primary/secondary themes, category, valid/invalid `playerCount`, trimmed Finnish `searchText`, and active-only exclusion using an inline in-memory archived drill fixture.
    *   Add negative fixtures verifying `DrillSchema` rejects disallowed labels, dates, 24-hour clock times (while accepting `"1:30"` ratios), emails, Finnish phone numbers (while accepting `"4-2-3-1"` formations), out-of-bounds cones/zones/rotated mini-goals, exceeding entity caps, missing `absenceVariations` on non-warmup drills, and `CalloutBand`-overflowing multi-phase text.

##### 29. `tests/e2e/smoke.spec.ts` (Modify)

*   **Type / Scope:** Playwright mobile E2E suite (`mobile-standard` `390×844` and `mobile-compact` `375×667`)
*   **Proposed Changes:** Preserve existing player-playbook assertions and add mobile E2E tests covering:
    *   Player `#/` renders zero drill links, and opening `#/drills/<id>` does not mutate `localStorage` `pelikirja:seen-tactics:v1`.
    *   `#/drills` filters the 4 active pilot drills by primary/secondary theme, headcount, and keyword (`drill-filter-*`, `drill-card-*`).
    *   1-phase static drill renders `PitchCanvas` without `CalloutBand` or `PlaybackControls` and toggles the symbol legend (`drill-legend-toggle`).
    *   Multi-phase 2-ball passing circuit steps through phases via `PlaybackControls` with `CalloutBand` visible and `data-testid="ball"` + `data-testid="ball-1"` present.
    *   Unknown `#/drills/nonexistent-drill` and malformed `#/drills/%E0%A4%A` render `data-testid="drill-not-found"` with a working link back to `#/drills`.

### Verification Plan

*   **Typechecking:** `npm run typecheck` (`tsc --noEmit`) must pass with zero errors across both player and drill modules without requiring `@types/node`.
*   **Unit, Schema, Catalog Parity, Privacy & Coverage Tests:** `npm test` (`vitest run --coverage`) must pass all existing tactic tests plus new diagram geometry/engine, `filterDrillCatalog`, `DrillSchema`, `catalog.json` parity, archived-fixture, and privacy leak-guard tests, maintaining `≥ 85%` branch coverage on `src/engine/geometry.ts` and `src/engine/stateAt.ts`.
*   **Catalog Generation:** `npm run sync:drills` (`node scripts/sync-drill-catalog.mjs`) must execute cleanly on Node 20 and produce zero git diff on `src/data/drills/catalog.json` when drills are unchanged.
*   **Production Build & Rollup Bundle Guard:** `npm run build` must succeed with the Rollup `generateBundle` plugin confirming zero `zod` modules in `dist/` and `0 KB` of Drill Library code reachable statically from `#/`, and uncompressed `dist/` under `2 MB` (`2,097,152` bytes).
*   **Mobile E2E Smoke Tests:** `npm run test:e2e` (`playwright test` across `390×844` and `375×667`) must pass all existing player flows and the new `#/drills` browse/filter, 1-phase static drill, multi-phase 2-ball drill, `seenTactics` non-mutation, and unknown/malformed drill not-found flows.
*   **Track 1 Skill Dry-Run Verification (Manual):** Run `plan-training` in a local AI coding CLI against a local draft plan in gitignored `context/` to check `game-principles` gap detection, progressive weekly cues, catalog-matched `#/drills/<id>` links built from `package.json` `homepage` + `catalog.json`, unpushed-drill warnings, and `git status` staying free of private files.

--------------------------------------------------------------------------------

*Drafted with EGM*
