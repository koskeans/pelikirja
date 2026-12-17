# Pelikirja — Mobile Football Tactic Animation App

*   **Author:** koskeans
*   **Status:** Proposed
*   **Date:** 2026-12-17

--------------------------------------------------------------------------------

## Overview

Pelikirja is a public mobile web application designed for 15-year-old football players and their coach. It is built for portrait screens and published as a static site on GitHub Pages. The app gathers the team's training block themes and match tactics in a permanent location that players can add to their phone's home screen. Each tactic is presented as a step-by-step animation where players, the ball, simple pitch annotations (marking and gap lines, plus dashed run-direction arrows), and coaching instructions advance in sync.

## The Problem

Teaching the team's playing style currently faces two bottlenecks:

1.  **Tactic videos get buried in chat streams:** When the coach shares match clips in the WhatsApp group, the videos quickly disappear under other messages. Players do not revisit them before training sessions or matches, forcing the coach to repeat the same tactical points on the touchline.
2.  **Finding the right example in match recordings is slow and unreliable:** A single match lasts 80 minutes, and scrubbing through footage to find the right sequence takes the coach 2–3 hours. Often the desired execution does not appear in the recording at all, and videos exported from off-the-shelf drawing tools lack step-by-step progression and synchronized mobile coaching text.

**Proposed Solution:** Build a static, code-driven (AI-assisted) mobile playbook on GitHub Pages. The coach defines each tactic as a phased data specification, and the app renders a portrait-readable, step-by-step animation with coaching instructions across three pitch modes (full 11v11 pitch, half pitch, and plain green background).

## Goals

*   **Permanent, discoverable playbook:** Players open the team's training block themes and tactics directly from their phone's home screen or browser without scrolling through WhatsApp chat history.
*   **Step-by-step tactic playback on portrait screens:** Each tactic advances phase by phase (manually via buttons or automatically after a configurable pause, default 2.5 s), while the coaching instruction stays visible in a fixed-height band without overlapping the pitch.
*   **Three pitch views from a single data model:** The same tactic model supports a full 11v11 pitch, a half pitch (attacking or defending half), and a plain green background without rewriting coordinates.
*   **Simple pitch annotations:** Alongside players and the ball, animations support player-bound marking and gap lines as well as dashed run-direction arrows.
*   **Fast, validated AI-assisted authoring:** The coach can add a new 2–4 phase tactic from a natural-language description with AI assistance in under 15 minutes, with test-time validation preventing invalid coordinates or IDs from being published.
*   **Minor privacy in a public repository:** Only traditional position numbers `"1"`–`"11"` are used on the pitch (see detailed technical constraints in *Non-Functional Requirements*).

## Non-Goals

*   **Visual editor (v1):** No drag-and-drop drawing editor is built for the coach; tactics are authored in code/data.
*   **Authentication and access control:** The app is intentionally public. Opponents are not blocked and no user accounts are created.
*   **Per-player tracking and analytics:** The app collects no view logs or user analytics and uses no backend server.
*   **Offline Service Worker caching (v1):** The first version is an installable web page (Web App Manifest + iOS icons) without a Service Worker cache layer, avoiding stale tactics getting stuck in iOS Safari.
*   **Static prerendering of WhatsApp preview cards (v1):** Individual tactics do not get prerendered Open Graph HTML pages in v1.
*   **Custom landscape layouts and match video embedding:** Portrait mode is the primary target, and heavy video files are not stored in the repository.

## Open Questions

*   All open architectural questions identified at this stage of design have been resolved (UI stack: Vite + SolidJS + TypeScript; animation engine: custom dependency-free `stateAt` interpolator).

## Critical User Journeys (CUJs)

### CUJ 1: Player reviews a training block tactic on their phone before a match

*   **Given:** A 15-year-old player received the playbook URL once in WhatsApp and added the page to their phone's home screen (iOS Safari or Android Chrome, portrait orientation).
*   **When:** The player opens Pelikirja from the home screen, selects the active training block theme (e.g., *High Press*), and opens the tactic *Front-Two Press*. The player steps from phase 1 to phase 3 using the Next button (or enables auto-advance) and slows playback to 0.5x if needed.
*   **Then:** The pitch, focus players (numbered `1`–`11`), ball, marking/gap lines, and dashed run arrows render crisply and unobstructed on the portrait screen. The coaching instruction updates in sync inside its fixed-height band on every phase without resizing the pitch or obscuring it.

### CUJ 2: Coach adds a new tactic with AI assistance and publishes it

*   **Given:** The coach has a local clone of the `pelikirja` repository and an existing formation helper (e.g., `home-4-4-2`).
*   **When:** The coach describes a new 3-phase tactic in natural language to an AI assistant, which creates a new tactic file (`src/data/tactics/<id>.ts`), registers it in `src/data/tactics/index.ts`, and adds it to the active training block theme (`src/data/themes.ts`). The coach verifies the animation in local preview and pushes the change to GitHub.
*   **Then:** The CI pipeline's typecheck, Vitest-based Zod schema validation, and Chromium smoke test verify there are no coordinate, player ID, or rendering errors. GitHub Actions publishes the updated site to GitHub Pages, and players see the new tactic without manual cache clearing once GitHub Pages' HTTP cache (~10 min) expires (in iOS home-screen mode, after reloading the page).

### CUJ 3: Player opens a direct tactic link on their phone

*   **Given:** The coach wants to highlight a single tactic and pastes a direct link (`#/tactic/<id>`) into the team chat.
*   **When:** A player taps the link on their phone.
*   **Then:** The app opens from the GitHub Pages subpath (`/pelikirja/#/tactic/<id>`) without a 404 error directly into that tactic (or falls back to the home view `#/` if the ID is not found), and the player can return to the full theme menu with one tap.

## Technical Plan (Architecture)

The application is built as a static Single-Page Application (SPA) with **Vite + SolidJS + TypeScript**, deployed via GitHub Actions to GitHub Pages at `/pelikirja/`. The core architectural principle is a strict separation between **declarative tactic data**, a **pure deterministic animation engine**, and a **SolidJS-based SVG renderer**.

```text
+-----------------------+     +------------------------+
| Formation Helpers     |     | Tactic Modules (.ts)   |
| (home-4-4-2, ...)     |---->| (Tactic + Phases)      |
+-----------------------+     +-----------+------------+
                                          |
                     [CI / Vitest: TypeScript + Zod]
                                          |
                                          v
                              +-----------+------------+
                              | Playbook Registry &    |
                              | Themes (Playlists)     |
                              +-----------+------------+
                                          |
                                          v
  +-----------------------+   +-----------+------------+
  | Playback Controller   |-->| Pure Engine:           |
  | (SolidJS Signals +    |   | stateAt(tactic,        |
  |  rAF + Auto-Advance)  |   |   phaseIdx, progress)  |
  +-----------------------+   +-----------+------------+
                                          |
                    +---------------------+---------------------+
                    v                                           v
        +-----------+------------+                  +-----------+------------+
        | Inline SVG Pitch       |                  | Docked HTML UI         |
        | (68x105m viewBox:      |                  | - Top Bar              |
        |  full | half | plain)  |                  | - Fixed Callout Band   |
        | - Players & Ball       |                  | - Step/Play Controls   |
        | - Marking/Gap Lines    |                  +------------------------+
        | - Dashed Run Arrows    |
        +------------------------+
```

### 1. Unified Metric Coordinate System and Three Pitch Modes

All tactic data is defined in a single canonical metric coordinate system matching a full-size FIFA pitch in portrait orientation:
*   **Coordinate space:** `Point = { x: number; y: number }`, where `x ∈ [0, 68]` (left to right) and `y ∈ [0, 105]` (top to bottom).
*   **Attacking direction:** The home team always attacks upward toward the goal line at `y = 0`.
*   **`CameraBox`:** `{ x: number; y: number; width: number; height: number }` (in meters).
*   **Three pitch modes as pure camera crops (`getPitchViewBox(mode, halfSide?, cameraBox?): CameraBox`):**
    *   `full`: `{ x: 0, y: 0, width: 68, height: 105 }`, all pitch markings visible.
    *   `half`: `halfSide: "attack"` (default) → `{ x: 0, y: 0, width: 68, height: 56 }`; `halfSide: "defend"` → `{ x: 0, y: 49, width: 68, height: 56 }`. Half-pitch markings visible.
    *   `plain`: uses the tactic's optional `cameraBox` or defaults to `{ x: 0, y: 0, width: 68, height: 68 }`, and hides the pitch markings `<g>` layer (plain green background). `cameraBox` is ignored in `full` and `half` modes.

This lets formation helpers and player distances reuse the same metric values across all three views without aspect-ratio distortion across phone models.

### 2. Declarative Tactic Schema and Test-Time Zod Validation

Tactics are authored as typed TypeScript modules (`src/data/tactics/*.ts`) and explicitly registered in `src/data/tactics/index.ts`. Because all tactics are static compile-time modules with no untrusted runtime input, **`zod` is kept in `devDependencies`** and validation runs in Vitest / CI (never in the player's browser).

Core data types and exact defaults:
*   **`Tactic`:** `{ id: string; title: string; pitchMode: "full" | "half" | "plain"; halfSide?: "attack" | "defend"; cameraBox?: CameraBox; players: PlayerEntity[]; phases: Phase[] }`. (`title` max 50 chars.)
*   **Formation helpers (`src/data/formations.ts`):** Plain TypeScript functions (e.g., `createFormation("home-4-4-2", { overrides?, include?, exclude? }): PlayerEntity[]`) that directly return a resolved `PlayerEntity[]` array. No schema-level inheritance or registry merge layer is needed.
*   **`PlayerEntity`:** `{ id: string; team: "home" | "away"; label: string; start: Point; focus?: boolean }`. The Zod schema restricts `label` to traditional position numbers `"1"`–`"11"` (`/^(?:[1-9]|1[01])$/`), preventing real names from entering the public repository. Non-focus players are dimmed.
*   **`Phase`:**
    *   `id: string`, `title: string` (max 50 chars), `instruction: string` (max 160 chars).
    *   `durationMs?: number` (default `1800`), `autoAdvanceDelayMs?: number` (default `2500`).
    *   `moves: Record<string, { to: Point; via?: Point }>` (default easing `easeInOutQuad`). If a player is omitted in a phase (or `moves` is empty, e.g., phase 0 starting setup), the player holds their previous phase's position without unintentional jumps for `durationMs`.
    *   `ball: BallSpec` (required on every phase):
        *   `{ type: "attached"; playerId: string; offset?: Point }` (default `offset: { x: 0, y: -1.2 }`).
        *   `{ type: "inFlight"; from: Point | { playerId: string }; to: Point | { playerId: string }; via?: Point }`.
    *   `annotations?: AnnotationSpec[]`:
        *   `{ type: "marking"; fromPlayerId: string; toPlayerId: string }` — marking line between two players.
        *   `{ type: "gap"; playerAId: string; playerBId: string; label?: string }` — gap-closing line between two home players (`label` rendered at the midpoint).
        *   `{ type: "runArrow"; from: Point | { playerId: string }; to: Point; via?: Point }` — dashed line + arrowhead for run direction.
*   **Zod cross-references and `viewBox` bounds:** Validation verifies that (1) `phases.length >= 1`, (2) every referenced `playerId` exists in `tactic.players`, (3) all coordinates stay within pitch bounds `[0..68, 0..105]`, (4) focus players, the ball, and annotations stay within the tactic's active `viewBox`, and (5) every `ThemePlaylist.tacticIds` reference exists in `TACTICS_BY_ID` with no duplicate IDs.
*   **`ThemePlaylist` (`src/data/themes.ts`):** `{ id: string; title: string; status: "active" | "archived"; tacticIds: string[] }`. Tactics are standalone entities referenced by ID from themes, so reorganizing themes never breaks direct links.

### 3. Deterministic Animation Engine (`stateAt`) and SolidJS State Machine

Animation frames are computed by a pure function with zero DOM dependencies:
*   **`stateAt(tactic: Tactic, phaseIndex: number, progress: number): FrameState`:**
    *   `FrameState = { phaseIndex: number; progress: number; players: Record<string, { x: number; y: number; team: "home" | "away"; label: string; focus: boolean }>; ball: Point; annotations: ResolvedAnnotation[] }`, where `ResolvedAnnotation` returns either `{ type: "marking" | "gap"; from: Point; to: Point; label?: string }` or `{ type: "runArrow"; from: Point; to: Point; via?: Point }`.
    *   Out-of-range `phaseIndex` is clamped to `[0, phases.length - 1]` and `progress` to `[0, 1]`.
    *   `easeInOutQuad` is applied to `progress` before linear or quadratic Bézier interpolation (`via`).
    *   **Simultaneous movement timing rules:** `inFlight.from` and `runArrow.from` (when `{ playerId }`) resolve from the phase's start position (`progress = 0`); `inFlight.to` resolves from the phase's end position (`progress = 1`, i.e., a leading pass into the receiver's run); `attached` ball as well as `marking` and `gap` annotations track players' live interpolated positions at `progress`.
*   **SolidJS playback controller (`createPlaybackController`):**
    *   Initial state when opening a tactic: `phaseIndex = 0`, `progress = 0`, `isPlaying = false`, `autoAdvance = false`, `speed = 1`.
    *   Transition rules: `nextPhase()` advances to `phaseIndex + 1` (if not on the last phase), resets `progress = 0`, and starts playback (`isPlaying = true`); `prevPhase()` rewinds the current phase to `progress = 0` if `progress > 0.15`, otherwise moves to `phaseIndex - 1` (`progress = 0`); `togglePlay()` restarts the current phase from `0` if `progress === 1`. In auto-advance mode (`autoAdvance = true`), completing a phase waits `autoAdvanceDelayMs` before advancing to the next phase (stopping at the end of the final phase).
    *   `TacticPlayerView` is mounted inside `<Show when={tactic()} keyed>` so switching tactics automatically resets the state machine.
    *   `PitchCanvas.tsx` iterates over the static `tactic.players` array (`<For each={props.tactic.players}>`) and reads each player's coordinates reactively via `frame().players[player.id]`, ensuring SolidJS never recreates SVG nodes on every frame. The target frame rate is 60 fps on mid-range mobile devices (verified on target devices).

### 4. Portrait Layout and Isolated Dev-Mode Coordinate Helper

*   **Height budget (`100dvh`):** The view fills the mobile browser's dynamic viewport height (`100dvh`) while respecting iOS safe areas (`env(safe-area-inset-top)`, `env(safe-area-inset-bottom)`):
    1.  **Top bar:** Back to theme list, tactic title, phase counter (`Vaihe 2 / 3`), and in development mode (`import.meta.env.DEV`) the coordinate grid toggle button.
    2.  **SVG pitch area:** Flexible center region (`flex: 1; min-height: 0`) where the SVG scales centered without overlapping other UI.
    3.  **Fixed-height instruction band (`CalloutBand`):** Fixed height (`height: 6.5rem; overflow-y: auto`) so varying instruction lengths never cause the SVG pitch to resize between phases.
    4.  **Bottom controls (`PlaybackControls`):** Five bottom-docked buttons: Previous phase, Play/Pause, Next phase, Auto-advance toggle, and Speed (`0.5x` / `1x`).
*   **Isolated dev-mode coordinate helper (`src/components/DevCoordGrid.tsx`):** Rendered only when `import.meta.env.DEV` is true and toggled on from the top bar. Converts pointer position to metric coordinates via `svg.getScreenCTM().inverse()` (rounded to 1 decimal place) and copies `{ x: 34.0, y: 22.5 }` to the clipboard. Tree-shaken out of production builds.

### 5. Routing, Home Screen Installation, and GitHub Pages Deployment

*   **Subpath and routing:** Vite is configured with `base: "/pelikirja/"`. The app uses hash routing with two routes: `#/` (theme menu) and `#/tactic/<id>` (tactic player; unknown IDs fall back to `#/` without error).
*   **Home screen installation (no Service Worker in v1):** `public/manifest.webmanifest` defines `start_url: "/pelikirja/"`, `scope: "/pelikirja/"`, `display: "standalone"`, `orientation: "portrait"`, and `/pelikirja/icons/...` paths. `index.html` uses relative paths (`./manifest.webmanifest`, `./icons/apple-touch-icon.png`) and iOS/Android meta tags. No Service Worker is included in v1; updates take effect without manual cache clearing once GitHub Pages' HTTP cache (~10 min) expires.

## Alternatives Considered

### Alternative A: Hosting pre-recorded tactic videos or GIFs on a static site (no animation engine)

*   **Pros:** No custom animation engine or coordinate schema to build; simplest possible technical implementation.
*   **Cons:** Finding the right example in 80-minute match recordings takes 2–3 hours and the ideal sequence often does not exist. Plain videos and drawing-tool exports do not support step-by-step progression, synchronized instruction bands, or portrait adaptation.
*   **Reason for Rejection:** Rejected by author: scrubbing match videos is too slow and video does not provide step-by-step playback or synchronized portrait instructions.

### Alternative B: Open-source tactical boards (e.g., Fabric.js editors) or tracking formats (Kloppy / StatsBomb)

*   **Pros:** Ready-made pitch drawings or standardized sports data formats.
*   **Cons:** Open-source tactical boards are built around interactive drawing editors (out of scope for v1), and tracking formats target post-match analytics rather than compact playbooks.
*   **Reason for Rejection:** Rejected by author: introduces unnecessary editor or analytics complexity compared to a small purpose-built Zod schema and ~30-line SVG pitch.

### Alternative C: React / Preact or vanilla TypeScript without a UI library (instead of SolidJS)

*   **Pros:** React has the largest ecosystem and AI training data; vanilla TypeScript has zero framework dependencies.
*   **Cons:** React's runtime bundle is larger (~45 kB min+gzip) and 60 fps SVG animations require extra care to avoid re-renders. Vanilla TypeScript makes manual UI state management (menus, controls, dev grid) error-prone.
*   **Reason for Rejection:** Rejected by author: SolidJS was chosen for its small bundle size (~7 kB min+gzip) and direct signal-driven SVG updates without a virtual DOM.

### Alternative D: GSAP animation library or pure CSS / SVG SMIL (instead of `stateAt` interpolator)

*   **Pros:** GSAP provides built-in curved paths and slow motion; CSS/SMIL requires no custom animation code.
*   **Cons:** CSS/SMIL breaks synchronization across 22 players, the ball, slow motion, rewinding, and coaching text — especially in iOS Safari. GSAP adds licensing restrictions, extra bundle size, and imperative DOM mutation alongside SolidJS.
*   **Reason for Rejection:** Rejected by author: a dependency-free `stateAt` function is simple (~120–150 lines), unit-testable without a browser, and integrates cleanly with SolidJS signals.

### Alternative E: HTML5 Canvas instead of inline SVG

*   **Pros:** High performance for thousands of moving particles.
*   **Cons:** Requires manual Retina DPI scaling, more complex text/arrow rendering, and makes automated DOM/SVG smoke testing harder.
*   **Reason for Rejection:** Rejected by author: for ~22 players and pitch annotations, inline SVG stays razor-sharp on Retina screens and supports all three pitch modes directly via `viewBox`.

### Alternative F: Full offline Service Worker PWA and statically prerendered WhatsApp link cards (in v1)

*   **Pros:** Works completely offline and displays per-tactic preview cards in WhatsApp.
*   **Cons:** GitHub Pages' 10-minute cache combined with iOS Safari home-screen PWA update delays risks players seeing stale tactics on match day. SSG prerendering per tactic increases build pipeline complexity.
*   **Reason for Rejection:** Rejected by author: v1 stays an installable web page without a Service Worker and with simple hash routing; offline caching and link preview cards will be evaluated after real-world usage.

--------------------------------------------------------------------------------

## Non-Functional Requirements

*   **Privacy (minors in a public repository):** The repository and site are public. The Zod schema restricts `PlayerEntity.label` to position numbers `"1"`–`"11"` (`/^(?:[1-9]|1[01])$/`). Real names, personal jersey number mappings, and exact match schedules are prohibited in code, tactic data, and commit messages.
*   **Performance and bundle size:** The entire production bundle (`dist/`) stays under 2 MB (`< 2097152` bytes; SolidJS + SVG vectors, `zod` as a devDependency only, no video or heavy bitmap assets). Target animation performance is 60 fps on mid-range mobile devices in portrait mode.
*   **Quality assurance without analytics (CI gate):** Every pull request and push to `main` automatically runs: (1) TypeScript typecheck, (2) Vitest unit and schema tests (Zod validation, cross-references, `viewBox` bounds, `stateAt` non-`NaN` checks across all tactics, ≥ 85% branch coverage on pure `geometry.ts` and `stateAt.ts`), (3) production build and `< 2 MB` size check, and (4) Playwright Chromium smoke tests on portrait viewports `390×844` and `375×667`.
*   **Deployment and rollback:** Deployment runs via GitHub Actions from `main` to GitHub Pages. Faulty changes are rolled back with `git revert` and re-deploying; the fixed version reaches players once GitHub Pages' HTTP cache (~10 min) expires (in iOS home-screen mode, after reloading).

## Risks & Mitigations

*   **Risk 1: Weak or missing network connectivity at the pitch (no Service Worker in v1).**
    *   *Mitigation:* Pelikirja is primarily intended for review at home or in transit before sessions. If offline when opened, the browser's standard error indicates the connection issue; if pitch-side offline access proves necessary, v2 will add `vite-plugin-pwa` with a `network-first` strategy.
*   **Risk 2: Stale or broken direct link (`#/tactic/<id>`).**
    *   *Mitigation:* The router checks the ID against `TACTICS_BY_ID` and falls back to the home view `#/` without an error page. Tactic IDs are never renamed after publication.
*   **Risk 3: Semantic mistakes in AI-authored tactics (e.g., overlapping players or unclear instructions).**
    *   *Mitigation:* Zod automatically validates structure, IDs, text lengths, and active `viewBox` bounds, and the coach visually reviews every new tactic in local preview (`npm run dev`) before pushing.
*   **Risk 4: Growth in tactic count over multiple seasons.**
    *   *Mitigation:* Each tactic module is ~1–2 kB of text, so 50 tactics easily stay under 200 kB. If the count exceeds ~50 tactics, dynamic module loading (`import()`) can be introduced.
*   **Risk 5: Accidental commit of a minor's name to the public repository.**
    *   *Mitigation:* The Zod regex blocks names in `PlayerEntity.label` in CI. If personal data enters another field or a commit message, history is rewritten with `git filter-repo` and force-pushed (`git revert` is insufficient because it leaves the original commit in history).

## Future Improvements

*   **Offline Service Worker (`vite-plugin-pwa`):** Added only if real pitch-side connectivity gaps arise; implemented with a `network-first` strategy and a visible refresh button.
*   **WhatsApp preview cards (SSG):** If sharing direct tactic links becomes the primary way to guide players, add static HTML prerendering with per-tactic Open Graph metadata.
*   **Browser-based coordinate editor (v2):** If code-based and AI-assisted authoring later feels limiting, the same declarative data model allows building a drag-and-drop editor on top without modifying existing tactics.

--------------------------------------------------------------------------------

## Detailed Implementation Plan

Implementation is split into five sequential phases in an empty `pelikirja` repository. At the end of each phase, the codebase compiles and passes its checkpoint.

### Phase 1: Project Scaffolding and Configuration

#### 1. `package.json` & `package-lock.json` (Create)
*   **Type / Scope:** Project configuration and lockfile
*   **Proposed Changes:** Sets `"type": "module"`, `solid-js` as the sole production dependency, and `zod`, `vite`, `vite-plugin-solid`, `typescript`, `vitest`, `@vitest/coverage-v8`, and `@playwright/test` as devDependencies. Defines scripts: `"dev": "vite"`, `"build": "vite build"`, `"preview": "vite preview"`, `"typecheck": "tsc --noEmit"`, `"test": "vitest run --coverage"`, `"test:e2e": "playwright test"`. `package-lock.json` pins versions for `npm ci`.

#### 2. `tsconfig.json` & `.gitignore` (Create)
*   **Type / Scope:** TypeScript configuration and git ignore rules
*   **Proposed Changes:** `tsconfig.json` sets `target: "ES2022"`, `module: "ESNext"`, `moduleResolution: "bundler"`, `strict: true`, `noEmit: true`, `jsx: "preserve"`, `jsxImportSource: "solid-js"`, `types: ["vite/client"]` (so `import.meta.env.DEV` compiles under `tsc --noEmit`), and `include: ["src", "tests", "vite.config.ts", "vitest.config.ts"]` (so `tsc --noEmit` finds inputs as early as Phase 1). `.gitignore` excludes `node_modules/`, `dist/`, `coverage/`, `playwright-report/`, and `test-results/`.

#### 3. `vite.config.ts` (Create)
*   **Type / Scope:** Build configuration
*   **Proposed Changes:** Enables `vite-plugin-solid` and locks `base: "/pelikirja/"` so all static assets load under the GitHub Pages subpath.

#### 4. `vitest.config.ts` (Create)
*   **Type / Scope:** Unit test and coverage configuration
*   **Proposed Changes:** Runs `tests/unit/**/*.test.ts` in Node and configures `coverage: { provider: "v8", include: ["src/engine/geometry.ts", "src/engine/stateAt.ts"], thresholds: { branches: 85 } }`.

#### 5. `index.html`, `public/manifest.webmanifest`, `public/icons/icon-192.png`, `public/icons/icon-512.png`, `public/icons/apple-touch-icon.png` (Create)
*   **Type / Scope:** HTML shell, web app manifest, and static icons
*   **Proposed Changes:** `index.html` includes `viewport-fit=cover`, `<link rel="manifest" href="./manifest.webmanifest">`, `<link rel="apple-touch-icon" href="./icons/apple-touch-icon.png">`, `mobile-web-app-capable`, `apple-mobile-web-app-capable`, `apple-mobile-web-app-status-bar-style`, `#root` mount point, and `<script type="module" src="/src/main.tsx"></script>`. `manifest.webmanifest` uses `/pelikirja/`-prefixed `start_url`, `scope`, and icon paths (`icon-192.png` 192×192, `icon-512.png` 512×512). `apple-touch-icon.png` is 180×180; all three PNG icons are generated by a temporary dependency-free Node script and committed statically in `public/icons/`.

*   **Phase 1 Checkpoint:** `npm ci && npm run typecheck`

---

### Phase 2: Geometry, Schema, Formation Helpers, and Reference Tactic

#### 6. `src/engine/geometry.ts` (Create)
*   **Type / Scope:** Pure geometry and camera module
*   **Proposed Changes:** Implements `easeInOutQuad`, linear and quadratic Bézier interpolation, and `getPitchViewBox(mode, halfSide?, cameraBox?): CameraBox` (created before the schema so `src/schema/tactic.ts` shares the exact same `getPitchViewBox` implementation).

#### 7. `src/schema/tactic.ts` (Create)
*   **Type / Scope:** Types and Zod validation schemas (test-time only)
*   **Proposed Changes:** Exports TypeScript types and Zod schemas: `Point`, `CameraBox`, `PitchMode`, `PlayerEntity` (`start: Point`, `label` regex `/^(?:[1-9]|1[01])$/`), `MoveSpec`, `BallSpec` (`attached` with default offset `{ x: 0, y: -1.2 }` or `inFlight`), `AnnotationSpec` (`marking`, `gap`, `runArrow`), `Phase` (`title ≤ 50`, `instruction ≤ 160`, `durationMs` default `1800`, `autoAdvanceDelayMs` default `2500`), `Tactic` (`phases.length >= 1`), and `ThemePlaylist`. `superRefine` checks import `getPitchViewBox` from `src/engine/geometry.ts` and validate all `playerId` references, pitch bounds `[0..68, 0..105]`, and that focus players, the ball, and annotations remain within the active `viewBox`.

#### 8. `src/data/formations.ts` (Create)
*   **Type / Scope:** Formation helpers
*   **Proposed Changes:** Implements `createFormation(presetId, options)` (`home-4-4-2`, `away-4-4-2`) with position numbers `"1"`–`"11"` and IDs `home-1`..`home-11` / `away-1`..`away-11`, supporting `overrides?: Record<string, Partial<PlayerEntity>>`, `include?: string[]`, and `exclude?: string[]`.

#### 9. `src/data/tactics/front-two-press.ts`, `src/data/tactics/index.ts` & `src/data/themes.ts` (Create)
*   **Type / Scope:** Reference tactic, tactic registry, and theme playlists
*   **Proposed Changes:** `front-two-press.ts` defines a 3-phase `half` (`halfSide: "attack"`) reference tactic (*Kahden hyökkääjän prässi*) using `home-4-4-2` and `away-4-4-2` presets, focus players, `attached` → `inFlight` transition, `gap` and `marking` lines, and a dashed `runArrow`. `tactics/index.ts` explicitly imports tactic modules and exports `TACTICS_BY_ID` (without runtime `zod` calls). `themes.ts` defines the active training block theme referencing stable tactic IDs (`status: "active" | "archived"`).

*   **Phase 2 Checkpoint:** `npm run typecheck`

---

### Phase 3: Pure Animation Engine and Vitest Tests

#### 10. `src/engine/stateAt.ts` (Create)
*   **Type / Scope:** Pure deterministic animation engine
*   **Proposed Changes:** Implements `stateAt(tactic, phaseIndex, progress): FrameState` following the timing and clamping rules in *Technical Plan §3*.

#### 11. `tests/unit/stateAt.test.ts` & `tests/unit/tactics.validation.test.ts` (Create)
*   **Type / Scope:** Unit and schema tests (Vitest)
*   **Proposed Changes:** `stateAt.test.ts` tests linear/Bézier interpolation, multi-phase positions, empty `moves` phases, `attached`/`inFlight` ball timing (`progress = 0` vs `1`), annotation endpoints, clamping bounds, and `getPitchViewBox` modes (`full`, `half` attack/defend, `plain`). `tactics.validation.test.ts` runs Zod validation on all `TACTICS_BY_ID` tactics and `themes.ts` cross-references (reporting the failing tactic ID and Zod path), verifies `stateAt` never produces `NaN` on any tactic/phase (`progress = 0, 0.5, 1`), and tests Zod rejection cases (unknown `playerId`, invalid `label` such as a real name, `viewBox` overflow).

*   **Phase 3 Checkpoint:** `npm run typecheck && npm test`

---

### Phase 4: Router, SolidJS UI, and Styles

#### 12. `src/engine/playback.ts` (Create)
*   **Type / Scope:** SolidJS playback controller
*   **Proposed Changes:** Implements `createPlaybackController(tactic)`: signals (`phaseIndex`, `progress`, `isPlaying`, `autoAdvance`, `speed`), `requestAnimationFrame` loop, transition rules from *Technical Plan §3* (`nextPhase`, `prevPhase`, `togglePlay`), and delay timer cleanup (`onCleanup`).

#### 13. `src/router.ts` (Create)
*   **Type / Scope:** Hash router
*   **Proposed Changes:** Listens to `hashchange` and parses `""` / `"#/"` and `"#/tactic/<id>"` into a reactive signal; unknown IDs fall back to `#/` without error.

#### 14. `src/components/PitchCanvas.tsx` & `src/components/DevCoordGrid.tsx` (Create)
*   **Type / Scope:** Inline SVG pitch component and isolated dev-mode coordinate helper
*   **Proposed Changes:** `PitchCanvas.tsx` renders the metric SVG pitch (`data-testid="pitch-svg"`, 2 m visual outer margin around `viewBox` so touchline players are not clipped), arrowhead marker (`<defs><marker>`), annotations (`marking`, `gap` with midpoint label, dashed `runArrow`), players (`<For each={props.tactic.players}>` reading positions via `frame().players[p.id]`), and the ball. `DevCoordGrid.tsx` renders only when `import.meta.env.DEV` and toggled on; uses `svg.getScreenCTM().inverse()` and copies `{ x, y }` coordinates to the clipboard.

#### 15. `src/components/CalloutBand.tsx` & `src/components/PlaybackControls.tsx` (Create)
*   **Type / Scope:** Fixed-height instruction band and bottom playback bar
*   **Proposed Changes:** `CalloutBand.tsx` displays the phase title, number, and instruction inside a fixed-height scrollable band (`data-testid="callout-band"`). `PlaybackControls.tsx` renders five bottom-docked buttons (with `data-testid` attributes): Previous, Play/Pause, Next, Auto-advance, and Speed (`0.5x` / `1x`).

#### 16. `src/components/ThemeListView.tsx` & `src/components/TacticPlayerView.tsx` (Create)
*   **Type / Scope:** Home view and tactic player view
*   **Proposed Changes:** `ThemeListView.tsx` lists active themes at the top and archived themes in a collapsible section; tactic cards open `#/tactic/<id>`. `TacticPlayerView.tsx` composes the top bar (including dev grid toggle), `PitchCanvas`, `CalloutBand`, and `PlaybackControls` in a `100dvh` layout.

#### 17. `src/App.tsx`, `src/main.tsx` & `src/styles/app.css` (Create)
*   **Type / Scope:** Root component, entrypoint, and portrait styles
*   **Proposed Changes:** Wires the hash router, `<Show when={activeTactic()} keyed>` mounting, SolidJS `ErrorBoundary` (with reload button), and `100dvh` + `env(safe-area-inset-*)` + fixed `6.5rem` callout band styling.

*   **Phase 4 Checkpoint:** `npm run typecheck && npm test && npm run build`

---

### Phase 5: Playwright E2E, CI/CD, and Documentation

#### 18. `playwright.config.ts` & `tests/e2e/smoke.spec.ts` (Create)
*   **Type / Scope:** Mobile smoke test (Playwright Chromium)
*   **Proposed Changes:** `playwright.config.ts` starts `npx vite preview --port 4173 --strictPort`, sets `webServer.url` and `use.baseURL` to `http://localhost:4173/pelikirja/`, and defines two portrait projects (`390×844` and `375×667`, Chromium). `smoke.spec.ts` opens the home view, navigates to the reference tactic, steps through phases (via `data-testid` selectors), and asserts zero console/page errors, no `NaN` values in SVG, no overlap between the pitch and callout band, and preserved minimum pitch height.

#### 19. `.github/workflows/deploy.yml` (Create)
*   **Type / Scope:** CI/CD workflow (GitHub Actions)
*   **Proposed Changes:** Triggers on PRs and pushes to `main` (Node 20). The `build-and-test` job runs `npm ci`, `npm run typecheck`, `npm test`, `npm run build`, checks that `dist/` < `2097152` bytes, installs Chromium (`npx playwright install --with-deps chromium`), runs `npm run test:e2e`, and on `main` pushes runs `actions/configure-pages` and `actions/upload-pages-artifact` (uploading `dist/`). A separate `deploy` job (`needs: build-and-test`, `if: github.ref == 'refs/heads/main' && github.event_name == 'push'`, `environment: github-pages`, permissions `contents: read`, `pages: write`, `id-token: write`, `concurrency` lock) runs `actions/deploy-pages`.

#### 20. `README.md` (Create)
*   **Type / Scope:** Project documentation
*   **Proposed Changes:** Documents local setup, AI-assisted tactic authoring (schema summary, `tactics/index.ts` and `themes.ts` registration, dev coordinate helper), public repository privacy rules (numbers `1`–`11` + `git filter-repo` guidance), and one-time GitHub Pages setup (Source: GitHub Actions).

*   **Phase 5 Checkpoint:** `npm run typecheck && npm test && npm run build && npm run test:e2e`

### Verification Plan

*   **Compilation/Build & Size Gate:** `npm run typecheck && npm run build` and `dist/` size `< 2097152` bytes.
*   **Schema Validation & Unit Tests:** `npm test` (Vitest; all tactics and theme references pass Zod schema and `stateAt` non-`NaN` checks; branch coverage ≥ 85% for pure `geometry.ts` and `stateAt.ts`).
*   **E2E/Smoke Tests:** `npm run test:e2e` (Playwright Chromium on portrait viewports `390×844` and `375×667`; zero console errors, no `NaN` values in SVG, no overlap between pitch and callout band).
*   **Manual Mobile Verification:** Verify the GitHub Pages deployment on real iOS Safari and Android Chrome phones added to the home screen (no clipped or overlapping text/buttons, safe areas and phase stepping work properly).

--------------------------------------------------------------------------------

<!-- Provenance: Indicates initial structural drafting via EGM. -->

*Drafted with EGM*
