# Pelikirja — Coaching Skills & Drill Library

*   **Author:** koskeans
*   **Status:** Proposed
*   **Date:** 2026-12-28

--------------------------------------------------------------------------------

## Overview

Pelikirja is a public, portrait-first static web application on GitHub Pages that currently serves 15-year-old football players as a mobile tactical playbook (`11` match tactics across `4` themes).

This design extends Pelikirja along **two separated tracks** that work together to fix coaching preparation and on-pitch execution while keeping the player-facing playbook clean and privacy-safe:

1.  **Track 1 — Local, club-agnostic AI coaching skills (shipped first):** Opinionated AI skills under `.agents/skills/` grounded in the team's `game-principles` and `football-dictionary`. They audit a coach's private local season and period plans, structure progressive weekly steps with touchline-observable learning cues, and generate self-contained WhatsApp-ready training session plans linking to Pelikirja drills. No season plans, period plans, club names, or schedules are ever committed to the public repository.
2.  **Track 2 — Public, unauthenticated Drill Library (shipped second):** A coach-oriented Drill Library (`#/drills`, `#/drills/<id>`) isolated from the main player navigation (`#/`). Instead of repeating a bloated 300-drill archive where half the entries are near-duplicates and go unused, this library targets a curated set of roughly **30–100 high-quality canonical drills**, where player-count adaptations, progressions, and variations live inside each drill. Each mobile drill card leads with structured pitch-side coaching information paired with a shared metric SVG diagram engine supporting both 1-phase static setups and optional multi-phase step/animated sequences.

Both tracks belong in one design because they validate each other: Track 1's AI skills enforce coaching quality and deduplication when authoring or selecting drills, while Track 2 provides the permanent, mobile-readable drill cards that make Track 1's WhatsApp session plans executable by any coach on the pitch.

## The Problem

Weekly coaching preparation and on-pitch delivery currently break down in two places:

1.  **Period progression is invisible and unverified:** Training plans are built manually in Excel as a single weekly template per 8–15 week period and adapted ad-hoc in WhatsApp. Because goals stay broad and lack weekly progression or touchline-observable cues, the coaching staff reaches the end of a period without clear evidence that players learned the theme before moving to the next period.
2.  **Drills live in coaches' heads instead of executable cards:** Drills are sparsely described — often missing learning objectives, coaching key points, setup dimensions, and adjustments for last-minute absences or injuries. When the head coach is away or an assistant coach runs a station, executing the planned drill accurately is hard. Earlier off-the-shelf drill tools accumulated roughly 300 entries over 5–6 years, with about half abandoned because near-duplicate variations bloated the list and static diagrams with 15–20 crossing arrows were unreadable for complex passing circuits.

**Proposed Solution:** Keep private season/period plans local and process them through club-agnostic AI coaching skills (Track 1) that audit plans against `game-principles`, generate progressive weekly steps and self-contained WhatsApp session plans, and curate drills into a public, route-isolated Drill Library inside Pelikirja (Track 2) backed by a shared metric SVG diagram engine.

## Goals

*   **Actionable local period and session planning (Track 1):** A coach can audit a local season or period plan against `game-principles`, break a period into progressive weekly steps with concrete touchline-observable cues, and generate a WhatsApp-ready session plan without committing any private club, player, or schedule data to git.
*   **Pitch-side executable drill cards without the head coach (Track 2):** An assistant coach opening a `#/drills/<id>` link on a phone immediately sees, in clear priority order: (a) theme, (b) coaching key points and learning objective, (c) drill flow, (d) pitch dimensions and target player count, and (e) player-count/absence variations and progressions, paired with a clean diagram.
*   **Curated canonical library (~30–100 drills) instead of duplicate bloat:** AI skills search a compact drill catalog before authoring and prefer adding a variation/progression to an existing drill over creating near-duplicates. Drills support `active` and `archived` status, with archived drills remaining permanently openable by direct URL so past WhatsApp session plans never break.
*   **One diagram engine for both static setups and complex circuits:** Warmups, rondos, and small-sided games render as crisp 1-phase static diagrams (with no dead playback controls), while multi-step passing circuits use optional multi-phase stepping/animation on the same metric SVG engine to replace cluttered 20-arrow static drawings.
*   **Zero degradation to the player playbook and privacy rules:** Players visiting `#/` download `0 KB` of Drill Library UI or data and see no drill clutter in their main theme navigation. Existing `1`–`11` tactic privacy rules stay untouched, and drills enforce a closed token-label allowlist plus automated leak checks in CI.
*   **Phased, independently revertible rollout:** Track 1 planning skills and Finnish drill vocabulary land first and work immediately in plain text; Track 2 diagram primitives, `#/drills` routes, drill catalog, `create-drill` skill, and verified WhatsApp link wiring land cleanly on top.

## Non-Goals

*   **Web UI for season or period plans:** Season and period plans stay strictly local and private outside the public git repository and GitHub Pages site.
*   **Web UI for training session templates (`harjoituspohjat`) in v1:** WhatsApp-ready session plans generated by Track 1 AI skills with direct links to Pelikirja drills are sufficient to start.
*   **Bulk migration of 100–300 legacy drills:** The library grows organically with high-quality canonical drills rather than importing unvetted legacy archives.
*   **Drag-and-drop visual editor, user authentication, backend server, or analytics:** Pelikirja stays a static, code-driven GitHub Pages application.
*   **Offline Service Worker caching in v1:** Mitigated in v1 by making Track 1's WhatsApp session plan self-contained (brief dimensions, player split, and cues beside each drill URL) so weak pitch-side reception does not strand coaches.
*   **Prerendered WhatsApp Open Graph preview cards per drill in v1.**

## Open Questions

All open architectural questions identified during ideation have been resolved:

*   **V1 SVG diagram primitives:** Support `0..N` animated balls per phase and curved Bézier wavy dribble arrows alongside static drill furniture (cones, marked rectangular zones with dimensions, mini-goals), 3rd/joker team color, strict allowlisted token labels, solid pass arrows, and dashed run arrows.
*   **Coach mobile entry point:** Direct URL (`#/drills`, `#/drills/<id>`), browser bookmarks, and WhatsApp links only, with zero links added to the player home view (`ThemeListView.tsx`).
*   **Mobile drill card hierarchy & absence variations:** Place the SVG diagram directly under the compact header (title, theme badge, quick dimension/player-count chips), followed by coaching key points and learning objective, drill flow, full setup details, and absence variations/progressions. Require at least one absence/player-count variation on all drill categories except `"warmup"`.

## Critical User Journeys (CUJs)

### CUJ 1: Coach audits a local period plan and prepares a progressive weekly session (Track 1)

*   **Given**: The coach has a local draft season or period plan stored outside tracked git paths (e.g., inside the gitignored `context/` directory or an external local folder) and wants to plan the next training week aligned with `game-principles`.
*   **When**: The coach runs the local planning skill to review the current period plan, define progressive weekly steps with touchline-observable cues, and assemble tonight's training session for a specific expected headcount.
*   **Then**: The skill flags tactical gaps or conflicts against `game-principles`, proposes concrete weekly progression criteria, queries the compact Drill Catalog to select matching active drills (preferring existing drills over inventing duplicates), verifies every referenced drill ID exists (warning if any new drill is unpushed), and outputs a concise, self-contained WhatsApp-ready session message in canonical Finnish coaching language with direct `#/drills/<id>` links. No private club, schedule, or player files are staged or committed to git.

### CUJ 2: Assistant coach runs a drill on the pitch and adapts to absences (Track 2)

*   **Given**: The assistant coach received the WhatsApp session plan before training and stands on the pitch at 18:00 without the head coach present. Two players call in sick, changing available attendance from 14 to 12.
*   **When**: The assistant coach taps a `#/drills/<id>` link from WhatsApp on their phone in portrait orientation.
*   **Then**: The app loads the Drill Library route directly (without touching player `seenTactics` storage), displays the drill card with theme, coaching key points and learning objective, drill flow, pitch dimensions and target player count, and concrete player-count/absence adjustments alongside the metric SVG diagram. If the drill is a 1-phase static setup (e.g., a rondo or small-sided game), it renders cleanly with no dead playback bar; if it is a multi-phase passing circuit, the coach can step through phases or play the animation cleanly without 20 overlapping static arrows. Tapping Back navigates to `#/drills` (never dumping the coach into player themes).

### CUJ 3: Coach authors a curated drill with AI assistance and publishes it (Track 1 + Track 2)

*   **Given**: During session planning, the coach identifies a drill gap not covered by existing canonical drills in the catalog.
*   **When**: The coach describes the drill (setup dimensions, cones/zones/mini-goals, players/jokers, flow, coaching cues, absence adaptations, and optional multi-phase sequence) to the `create-drill` skill.
*   **Then**: The skill first checks the Drill Catalog to confirm whether the drill should be added as a variation to an existing canonical drill instead. If a new drill is warranted, it writes a typed drill module conforming to `DrillSchema` using canonical terms from `football-dictionary`, validates coordinates, `viewBox` bounds, strict token-label privacy allowlist, and leak checks via `npm run typecheck && npm test`, updates the catalog, and leaves the player playbook (`#/`) bundle untouched (`0 KB` added).

### CUJ 4: Coach opens an archived or mistyped drill link from an older WhatsApp chat (Track 2)

*   **Given**: A coach scrolls back to a WhatsApp session plan from an earlier month and taps `#/drills/<id>` for a drill that was later marked `archived` (or contains a typo / is not yet deployed).
*   **When**: The browser opens that hash URL on GitHub Pages.
*   **Then**: An `archived` drill still renders in full with a clear `"Arkistoitu"` status indicator so historical session plans never break. An unrecognized drill ID renders a dedicated not-found screen showing the requested ID and a button to browse `#/drills` (never silently redirecting to player home `#/`).

## Technical Plan (Architecture)

The architecture separates **Track 1 (local, club-agnostic AI coaching skills)** from **Track 2 (a route-isolated, lazy-loaded Drill Library in the static Pelikirja SPA)** through one shared read-only contract: the compact **Drill Catalog**. Both tracks share the team's canonical principles (`game-principles`) and Finnish/English coaching terminology (`football-dictionary`), while keeping private season/period plans outside tracked git history and adding `0 KB` to the player playbook's initial bundle.

```text
  TRACK 1: LOCAL PRIVATE COACHING WORKFLOW (OUTSIDE GIT)
  +---------------------------------------------------------------+
  | Local Season / Period Drafts (gitignored context/ or external)|
  +-------------------------------+-------------------------------+
                                  |
                                  v
  +---------------------------------------------------------------+
  | .agents/skills/                                               |
  | - game-principles (shared)     - football-dictionary (shared) |
  | - plan-training (read-only)    - create-drill (repo writer)   |
  | - create-tactic (tactics only)                                |
  +---------------+-------------------------------+---------------+
                  | reads compact catalog         | authors & validates
                  | emits WhatsApp plan + URLs    | src/data/drills/*
                  v                               v
  =================================================================
  TRACK 2: PUBLIC STATIC APP (GITHUB PAGES /pelikirja/)
  +---------------------------------------------------------------+
  | Drill Catalog Index (src/data/drills/catalog.ts, ~250 B/drill)|
  +---------------+-------------------------------+---------------+
                  |                               |
                  | lazy theme chunks             | untouched player path
                  v                               v
  +-------------------------------+   +---------------------------+
  | Coach Routes (lazy-loaded)    |   | Player Routes (eager)     |
  | #/drills & #/drills/<id>      |   | #/, #/theme/:id,          |
  | - DrillLibraryView (filter)   |   | #/tactic/:id              |
  | - DrillDetailView (card)      |   | (0 KB of drill code)      |
  | - DrillNotFoundView           |   |                           |
  +---------------+---------------+   +-------------+-------------+
                  |                                 |
                  +----------------+----------------+
                                   v
  +---------------------------------------------------------------+
  | Shared Metric Diagram Core (68 m x 105 m, zero DOM deps)      |
  | - geometry.ts (viewBox, Bezier, wavyPath, computeVisualScale) |
  | - stateAt.ts  (DiagramSequence -> FrameState, 0..N balls)     |
  | - playback.ts (reused when phases.length > 1)                 |
  | - PitchCanvas.tsx (stateless SVG layers + static equipment)   |
  +---------------------------------------------------------------+
```

### 1. Track 1 — Local AI Coaching Skills Architecture

To keep skills small, avoid trigger overlap, and maintain a hard boundary between private local plans and public git commits, skills are split by single responsibility:

*   **Shared Canonical Knowledge (existing, expanded):**
    *   `.agents/skills/game-principles/SKILL.md` remains the single tactical source of truth.
    *   `.agents/skills/football-dictionary/references/glossary.md` gains a new **Training & Drill Terms** section (canonical Finnish/English terms for *tötsä / cone*, *jokeri / neutral*, *pienmaali / mini-goal*, *syöttökierto / passing circuit*, *pienpeli / small-sided game*, *variaatio / variation*, *progressio / progression*, *oppimistavoite / learning objective*).
*   **Narrowing Existing `create-tactic`:**
    *   Update `.agents/skills/create-tactic/SKILL.md` frontmatter and scope so it handles player-facing match tactics (`src/data/tactics/`) only, removing the word *"drill"* from its trigger description so drill authoring never misroutes.
*   **New Local Planning Skill (`.agents/skills/plan-training/SKILL.md`):**
    *   **Read-only on tracked repo files:** Reads private local season/period plans strictly from outside tracked paths (the gitignored `context/` directory or an external local folder path supplied by the coach). Never stages or writes private plans, club names, dates, or player names inside tracked repo directories.
    *   **Period audit & weekly progression:** Audits a local season or period plan against `game-principles`, flags missing principles or contradictions, and breaks an 8–15 week period into progressive weekly focuses with concrete touchline-observable cues (binary/visual on-pitch behaviors rather than unmeasurable analyst stats) so coaches can verify learning before moving to the next period.
    *   **Session assembly & WhatsApp output:** Reads `src/data/drills/catalog.ts` (never scanning all raw drill modules) to match drills by theme, category, and tonight's headcount. Verifies every emitted `#/drills/<id>` link exists in the catalog, warns if any linked drill has uncommitted or unpushed local changes (noting GitHub Pages' ~10-minute HTTP cache), and outputs a self-contained WhatsApp message in Finnish with each drill's title, duration, dimensions, player split, and 1–2 coaching cues right above its direct URL (derived from a configurable/git-remote public base URL).
*   **New Repo Authoring Skill (`.agents/skills/create-drill/SKILL.md`):**
    *   Mirrors `create-tactic`'s guided workflow, starting with a mandatory **catalog deduplication check**: before creating a new drill, it inspects `src/data/drills/catalog.ts` and asks whether the request belongs as a variation or progression inside an existing canonical drill.
    *   Writes a typed `Drill` module under `src/data/drills/<theme>/<id>.ts`, registers it in its theme loader and `catalog.ts`, runs an explicit privacy sanitization check (no club names, dates, schedules, or player names), and validates with `npm run typecheck && npm test`.

### 2. Track 2 — Domain Separation & Schema Architecture (`zod`-Free Browser Bundle)

To keep `zod` strictly in `devDependencies` (`AGENTS.md` Rule #4) without duplicating runtime constants across engine files, runtime types/constants are separated from dev-only Zod schemas:

*   **Runtime Types (`src/model/diagram.ts`, `src/model/drill.ts`):** Pure TypeScript interfaces, enums, and defaults (`DEFAULT_DURATION_MS`, `DEFAULT_BALL_OFFSET`, `DRILL_THEMES`, `DRILL_CATEGORIES`, `CONE_COLORS`) with zero `zod` imports. Both engine and browser components import types/constants from here.
*   **Tactic Schema (`src/schema/tactic.ts` — untouched invariants):** Existing `TacticSchema` keeps `"home" | "away"`, strict positional labels `/^(?:[1-9]|1[01])$/`, single required `ball`, and `CalloutBand` caps (`title <= 50`, `instruction <= 160`). Zero regressions to the 11 existing player tactics.
*   **Drill Schema (`src/schema/drill.ts` — dev/test only):**
    *   **Identity & lifecycle:** `id` (`/^[a-z0-9-]+$/` for safe WhatsApp auto-linking), `title` (≤ 80 chars), `status: "active" | "archived"`, optional `supersededBy?: string` (referencing another valid drill ID).
    *   **Taxonomy (decoupled from `src/data/themes.ts`):** Unidirectional `themeId` enum aligned with `game-principles` plus general coaching pillars (`high-press`, `build-up`, `pocket-play`, `superiority`, `progression`, `finishing`, `defending`, `transitions`, `passing`, `warmup`) and `category` enum (`warmup`, `passing-circuit`, `rondo`, `positional`, `ssg`, `finishing`). Player `src/data/themes.ts` never stores `drillIds[]`.
    *   **Structured pitch-side fields:**
        *   `objective: string` (learning objective, ≤ 220 chars)
        *   `coachingPoints: string[]` (2–6 concrete touchline cues)
        *   `flow: string[]` (ordered execution steps)
        *   `setup: { widthM?: number; lengthM?: number; dimensionsLabel: string; minPlayers: number; idealPlayers: number; maxPlayers: number; durationMin?: number; equipmentSummary: string[] }`
        *   `absenceVariations: { condition: string; adjustment: string }[]` — Zod `superRefine` enforces `min(1)` for every category except `"warmup"`, where it is optional.
        *   `progressions: string[]` (easier/harder progressions and variations)
    *   **Drill diagram (`diagram: DrillDiagram`):**
        *   `pitchMode: "full" | "half" | "plain"`, optional `halfSide`, `homeRole`, `cameraBox`.
        *   `players: DrillPlayerEntity[]` where `team: "home" | "away" | "joker"` and `label` strictly matches the closed privacy allowlist `/^(?:|[1-9]|1[01]|[A-H]|J|MV|GK)$/` (never free text).
        *   Static `equipment` (declared once at the diagram root, never duplicated per phase):
            *   `cones?: { x: number; y: number; color: ConeColor }[]`
            *   `zones?: { x: number; y: number; width: number; height: number; label?: string; showDimensions?: boolean; cornerCones?: ConeColor }[]` — when `showDimensions: true`, the renderer derives `"<width> × <height> m"` directly from metric geometry so drawn size and label never drift.
            *   `miniGoals?: { x: number; y: number; rotation: number; width?: number }[]` (default width `2.5 m`).
        *   `phases: DrillPhase[]` (`min(1)`): `id`, optional `title`/`instruction` (required when `phases.length > 1`, optional on 1-phase static setups), `moves`, optional `facings`, `balls?: BallSpec[]` (`0..N` animated balls per phase), and `annotations?: DiagramAnnotationSpec[]` (`marking`, `gap`, `runArrow` dashed, `passArrow` solid, `dribbleArrow` wavy with optional `via` quadratic Bézier).
    *   **Validation & privacy guard (`validateDrillLibrary`):** Runs in Vitest over all drills to verify unique IDs, valid `supersededBy` refs, all focus players/equipment/zones/balls/arrows within `getPitchViewBox()`, `minPlayers <= idealPlayers <= maxPlayers`, closed label regex, and privacy leak patterns (rejecting ISO/Finnish calendar dates, `HH:MM` clock times, email addresses, and phone numbers in drill text).

### 3. Shared Pure Diagram Engine & SVG Renderer Extensions

All pure math stays DOM-free and covered at `≥ 85%` branch coverage in `vitest.config.ts`:

*   **`src/engine/geometry.ts` additions:**
    *   `isBoxInBox(inner: CameraBox, outer: CameraBox): boolean` to validate marked zones and mini-goals against `viewBox`.
    *   `computeVisualScale(viewBox: CameraBox): number` returning `1` when `Math.min(viewBox.width, viewBox.height) >= 36` (keeping all existing full/half tactics pixel-identical) and gently scaling down toward `0.55` on small `10–25 m` drill grids so player tokens, balls, cones, strokes, and `BLEED` stay proportional without colliding.
    *   `wavyArrowPath(from: Point, to: Point, via?: Point, amplitude?: number, wavelength?: number): string` generating a deterministic SVG polyline/path along either a straight segment or a quadratic Bézier curve (`via`) by arc-length sampling tangents and perpendicular normals, with clamped segment density on tight curves and a straight tail segment at the tip so arrowheads align cleanly.
*   **`src/engine/stateAt.ts` generalization:**
    *   Narrow input type to a shared `DiagramSequence` interface satisfied by both `Tactic` (normalized with `balls = [phase.ball]`) and `DrillDiagram` (`balls = phase.balls ?? []`).
    *   Output `FrameState` carries `balls: Point[]` (plus `ball: Point` preserved when `balls.length > 0` for tactic callers).
    *   Deterministic facing resolution:
        *   Fallback angle by team: `home → 0`, `away → 180`, `joker → 90`.
        *   When `balls.length === 0`, unspecified or `"ball"` facing uses movement direction if moving, otherwise the team fallback angle.
        *   When `balls.length >= 1`, default/unspecified facing targets `balls[0]` (and `BallRefSpec` optionally accepts `{ ballIndex: number }` for multi-ball circuits).
    *   Resolves `passArrow` (solid) and `dribbleArrow` (wavy, with `via`) alongside existing `marking`, `gap`, and `runArrow`. Static `equipment` (cones, zones, mini-goals) is not processed by `stateAt.ts`.
*   **`src/engine/playback.ts` reuse:**
    *   Narrow parameter type from `Tactic` to `{ phases: readonly { durationMs?: number; autoAdvanceDelayMs?: number }[] }` so multi-phase drills reuse `createPlaybackController` with zero duplication.
*   **`src/components/PitchCanvas.tsx` modularization:**
    *   Decouple props from `Tactic` to a shared `DiagramScene` (`title`, `pitchMode`, `halfSide`, `homeRole`, `cameraBox`, `players`, optional `equipment`) + `frame: () => FrameState`. Existing `TacticPlayerView` passes `tactic` directly via structural compatibility.
    *   Generate a per-instance SVG `<defs>` ID prefix (`createUniqueId()`) so marker and shadow IDs never collide across mounted diagrams. Add distinct arrowhead markers for solid `passArrow`, dashed `runArrow`, and wavy `dribbleArrow`.
    *   Render layers in strict paint order: (1) turf + stripes + FIFA lines, (2) static `equipment` (zones with auto-sized dimension pills + corner cones, standalone cones, rotated mini-goals), (3) phase `annotations` (marking, gap, run/pass/dribble arrows), (4) `players` (`joker` renders as an amber/yellow `#facc15` circle with curved arms and dark `#0a0b0d` upright label text, independent of `homeRole`), (5) `<For each={props.frame().balls}>` ball layer, (6) dev-only `DevCoordGrid`.

### 4. Route Isolation, Two-Tier Lazy Loading & Mobile Drill Card UI

*   **Hash Routing (`src/router.ts`):**
    *   Add `{ kind: "drills" }` for `#/drills` and `{ kind: "drill"; id: string }` for `#/drills/<id>` (accepting any URL-safe slug without eagerly importing drill bodies).
    *   Player routes (`#/`, `#/theme/<id>`, `#/tactic/<id>`) remain synchronous and unchanged. `ThemeListView.tsx` has zero links to `#/drills`.
*   **Code Splitting (`src/App.tsx` + `src/data/drills/`):**
    *   Lazy-load `DrillLibraryView` and `DrillDetailView` via SolidJS `lazy()` inside `<Suspense>` so players opening `#/` download `0 KB` of drill UI or data. Never invoke `seenStore.markSeen` on drill routes.
    *   `src/data/drills/catalog.ts` holds only lightweight metadata entries (`id`, `title`, `status`, `themeId`, `category`, `minPlayers`, `idealPlayers`, `maxPlayers`, `dimensionsLabel`, `isAnimated`, `objective`) — ~250 B per drill (~25 KB at 100 drills).
    *   `src/data/drills/loadDrill.ts` maps `themeId` to theme-grouped dynamic `import()` modules (`src/data/drills/themes/<themeId>.ts`), loading only the requested theme chunk when opening a drill and keeping chunk count bounded (≤ 10 chunks regardless of whether the library has 30 or 100 drills).
    *   `archived` drills remain directly resolvable at `#/drills/<id>` with an `"Arkistoitu"` banner (and optional link to `supersededBy`), hidden from the default active list behind a toggle. Unknown IDs render `DrillNotFoundView` displaying the missing ID and a button to `#/drills` (never redirecting to player `#/`).
*   **Drill Library View (`src/components/DrillLibraryView.tsx`):**
    *   One-handed mobile filters: Theme selector, Category selector, Headcount filter (`minPlayers <= N <= maxPlayers`), keyword search box, and an `"Näytä arkistoidut"` toggle (off by default).
    *   Each list item shows title, theme/category chip, `dimensionsLabel`, `min–max pel.`, and an animated badge (`Animoitu`) when multi-phase — no inline SVG thumbnails in the list to keep scrolling fast and DOM light.
*   **Pitch-Side Drill Card (`src/components/DrillDetailView.tsx`):**
    *   Vertically scrollable portrait view with Back always navigating to `#/drills`:
        1. **Compact Header:** Back button (`Harjoitteet`), Title, Theme + Category badges, quick spec chips (`20×15 m · 8–12 pel.`), `"Arkistoitu"` banner if archived, and an unobtrusive `?` button toggling a compact visual symbol legend (solid = syöttö, dashed = juoksu, wavy = kuljetus, yellow = jokeri).
        2. **Diagram Slot:** Renders `PitchCanvas`. When `diagram.phases.length === 1`, hides `CalloutBand` and `PlaybackControls` completely (static setup view). When `diagram.phases.length > 1`, displays compact inline step/play controls + phase cue, plus an expand button opening a full-screen `100dvh` overlay reusing `PitchCanvas` + `CalloutBand` + `PlaybackControls` (closing cleanly via button or browser Back).
        3. **Opetettavat avainasiat & oppimistavoite:** `objective` lead line + `coachingPoints` bullet list.
        4. **Harjoitteen kulku:** Numbered `flow` steps.
        5. **Järjestelyt ja välineet:** Pitch dimensions, player count (`min / ihanne / max`), optional duration, and `equipmentSummary` list.
        6. **Poissaolot ja pelaajamäärävariaatiot** (`absenceVariations` condition → adjustment cards) + **Progressiot** (`progressions` bullet list).

### 5. Phased Rollout Strategy

To uphold `AGENTS.md` Rule #1 (small, independently revertible commits) and validate Track 1 before shipping Track 2:

1.  **Phase 1 (Track 1 Foundation — zero app code):** Expand `football-dictionary/references/glossary.md` with drill terms, narrow `create-tactic/SKILL.md`, and ship `plan-training/SKILL.md` (working immediately for local season/period auditing, weekly progression cues, and plain-text WhatsApp session plans).
2.  **Phase 2A (Shared Diagram Core):** Extract `src/model/diagram.ts`, extend `geometry.ts`, `stateAt.ts`, `playback.ts`, and `PitchCanvas.tsx` with backward compatibility verified against all existing tactic unit and Playwright E2E tests (`≥ 85%` pure-engine branch coverage).
3.  **Phase 2B (Drill Library & Pilot Batch):** Add `src/model/drill.ts`, `src/schema/drill.ts` + Vitest validation/privacy tests, lazy `#/drills` routes and views, `create-drill/SKILL.md`, catalog-link wiring in `plan-training/SKILL.md`, and 3–4 canonical pilot drills (1 static warmup/rondo, 1 SSG with zones/mini-goals/jokers, 1 multi-phase multi-ball passing circuit) plus Playwright mobile E2E tests and a CI check confirming `zod` is absent from `dist/`.

## Alternatives Considered

### Alternative A: Web UI for Season and Period Plans (Unauthenticated Coach Subpage)

*   **Pros**: Gives coaches a single web location to browse season blocks alongside drills without opening Excel.
*   **Cons**: Pelikirja is a public GitHub repository and public GitHub Pages site without authentication; publishing season or period plans exposes team schedules, period timing, and coaching focus areas publicly, and adds another schema and UI to maintain even though the core daily bottleneck is undocumented drills and period progression methodology.
*   **Reason for Rejection**: Rejected by author: season and period plans must stay strictly private outside the public repository and website; local AI coaching skills solve plan auditing and weekly progression without publishing private plans.

### Alternative B: Web UI for Reusable Training Session Templates (`harjoituspohjat`) in v1

*   **Pros**: Lets coaches share a single session URL bundling 3–4 drills with total duration and timing breakdowns.
*   **Cons**: Introduces a second new web data model, route tree, and maintenance burden before verifying that drill cards and AI planning skills solve the weekly workflow.
*   **Reason for Rejection**: Rejected by author: coaches already distribute weekly training plans in WhatsApp; a self-contained WhatsApp message generated by `plan-training` with direct `#/drills/<id>` links fits the existing workflow for v1.

### Alternative C: Extending `TacticSchema` Directly with Optional Drill Fields

*   **Pros**: Avoids adding a second top-level schema file (`src/schema/drill.ts`) and keeps one registry pattern.
*   **Cons**: Weakens the strict `/^(?:[1-9]|1[01])$/` minor-privacy guardrail in `src/schema/tactic.ts`, mixes 11v11 match assumptions (`home`/`away`, single required `ball`, fixed `160`-character `CalloutBand`) with scrollable drill cards, and increases regression risk for existing player tactics.
*   **Reason for Rejection**: Rejected on technical grounds: composing a separate `DrillSchema` over a shared pure diagram core keeps `TacticSchema` untouched and preserves strict validation boundaries for both domains.

### Alternative D: Eager Single-Bundle Drill Registry (Copying `src/data/tactics/index.ts`)

*   **Pros**: Simplest code and synchronous route validation in `src/router.ts`.
*   **Cons**: Forces 15-year-old players opening `#/` on mobile data to download coach drill modules they never view, and forces AI session-planning skills to scan dozens of full TypeScript files instead of a single compact index.
*   **Reason for Rejection**: Rejected on performance and token-economics grounds: route-level `lazy()` splitting plus a lightweight `catalog.ts` and theme-grouped dynamic imports keep `#/` at `0 KB` drill overhead and keep AI token usage low.

### Alternative E: One Monolithic AI Coaching Skill

*   **Pros**: Single skill file to maintain under `.agents/skills/`.
*   **Cons**: Combines private local season-plan auditing with public repository drill authoring in one instruction set, increasing context size, trigger ambiguity, and the chance of private club or schedule details leaking into committed repo files.
*   **Reason for Rejection**: Rejected on privacy and maintainability grounds: separating read-only local planning (`plan-training`) from public repo authoring (`create-drill`, `create-tactic`) enforces a clear procedural boundary between private files and git commits.

### Alternative F: Restricted V1 Primitives (0–1 Animated Ball / Straight-Only Wavy Dribble Arrows) or Mandatory Animation

*   **Pros**: Keeping `stateAt.ts` single-ball and limiting wavy dribble arrows to straight segments reduces pure-engine geometry complexity and branch-coverage test surface; conversely, forcing animation on every drill would standardize playback controls.
*   **Cons**: Limiting v1 to 0–1 animated ball prevents animating mirrored two-ball passing circuits (e.g., dual-side combination circuits), straight-only dribble arrows cannot show curved cone-slalom carries in static setups, and mandatory animation adds unnecessary authoring friction to warmups, rondos, and small-sided games.
*   **Reason for Rejection**: Rejected by author: v1 supports both 1-phase static setups (without playback controls) and optional multi-phase circuits with `0..N` animated balls and curved Bézier wavy dribble arrows.

### Alternative G: Muted Footer Link on `ThemeListView` or Dedicated `drills.html` Entrypoint

*   **Pros**: A muted footer link makes `#/drills` reachable from the existing iOS Home Screen app in one tap; a separate `drills.html` + `drills.webmanifest` gives coaches a dedicated home-screen shortcut while keeping `#/` free of drill links.
*   **Cons**: A footer link adds a coach-only surface to the player home view; a separate `drills.html` adds a second Vite HTML entry, a second web manifest, and dual-entry URL handling in routing and E2E tests.
*   **Reason for Rejection**: Rejected by author: direct URLs (`#/drills`, `#/drills/<id>`), browser bookmarks, and WhatsApp links provide sufficient coach access while keeping `#/` and `vite.config.ts` completely clean.

### Alternative H: Key Coaching Points Above the Diagram or Mandatory Absence Variations on Warmups

*   **Pros**: Placing coaching points above the diagram surfaces mid-drill teaching cues first; requiring `absenceVariations` on all drills uniformly simplifies schema validation.
*   **Cons**: Placing text above the diagram forces coaches setting up cones before a session to scroll past paragraphs to see field dimensions and shape; mandating absence variations on queue warmups creates boilerplate.
*   **Reason for Rejection**: Rejected by author: placing the SVG diagram directly under the compact header speeds up pitch-side setup, and requiring `absenceVariations` for all categories except `"warmup"` enforces absence planning where player counts actually affect drill structure.

--------------------------------------------------------------------------------

## Non-Functional Requirements

*   **Security & Minor Privacy:**
    *   Pelikirja is a public GitHub repository and public GitHub Pages site. Season plans, period plans, club names, training venues, calendar dates/schedules, and real player names must never be committed to tracked files or published in `dist/`.
    *   Private local plans read by `plan-training` must live strictly outside tracked git paths (the gitignored `context/` directory or an external local folder).
    *   `TacticSchema` retains `/^(?:[1-9]|1[01])$/` unchanged. `DrillSchema` enforces a closed token-label allowlist `/^(?:|[1-9]|1[01]|[A-H]|J|MV|GK)$/` and Vitest runs automated leak-pattern checks rejecting dates, `HH:MM` times, email addresses, and phone numbers in drill text.
    *   `zod` stays strictly in `devDependencies` (`AGENTS.md` Rule #4). CI adds a build check verifying `zod` is absent from `dist/`.
*   **Performance, Bundle Size & AI Token Economics:**
    *   Players loading `#/`, `#/theme/:id`, or `#/tactic/:id` download `0 KB` of Drill Library UI or drill data (enforced via SolidJS `lazy()` code splitting).
    *   Total uncompressed `dist/` stays below the existing `< 2 MB` CI limit (`du -sb dist < 2097152` in `.github/workflows/deploy.yml`). At the curated target of `30–100` drills (`~3–5 KB` each = `~150–500 KB`), total `dist/` stays well within budget; CI logs a size breakdown and warns at `1.5 MB` (`75%`).
    *   `src/data/drills/catalog.ts` stays compact (`~200–300 B`/drill = `~10–30 KB` for `30–100` drills) so both mobile filtering and Track 1 AI skill lookups remain fast and token-efficient (`~3–10k` tokens instead of scanning full TypeScript drill modules).
*   **Test Coverage & Static Verification:**
    *   Pure engine and helper modules (`src/engine/geometry.ts`, `src/engine/stateAt.ts`, and any new pure drill filter module) stay DOM-free and covered at `≥ 85%` branch coverage in `vitest.config.ts`.
    *   Playwright mobile E2E tests (`375×667`) stay scoped to fixed representative drill fixtures (filter/search, 1-phase static drill, multi-phase multi-ball drill, archived direct link, unknown drill not-found view) so CI runtime stays constant as the library grows.
*   **Rollout & Rollback:**
    *   Implemented in three independently revertible phases (`Phase 1` Track 1 skills → `Phase 2A` shared diagram engine → `Phase 2B` Drill Library, `create-drill`, catalog link wiring, and pilot drills) with small commits (`AGENTS.md` Rule #1).
    *   Any faulty phase can be rolled back cleanly with `git revert <commit>` and pushing to `main` (GitHub Pages HTTP cache refreshes in ~10 minutes).
    *   Published drill IDs (`/^[a-z0-9-]+$/`) are treated as immutable external URL contracts; retiring a drill switches `status` to `"archived"` rather than deleting the ID, keeping older WhatsApp links working.

--------------------------------------------------------------------------------

### Additional Resources

*   Existing architecture and contracts: `docs/designs/playbook.md`
*   Repository rules and privacy constraints: `AGENTS.md`
*   Team tactical principles: `.agents/skills/game-principles/SKILL.md`
*   Multilingual coaching glossary: `.agents/skills/football-dictionary/SKILL.md` and `.agents/skills/football-dictionary/references/glossary.md`

### Future Improvements

*   **Lightweight offline caching (`vite-plugin-pwa`, network-first):** Add only if coaches experience real pitch-side connectivity failures despite self-contained WhatsApp session summaries.
*   **Optional grid-local drill geometry helpers (`src/data/drillBuilders.ts`):** Pure helpers analogous to `createFormation` (mapping `0..width, 0..height` local grid coordinates + auto-corner cones into `68×105 m` pitch coordinates) if authoring dozens of small-area drills reveals repetitive coordinate math.
*   **Dedicated coach home-screen entrypoint (`drills.html` + `drills.webmanifest`):** Revisit if browser bookmarks and WhatsApp links prove too slow during pitch-side transitions.

--------------------------------------------------------------------------------

## Detailed Implementation Plan

All changes execute in three sequential, independently revertible phases (`Phase 1` → `Phase 2A` → `Phase 2B`) with small commits per `AGENTS.md` Rule #1.

### Target Files to Create/Modify

#### Phase 1 — Track 1 Local Coaching Skills & Drill Vocabulary (Zero App Code)

##### 1. `.agents/skills/football-dictionary/references/glossary.md` (Modify)

*   **Type / Scope**: Coaching terminology reference (Markdown)
*   **Proposed Changes**: Append a new `## 9. Training & Drill Terms` table defining canonical Finnish (`fi`) and English (`en`) terms with `kebab-case` keys for drill and planning concepts: `cone` (*tötsä*), `joker` (*jokeri, neutraali pelaaja*), `mini-goal` (*pienmaali*), `passing-circuit` (*syöttökierto*), `rondo` (*rondo, pallonhallintaneliö*), `small-sided-game` (*pienpeli*), `positional-game` (*pelipaikkakohtainen hallintapeli*), `learning-objective` (*oppimistavoite*), `coaching-key-points` (*valmentajan avainasiat*), `drill-flow` (*harjoitteen kulku*), `variation` (*variaatio*), `progression` (*progressio*), `absence-adaptation` (*poissaolosovitus*), `period-plan` (*jaksosuunnitelma*), and `session-plan` (*harjoitussuunnitelma*).

##### 2. `.agents/skills/create-tactic/SKILL.md` (Modify)

*   **Type / Scope**: AI authoring skill (Markdown)
*   **Proposed Changes**: Narrow frontmatter `description` and body scope strictly to player-facing match tactics under `src/data/tactics/`, removing the word *"drill"* so drill requests route to `create-drill` instead of `create-tactic`.

##### 3. `.agents/skills/plan-training/SKILL.md` (Create)

*   **Type / Scope**: Local AI coaching skill (Markdown, read-only on repo)
*   **Proposed Changes**: Create a compact, club-agnostic skill grounded in `../game-principles/SKILL.md` and `../football-dictionary/SKILL.md` covering three local workflows:
    1.  **Period & season plan audit:** Read local drafts strictly from outside tracked git paths (the gitignored `context/` directory or an explicit external path), check coverage and conflicts against `game-principles`, and propose progressive weekly focus steps with concrete touchline-observable cues (binary/visual on-pitch behaviors verifying learning before switching periods).
    2.  **Session assembly & WhatsApp output:** Read `src/data/drills/catalog.ts` (once Phase 2B lands; operate in plain-text mode during Phase 1) to select active drills matching theme, category, and tonight's expected headcount without scanning full drill modules. Verify every referenced drill ID exists in the catalog, check `git status` / `git log` to warn if any linked drill is uncommitted or unpushed (reminding of GitHub Pages' ~10-minute cache), and output a self-contained Finnish WhatsApp session message placing each drill's title, duration, dimensions, player split, and 1–2 key cues directly above its `#/drills/<id>` URL (built from the configured or git-remote GitHub Pages base URL).
    3.  **Privacy firewall:** Explicitly forbid writing or staging private plans, club names, training dates/venues, or player names inside tracked repository paths.

#### Phase 2A — Shared Diagram Core & Pure Engine Extensions

##### 4. `src/model/diagram.ts` (Create)

*   **Type / Scope**: Runtime TypeScript model (`zod`-free)
*   **Proposed Changes**: Define shared runtime interfaces and defaults imported by engine, renderer, and data modules without pulling `zod` into browser bundles: `DiagramTeam` (`"home" | "away" | "joker"`), `ConeColor` (`"red" | "yellow" | "blue" | "white" | "orange"`), `ConeSpec`, `ZoneSpec` (`x`, `y`, `width`, `height`, optional `label`, `showDimensions`, `cornerCones`), `MiniGoalSpec` (`x`, `y`, `rotation`, optional `width`), `DiagramEquipment`, `FacingSpec` (extending current union with `{ ballIndex: number }`), `DiagramPlayerEntity`, `MoveSpec`, `BallSpec`, `DiagramAnnotationSpec` (`marking`, `gap`, `runArrow`, `passArrow`, `dribbleArrow` with optional `via`), `DiagramPhase`, `DiagramScene`, `DiagramSequence`, `DEFAULT_DURATION_MS` (`1800`), `DEFAULT_AUTO_ADVANCE_DELAY_MS` (`2500`), and `DEFAULT_BALL_OFFSET` (`{ x: 0, y: -1.2 }`).

##### 5. `src/schema/tactic.ts` (Modify)

*   **Type / Scope**: Dev-only Zod schema (TypeScript)
*   **Proposed Changes**: Re-export shared base types and default constants from `src/model/diagram.ts` to eliminate duplicated constants while keeping `TacticSchema`, `PlayerEntitySchema` (`/^(?:[1-9]|1[01])$/`, `"home" | "away"`), singular `PhaseSchema.ball`, `CalloutBand` length caps (`50` / `160`), `ThemePlaylistSchema`, and `validatePlaybook()` behavior strictly unchanged.

##### 6. `src/engine/geometry.ts` (Modify)

*   **Type / Scope**: Pure geometry engine (zero DOM deps, `≥ 85%` branch coverage)
*   **Proposed Changes**: Add three pure exported helpers:
    *   `isBoxInBox(inner: CameraBox, outer: CameraBox): boolean`: checks all four corners of `inner` lie inside `outer`.
    *   `computeVisualScale(viewBox: CameraBox): number`: returns `1` when `Math.min(viewBox.width, viewBox.height) >= 36` (keeping existing full/half tactics pixel-identical) and linearly scales down clamped to `[0.55, 1]` for smaller drill grids (`10–36 m`).
    *   `wavyArrowPath(from: Point, to: Point, via?: Point, amplitude?: number, wavelength?: number): string`: samples deterministic points along either a straight segment or quadratic Bézier curve (`via`), offsets alternate samples along the unit perpendicular normal vector with clamped density on tight curves, and leaves a short straight terminal segment so SVG arrowheads align cleanly with the end tangent.

##### 7. `src/engine/stateAt.ts` (Modify)

*   **Type / Scope**: Pure animation engine (zero DOM deps, `≥ 85%` branch coverage)
*   **Proposed Changes**: Generalize `stateAt(sequence: DiagramSequence, phaseIndex: number, progress: number): FrameState` while remaining structurally compatible with `Tactic`. Import `DEFAULT_BALL_OFFSET` from `src/model/diagram.ts`. Normalize singular `phase.ball` vs. `phase.balls` (`0..N` balls) into `FrameState.balls: Point[]` (preserving `FrameState.ball?: Point` as `balls[0]` for existing tactic callers). Support `team: "joker"` fallback angle (`90°`), deterministic facing when `balls.length === 0` (movement heading if moving, else team fallback) or `balls.length > 1` (`balls[0]` unless `{ ballIndex }` specified), and resolve `passArrow` and `dribbleArrow` annotations alongside `marking`, `gap`, and `runArrow`.

##### 8. `src/engine/playback.ts` (Modify)

*   **Type / Scope**: Reactive playback controller (SolidJS)
*   **Proposed Changes**: Narrow the input parameter type from `Tactic` to `{ phases: readonly { durationMs?: number; autoAdvanceDelayMs?: number }[] }` and import default timing constants from `src/model/diagram.ts` so both `TacticPlayerView` and multi-phase `DrillDetailView` reuse the exact same playback loop.

##### 9. `src/components/PitchCanvas.tsx` (Modify)

*   **Type / Scope**: SolidJS inline SVG renderer
*   **Proposed Changes**: Generalize `PitchCanvasProps` to accept `scene: DiagramScene` (keeping `tactic` compatibility or adapting `TacticPlayerView`) + `frame: () => FrameState` + optional `showGrid`. Generate a unique per-instance SVG `<defs>` ID prefix via SolidJS `createUniqueId()` so marker and shadow IDs never collide. Add arrowhead markers for `passArrow` (solid dark stroke), `runArrow` (dashed dark stroke), and `dribbleArrow` (wavy dark path via `wavyArrowPath`). Scale `BLEED`, stroke widths, player tokens, cones, and balls via `computeVisualScale(baseBox())`. Add static `equipment` rendering layer (marked rectangular zones with dynamic-width auto-derived dimension pill when `showDimensions: true` + optional corner cones, standalone colored cones, rotated mini-goals). Render `joker` players as amber/yellow `#facc15` circles with curved arms and dark `#0a0b0d` upright text. Render balls via `<For each={props.frame().balls}>` keeping `data-testid="ball"` on the first ball (`index === 0`) for backward compatibility with existing E2E tests.

##### 10. `src/components/TacticPlayerView.tsx` (Modify)

*   **Type / Scope**: SolidJS component
*   **Proposed Changes**: Update the `PitchCanvas` prop call site if renamed from `tactic` to `scene`, with zero visual or behavioral changes to player tactic playback.

##### 11. `tests/unit/stateAt.test.ts` (Modify)

*   **Type / Scope**: Vitest unit tests
*   **Proposed Changes**: Add deterministic unit tests for `isBoxInBox`, `computeVisualScale` (`68×105`, `68×56`, `20×15`, `10×10`), `wavyArrowPath` (straight, curved `via`, degenerate zero-length path), `stateAt` with `0` balls, `2+` simultaneous balls, `{ ballIndex }` facing, `joker` fallback angle, and `passArrow`/`dribbleArrow` resolution, keeping `geometry.ts` and `stateAt.ts` above `85%` branch coverage.

#### Phase 2B — Drill Schema, Lazy Drill Library, Skills Wiring, Pilot Drills & CI Guards

##### 12. `src/model/drill.ts` (Create)

*   **Type / Scope**: Runtime TypeScript model (`zod`-free)
*   **Proposed Changes**: Define runtime drill types and Finnish UI label maps: `DRILL_THEME_IDS` (`high-press`, `build-up`, `pocket-play`, `superiority`, `progression`, `finishing`, `defending`, `transitions`, `passing`, `warmup`), `DRILL_THEME_LABELS_FI`, `DRILL_CATEGORY_IDS` (`warmup`, `passing-circuit`, `rondo`, `positional`, `ssg`, `finishing`), `DRILL_CATEGORY_LABELS_FI`, `DrillStatus` (`"active" | "archived"`), `DrillSetup`, `DrillAbsenceVariation`, `DrillDiagram`, `Drill`, and `DrillCatalogEntry`.

##### 13. `src/schema/drill.ts` (Create)

*   **Type / Scope**: Dev-only Zod validation & privacy lint module
*   **Proposed Changes**: Define `DrillSchema`, `DrillCatalogEntrySchema`, and `validateDrillLibrary(drills, catalog): string[]`. Enforce:
    *   URL-safe `id` (`/^[a-z0-9-]+$/`), unique IDs, valid `supersededBy` references, and exact parity between `catalog` entries and full `drills`.
    *   Closed token label regex `/^(?:|[1-9]|1[01]|[A-H]|J|MV|GK)$/` on all drill players.
    *   `minPlayers <= idealPlayers <= maxPlayers`; `absenceVariations.min(1)` on all categories except `"warmup"`; non-empty phase `title` and `instruction` whenever `diagram.phases.length > 1`.
    *   Spatial bounds checks (`isPointInBox` / `isBoxInBox`) against `getPitchViewBox()` for all focus players, cones, zones, mini-goals, balls, and arrows.
    *   Privacy leak scanner over drill titles, IDs, objectives, coaching points, flow, setup, and variations rejecting calendar date patterns (`YYYY-MM-DD`, `DD.MM.YYYY`), clock times (`HH:MM`), email addresses, and phone numbers.

##### 14. `src/engine/drillFilter.ts` (Create)

*   **Type / Scope**: Pure catalog filter helper (zero DOM deps, `≥ 85%` branch coverage)
*   **Proposed Changes**: Export `filterDrillCatalog(entries: readonly DrillCatalogEntry[], filter: DrillFilterQuery): DrillCatalogEntry[]` filtering by optional `themeId`, optional `category`, optional numeric `playerCount` (`minPlayers <= N <= maxPlayers`), case-insensitive `searchText` (matching `title` and `objective`), and `includeArchived` (default `false`).

##### 15. `src/data/drills/catalog.ts` (Create)

*   **Type / Scope**: Compact Drill Catalog metadata index
*   **Proposed Changes**: Export `DRILL_CATALOG: readonly DrillCatalogEntry[]` and `DRILL_CATALOG_BY_ID` containing only compact metadata (~250 B/drill: `id`, `title`, `status`, `themeId`, `category`, `minPlayers`, `idealPlayers`, `maxPlayers`, `dimensionsLabel`, `isAnimated`, `objective`). Consumed both by `DrillLibraryView` and by Track 1 `plan-training` / `create-drill` skills.

##### 16. `src/data/drills/loadDrill.ts` (Create)

*   **Type / Scope**: Theme-grouped lazy loader (TypeScript)
*   **Proposed Changes**: Export `loadDrillById(id: string): Promise<Drill | undefined>` using `DRILL_CATALOG_BY_ID[id]` to look up `themeId` and dynamically `import()` only the matching theme barrel (`./themes/<themeId>.ts`), ensuring bounded Vite chunk count and zero eager loading on player routes.

##### 17. Pilot Canonical Drills & Theme Barrels (`src/data/drills/...`) (Create)

*   **Type / Scope**: Typed Drill data modules (4 pilot drills + 4 theme barrels)
*   **Proposed Changes**: Author 4 canonical, club-agnostic Finnish pilot drills exercising every schema and rendering capability:
    *   `src/data/drills/warmup/cone-activation-pairs.ts` + `src/data/drills/themes/warmup.ts`: 1-phase static `0`-ball warmup with colored cones and dimension markings (verifies optional `absenceVariations` on `"warmup"`).
    *   `src/data/drills/pocket-play/rondo-4v4-plus-4.ts` + `src/data/drills/themes/pocket-play.ts`: 1-phase static `4v4+4` rondo with marked rectangular zone (`showDimensions: true`, corner cones), 3rd `joker` team, pass arrows, and required absence variations.
    *   `src/data/drills/transitions/ssg-5v3-plus-jokers.ts` + `src/data/drills/themes/transitions.ts`: 2-phase transition small-sided game with central zone, mini-goals/goals, wide jokers, pass/run arrows, and required absence variations.
    *   `src/data/drills/passing/passing-circuit-diamond-double.ts` + `src/data/drills/themes/passing.ts`: multi-phase, `2`-ball simultaneous passing circuit with colored cones, station labels (`A`–`F`), solid pass arrows, dashed run arrows, curved Bézier wavy dribble arrow, and required absence variations.

##### 18. `src/router.ts` (Modify)

*   **Type / Scope**: Hash router (SolidJS)
*   **Proposed Changes**: Extend `Route` union with `{ kind: "drills" }` (`#/drills`) and `{ kind: "drill"; id: string }` (`#/drills/<slug>`). Add `navigateToDrills()` and `navigateToDrill(id)`. Parse `#/drills/<id>` purely from the URL slug without importing drill data modules so `router.ts` adds `0 KB` of drill payload to the main player bundle.

##### 19. `src/components/DrillLibraryView.tsx` (Create)

*   **Type / Scope**: Lazy-loaded SolidJS component
*   **Proposed Changes**: Render the mobile-first Drill Library browse screen at `#/drills`: compact header, one-handed filter bar (theme selector, category selector, numeric headcount input, keyword search, `"Näytä arkistoidut"` toggle), result count, and scannable cards showing title, Finnish theme/category badges, `dimensionsLabel`, `min–max pel.`, and an `"Animoitu"` pill when `isAnimated` is true (no inline SVG thumbnails).

##### 20. `src/components/DrillDetailView.tsx` (Create)

*   **Type / Scope**: Lazy-loaded SolidJS component
*   **Proposed Changes**: Load the requested drill via `createResource(() => props.drillId, loadDrillById)`, rendering loading state, `DrillNotFoundView` when undefined, or the vertically scrollable pitch-side Drill Card in strict Decision 3/3 Option C order:
    1.  Compact header (`Harjoitteet` Back → `#/drills`, Title, Theme + Category badges, quick `dimensionsLabel · min–max pel.` chips, `"Arkistoitu"` banner with link to `supersededBy` if archived, `?` legend toggle explaining solid pass / dashed run / wavy dribble / yellow joker).
    2.  `PitchCanvas` diagram slot (1-phase static hides `CalloutBand` and `PlaybackControls`; multi-phase renders compact step/play controls + phase cue + expand button opening a full-screen `100dvh` overlay reusing `PitchCanvas` + `CalloutBand` + `PlaybackControls`, plus dev-only `DevCoordGrid` toggle).
    3.  `Opetettavat avainasiat ja oppimistavoite` (`objective` + `coachingPoints`).
    4.  `Harjoitteen kulku` (numbered `flow` steps).
    5.  `Järjestelyt ja välineet` (`setup` dimensions, `min / ihanne / max` players, duration, equipment list).
    6.  `Poissaolot ja pelaajamäärävariaatiot` (`absenceVariations`) and `Progressiot` (`progressions`).

##### 21. `src/components/DrillNotFoundView.tsx` (Create)

*   **Type / Scope**: Lazy-loaded SolidJS component
*   **Proposed Changes**: Display a clear Finnish not-found message showing the requested drill ID and a primary button navigating to `#/drills` (never redirecting silently to player `#/`).

##### 22. `src/App.tsx` (Modify)

*   **Type / Scope**: Root SolidJS app router shell
*   **Proposed Changes**: Lazily import `DrillLibraryView` and `DrillDetailView` via SolidJS `lazy()` and mount them inside `<Suspense>` matches for `{ kind: "drills" }` and `{ kind: "drill" }`. Keep `ThemeListView` (`#/`) completely untouched (zero drill links) and ensure `seenStore.markSeen` runs only on tactic routes.

##### 23. `src/styles/app.css` (Modify)

*   **Type / Scope**: Application stylesheet (CSS)
*   **Proposed Changes**: Add dedicated classes for scrollable drill cards, filter controls, quick spec chips, symbol legend popover, archived notice banner, absence variation cards, and the full-screen multi-phase diagram overlay while preserving existing `100dvh` tactic player styles untouched.

##### 24. `.agents/skills/create-drill/SKILL.md` (Create)

*   **Type / Scope**: AI drill-authoring skill (Markdown)
*   **Proposed Changes**: Create a guided workflow mirroring `create-tactic`: (1) load `game-principles` and `football-dictionary`, (2) search `src/data/drills/catalog.ts` first and propose extending an existing canonical drill with a variation/progression before creating a new entry, (3) author the typed drill module + theme barrel + catalog entry using canonical Finnish terms and closed label allowlist, (4) verify zero private club/schedule/player leaks, and (5) run `npm run typecheck && npm test`.

##### 25. `AGENTS.md` (Modify)

*   **Type / Scope**: Repository developer & agent guide (Markdown)
*   **Proposed Changes**: Document the `src/model/` (`zod`-free) vs. `src/schema/` (dev-only) boundary, the closed drill token-label allowlist, the local-only `context/` boundary for Track 1 coaching plans, and the "Adding a New Drill" step-by-step checklist.

##### 26. `vitest.config.ts` (Modify)

*   **Type / Scope**: Vitest test & coverage configuration
*   **Proposed Changes**: Add `"src/engine/drillFilter.ts"` to `coverage.include` alongside `geometry.ts` and `stateAt.ts` under the existing `branches: 85` threshold.

##### 27. `tests/unit/drills.validation.test.ts` (Create)

*   **Type / Scope**: Vitest schema, privacy & filter unit tests
*   **Proposed Changes**: Import all theme drill modules and `DRILL_CATALOG`, assert `validateDrillLibrary()` returns zero errors, test `filterDrillCatalog()` across theme/category/playerCount/searchText/includeArchived branches, and add negative fixtures verifying `DrillSchema` rejects real names/disallowed labels, calendar dates/clock times/emails/phones, out-of-bounds cones/zones/mini-goals, missing `absenceVariations` on non-warmup drills, and catalog-vs-drill mismatches.

##### 28. `tests/e2e/smoke.spec.ts` (Modify)

*   **Type / Scope**: Playwright mobile E2E suite (`375×667`)
*   **Proposed Changes**: Preserve all existing player-playbook assertions and add mobile E2E tests covering: (a) player `#/` shows zero drill links, (b) `#/drills` filters by theme, player count, keyword, and archived toggle, (c) 1-phase static drill renders `PitchCanvas` without playback controls, (d) multi-phase multi-ball drill steps through phases and opens/closes the fullscreen overlay cleanly, (e) archived direct link renders the drill with `"Arkistoitu"` banner, and (f) unknown `#/drills/nonexistent-drill` renders `DrillNotFoundView` with a working link to `#/drills`.

##### 29. `.github/workflows/deploy.yml` (Modify)

*   **Type / Scope**: GitHub Actions CI & Pages deployment workflow
*   **Proposed Changes**: Extend the post-build verification step to: (1) print main-bundle vs. total `dist/` byte breakdown, (2) emit a GitHub Actions warning if uncompressed `dist/` exceeds `1572864` bytes (`1.5 MB`) while keeping the hard failure at `2097152` bytes (`2 MB`), and (3) assert that no emitted JS file under `dist/assets/` bundles `zod` (failing the build if found).

### Verification Plan

*   **Typechecking**: `npm run typecheck` (`tsc --noEmit`) must pass with zero errors across both player and drill modules.
*   **Unit, Schema, Privacy & Coverage Tests**: `npm test` (`vitest run --coverage`) must pass all existing tactic tests plus new diagram engine, `drillFilter`, `DrillSchema`, catalog-parity, and privacy leak-guard tests, maintaining `≥ 85%` branch coverage on `src/engine/geometry.ts`, `src/engine/stateAt.ts`, and `src/engine/drillFilter.ts`.
*   **Production Build & Bundle Guard**: `npm run build` must produce uncompressed `dist/` under `2 MB` (`2097152` bytes), keep the main player entry chunk free of Drill Library code (verified via Vite build manifest / chunk inspection), and contain zero `zod` code in `dist/assets/`.
*   **Mobile E2E Smoke Tests**: `npm run test:e2e` (`playwright test` at `375×667`) must pass all existing player flows and the new `#/drills` browse/filter, 1-phase static drill, multi-phase multi-ball drill + fullscreen overlay, archived direct-link, and drill-not-found flows.
*   **Track 1 Skill Dry-Run Verification (Manual)**: Run `plan-training` against a local draft plan in gitignored `context/` to verify `game-principles` gap detection, progressive weekly cues, accurate `#/drills/<id>` links from `catalog.ts`, unpushed-drill warnings, and `git status` remaining completely clean of private files.

--------------------------------------------------------------------------------

*Drafted with EGM*
