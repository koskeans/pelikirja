# Pelikirja

A public, portrait-first mobile football playbook web app (Vite + SolidJS + TypeScript + inline SVG). Published as a static site to GitHub Pages at `/pelikirja/`.

## Local Development

```zsh
# macOS: raise the open file descriptor limit if needed
ulimit -n 10240

npm ci
npm run dev
```

Open `http://localhost:5173/pelikirja/` in your browser. In development mode, the top bar includes a **Grid** toggle to overlay the metric coordinate grid (`68 m × 105 m`) and copy clicked coordinates to the clipboard.

## Verification Commands

```zsh
npm run typecheck   # TypeScript typecheck
npm test            # Vitest + Zod schema validation + coverage (>= 85%)
npm run build       # Production build to dist/
npm run test:e2e    # Playwright smoke tests on mobile portrait viewports (390x844, 375x667)
```

## Adding a New Tactic (AI-Assisted)

1. Create a new file under `src/data/tactics/<id>.ts` using the `createFormation` helper (`src/data/formations.ts`) and the `Tactic` type (`src/schema/tactic.ts`).
   * Coordinates in meters: `x ∈ [0, 68]`, `y ∈ [0, 105]`, home team attacks upward (`y = 0`).
   * Pitch modes: `"full"`, `"half"` (`halfSide: "attack" | "defend"`), or `"plain"` (optional `cameraBox`).
   * Player IDs (`id`): `home-1`..`home-11`, `away-1`..`away-11`.
   * Per-phase annotations: `marking` (marking line), `gap` (closing a gap), `runArrow` (dashed line + arrowhead).
2. Register the tactic in `src/data/tactics/index.ts`.
3. Add the tactic `id` to an active theme in `src/data/themes.ts`.
4. Run `npm run typecheck && npm test` and review the animation locally (`npm run dev`) before pushing.

## Privacy in a Public Repository

This repository is public. **Never commit minor players' real names, mappings of personal jersey numbers to names, or exact match schedules to code, tactics, or commit messages.**

* The Zod schema enforces that `PlayerEntity.label` only uses traditional position numbers `"1"`–`"11"` (`/^(?:[1-9]|1[01])$/`).
* If personal data accidentally enters git history, `git revert` alone does not remove it from history — rewrite history with `git filter-repo` and force-push.

## GitHub Pages Deployment

1. Enable once in repository settings: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Pushing to `main` runs the `.github/workflows/deploy.yml` pipeline (typecheck, unit & schema tests, `< 2 MB` size check, Playwright E2E) and publishes the site to `https://<user>.github.io/pelikirja/`.
