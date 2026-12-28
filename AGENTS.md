# AGENTS.md — Pelikirja

Instructions for AI agents and developers working on the `pelikirja` repository.

## Project Overview

* **Purpose:** A public, portrait-first mobile football playbook for 15-year-old players (`#/`), plus a route-isolated, lazy-loaded coach Drill Library (`#/drills`, `#/drills/<id>`). Published as a static site to GitHub Pages at `/pelikirja/`.
* **Stack:** Vite + SolidJS + TypeScript + inline SVG. No backend, no authentication, no analytics, no Service Worker (v1).
* **Architecture Documents:** See `docs/designs/playbook.md` and `docs/designs/coaching-skills-and-drill-library.md` for detailed rationale and contracts.

## Critical Rules for Agents

1. **Small, frequent commits (rollback safety):**
   * Always make a small, logical commit after each completed change, new tactic, drill, or phase.
   * Keep the working tree clean and do not bundle unrelated changes into the same commit so any individual change can be easily reverted (`git revert`).
   * Run checks before every commit (`npm run typecheck && npm test`).

2. **Minor privacy & local planning boundary (strict):**
   * Both the repository and the GitHub Pages site are public.
   * **Never** write players' real names, mappings of personal jersey numbers to names, club/venue names, or exact match/training dates/schedules in code, tactic/drill data, or commit messages.
   * Private season and period plans belong **only** outside tracked git paths (such as the gitignored `context/` folder) and are processed locally via the read-only `.agents/skills/plan-training/SKILL.md` workflow.
   * Match tactics (`src/schema/tactic.ts`): `PlayerEntity.label` must only contain traditional position numbers `"1"`–`"11"` (`/^(?:[1-9]|1[01])$/`).
   * Drills (`src/schema/drill.ts`): `DrillPlayerEntity.label` must match the closed non-identifying allowlist (`/^(?:|[1-9]|1[01]|[A-H]|J|MV|GK)$/`), and automated privacy leak-pattern checks run in Vitest.

3. **No secrets in the repository (strict):**
   * **Never** commit any secrets (API keys, tokens, passwords, private keys, `.env` files, etc.) at any point — not in code, configuration, tests, or commit messages.
   * Review modified files before every commit to ensure no secrets are left behind.

4. **No `zod` in the browser bundle & zero drill overhead on `#/`:**
   * `zod` is a `devDependencies` package. Shared diagram primitives (`src/schema/diagram.ts`), `src/schema/tactic.ts`, and `src/schema/drill.ts` are dev/test-only; in browser code, use **only `import type`** (`z.infer`) imports from `src/schema/*`.
   * Drill views and `src/data/drills/` must remain strictly behind route-level `lazy()` boundaries in `src/App.tsx` (zero links in `ThemeListView.tsx`, never imported in `src/router.ts`).
   * `vite.config.ts` enforces both rules on every `npm run build` via the `pelikirja-bundle-guard` Rollup plugin. Keep uncompressed `dist/` below `< 2 MB` (no video or heavy bitmap assets).

5. **Unified metric coordinate system (`68 m × 105 m`):**
   * `x ∈ [0, 68]` (left to right), `y ∈ [0, 105]` (top to bottom). The home team always attacks upward toward `y = 0`.
   * Pitch modes (`full`, `half` + `halfSide: "attack" | "defend"`, `plain` + optional `cameraBox`) are pure camera crops (`getPitchViewBox`).
   * `stateAt.ts` and `geometry.ts` are pure functions with zero DOM dependencies (keep branch coverage ≥ 85%).

6. **SolidJS reactivity and GitHub Pages subpath:**
   * Do not destructure component props (`const { foo } = props` breaks reactivity).
   * `PitchCanvas.tsx` iterates over the static `props.scene.players` array and reads positions reactively via `props.frame().players[player.id]`.
   * `vite.config.ts` uses `base: "/pelikirja/"` and `router.ts` uses hash routing (`#/`, `#/theme/<id>`, `#/tactic/<id>`, `#/drills`, `#/drills/<id>`).

7. **Team game principles & football dictionary (always apply to football thinking and terminology):**
   * Whenever brainstorming, analyzing, designing, or editing any tactic, drill, or football concept, always read and apply `.agents/skills/game-principles/SKILL.md` (superiority concepts, third man & pocket play, progression, scoring, defending, and transitions).
   * Whenever translating football terms or writing player- or coach-facing texts (Finnish, English, or future languages), always read and apply `.agents/skills/football-dictionary/SKILL.md`.

## Adding a New Tactic

1. Review `.agents/skills/game-principles/SKILL.md` and verify the tactic against the team's game principles checklist, and use canonical coaching terminology from `.agents/skills/football-dictionary/SKILL.md`.
2. Create `src/data/tactics/<id>.ts` using the `createFormation` helper (`src/data/formations.ts`) and `import type { Tactic } from "../../schema/tactic"`.
   * Use player IDs `home-1`..`home-11` and `away-1`..`away-11`.
   * Keep phase `title` ≤ 50 characters and `instruction` ≤ 160 characters (fixed-height `CalloutBand`).
   * Ensure focus players, the ball, and annotations (`marking`, `gap`, `runArrow`) stay within the active `viewBox`.
3. Register the tactic in `src/data/tactics/index.ts`.
4. Add the tactic `id` to an active theme in `src/data/themes.ts`.
5. Run checks and make a dedicated commit for the tactic:

```zsh
# macOS: raise the open file descriptor limit if needed
ulimit -n 10240

npm run typecheck
npm test
npm run build
npm run test:e2e
```

## Adding a New Drill

1. Follow `.agents/skills/create-drill/SKILL.md` (and apply `game-principles` + `football-dictionary`).
2. Inspect `src/data/drills/catalog.json` first — prefer adding an absence variation or progression to an existing canonical drill over creating a near-duplicate.
3. Create `src/data/drills/<themeId>/<id>.ts` using `import type { Drill } from "../../../schema/drill"`:
   * Keep the drill club-agnostic with zero names, venues, dates, or clock times.
   * Use only allowed token labels (`/^(?:|[1-9]|1[01]|[A-H]|J|MV|GK)$/`).
   * Include at least one `absenceVariations` entry for every category except `"warmup"`.
   * Ensure all players, equipment (cones, zones, rotated mini-goals), balls, and arrows stay inside the active `viewBox` and within schema caps.
4. Register the drill in `src/data/drills/index.ts` and regenerate the catalog:
   ```zsh
   npm run sync:drills
   ```
5. Run checks (`npm run typecheck && npm test && npm run build && npm run test:e2e`) and make a dedicated commit (`feat(drills): add <id>`).
6. Never delete or rename a published drill `id`; retire a drill by changing its `status` to `"archived"` and re-running `npm run sync:drills`.

## Deployment and Rollback

* Pushing to `main` runs `.github/workflows/deploy.yml` and publishes `dist/` to GitHub Pages.
* Roll back a faulty change with `git revert <commit>` and push to `main` (HTTP cache updates in ~10 minutes).
* If personal data or secrets accidentally enter public history, immediately revoke any leaked secrets and rewrite history with `git filter-repo`.
