# AGENTS.md — Pelikirja

Instructions for AI agents and developers working on the `pelikirja` repository.

## Project Overview

* **Purpose:** A public, portrait-first mobile football playbook for 15-year-old players. Published as a static site to GitHub Pages at `/pelikirja/`.
* **Stack:** Vite + SolidJS + TypeScript + inline SVG. No backend, no authentication, no analytics, no Service Worker (v1).
* **Architecture Document:** See `docs/designs/playbook.md` for detailed rationale and contracts.

## Critical Rules for Agents

1. **Small, frequent commits (rollback safety):**
   * Always make a small, logical commit after each completed change, new tactic, or phase.
   * Keep the working tree clean and do not bundle unrelated changes into the same commit so any individual change can be easily reverted (`git revert`).
   * Run checks before every commit (`npm run typecheck && npm test`).

2. **Minor privacy in a public repository (strict):**
   * Both the repository and the GitHub Pages site are public.
   * **Never** write players' real names, mappings of personal jersey numbers to names, or exact match/training schedules in code, tactic data, or commit messages.
   * `PlayerEntity.label` must only contain traditional position numbers `"1"`–`"11"` (`/^(?:[1-9]|1[01])$/`).

3. **No secrets in the repository (strict):**
   * **Never** commit any secrets (API keys, tokens, passwords, private keys, `.env` files, etc.) at any point — not in code, configuration, tests, or commit messages.
   * Review modified files before every commit to ensure no secrets are left behind.

4. **No `zod` in the browser bundle:**
   * `zod` is a `devDependencies` package. In browser code, use **only `import type`** imports from `src/schema/tactic.ts`.
   * Keep the production bundle (`dist/`) small (hard limit `< 2 MB`, no video or heavy bitmap assets).

5. **Unified metric coordinate system (`68 m × 105 m`):**
   * `x ∈ [0, 68]` (left to right), `y ∈ [0, 105]` (top to bottom). The home team always attacks upward toward `y = 0`.
   * Pitch modes (`full`, `half` + `halfSide: "attack" | "defend"`, `plain` + optional `cameraBox`) are pure camera crops (`getPitchViewBox`).
   * `stateAt.ts` and `geometry.ts` are pure functions with zero DOM dependencies (keep branch coverage ≥ 85%).

6. **SolidJS reactivity and GitHub Pages subpath:**
   * Do not destructure component props (`const { foo } = props` breaks reactivity).
   * `PitchCanvas.tsx` iterates over the static `props.tactic.players` array and reads positions reactively via `props.frame().players[player.id]`.
   * `vite.config.ts` uses `base: "/pelikirja/"` and `router.ts` uses hash routing (`#/`, `#/tactic/<id>`).

7. **Team game principles & football dictionary (always apply to football thinking and terminology):**
   * Whenever brainstorming, analyzing, designing, or editing any tactic, drill, or football concept, always read and apply `.agents/skills/game-principles/SKILL.md` (superiority concepts, third man & pocket play, progression, scoring, defending, and transitions).
   * Whenever translating football terms or writing player-facing texts (Finnish, English, or future languages), always read and apply `.agents/skills/football-dictionary/SKILL.md`.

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

## Deployment and Rollback

* Pushing to `main` runs `.github/workflows/deploy.yml` and publishes `dist/` to GitHub Pages.
* Roll back a faulty change with `git revert <commit>` and push to `main` (HTTP cache updates in ~10 minutes).
* If personal data or secrets accidentally enter public history, immediately revoke any leaked secrets and rewrite history with `git filter-repo`.
