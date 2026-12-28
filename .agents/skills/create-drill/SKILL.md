---
name: create-drill
description: >-
  Guided conversational workflow for authoring curated, club-agnostic football
  training drills in Pelikirja's public Drill Library (src/data/drills/). Use
  when the user asks to create, design, draw, or add a training drill, warmup,
  rondo, passing circuit, positional game, or small-sided game to the library.
---

# Create Pelikirja Drill (Guided Workflow)

Guide the coach step by step through designing and publishing a canonical, pitch-ready drill under `src/data/drills/`. Keep questions short and conversational (2–3 related questions max per turn) and reply in the user's language (usually Finnish).

Always load and apply:
- `../game-principles/SKILL.md` — verify every drill reinforces the team's tactical principles and flag any conflicts.
- `../football-dictionary/SKILL.md` and `../football-dictionary/references/glossary.md` — use canonical Finnish coaching terminology across all player- and coach-facing texts.

## Hard Constraints (Always Enforce)

- **Club-agnostic & minor privacy (strict):** Never write real player names, club/team names, venue names, calendar dates (`YYYY-MM-DD`, `DD.MM.YYYY`), 24-hour clock times (`18:00`), emails, or phone numbers anywhere in drill data, IDs, or commits.
- **Closed token-label allowlist:** `DrillPlayerEntity.label` may ONLY be blank (`""`), `"1"`–`"11"`, stations `"A"`–`"H"`, `"J"`, `"MV"`, or `"GK"` (`/^(?:|[1-9]|1[01]|[A-H]|J|MV|GK)$/`).
- **No `zod` in browser code:** Use `import type { Drill } from "../../../schema/drill"`.
- **ViewBox & entity caps:** Every drill player (regardless of `focus`), cone, zone, rotated mini-goal corner, ball, and annotation must stay inside the active `viewBox`. Stay within schema caps: max `4` balls/phase, `30` total cones (including `4` per zone with `cornerCones`), `8` zones, `12` mini-goals, `20` arrows/phase, and `1..10` phases.
- **Multi-phase CalloutBand limits:** When `diagram.phases.length > 1`, every phase requires `title` (1–50 chars) and `instruction` (1–160 chars). For 1-phase static setups (warmups, rondos, static SSGs), omit phase `title`/`instruction` so playback chrome stays hidden.
- **Mandatory absence adaptations:** `absenceVariations` must contain at least `1` entry for every category except `"warmup"`.
- **Immutable URL IDs:** Published drill IDs (`/^[a-z0-9-]+$/`) are permanent external links; never delete or rename an existing ID (retire with `status: "archived"`).

---

## Step 1: Mandatory Catalog Deduplication Check

**Before designing a new drill**, read `src/data/drills/catalog.json` and check existing drills matching the requested primary `themeId` or `secondaryThemes` and `category`:

1. Pelikirja targets a curated library of ~30–100 canonical drills rather than hundreds of near-duplicates.
2. If an existing canonical drill already covers the core structure (same setup/principles with a different player count, touch restriction, or rule tweak), **propose extending that existing drill** by adding a `variation` (`absenceVariations`) or `drill-progression` (`progressions`) instead of creating a new entry.
3. Only proceed to authoring a new drill file if the coach confirms this is a genuinely distinct canonical drill.

---

## Step 2: Goal, Taxonomy & Pitch-Side Structure

Ask concisely (if not already provided):
1. **Theme & category:** Primary `themeId` (from `src/data/drills/labels.ts`), up to 2 distinct `secondaryThemes`, and `category` (`warmup`, `passing-circuit`, `rondo`, `positional`, `ssg`, `finishing`).
2. **Learning objective & coaching key points:** What should players learn (`objective`, ≤ 220 chars) and what are the 2–6 concrete pitch-side cues (`coachingPoints`)?
3. **Setup & absences:** Field dimensions (`dimensionsLabel`), player counts (`minPlayers` / `idealPlayers` / `maxPlayers`), duration (`durationMin`), equipment, and how the drill adapts when 1–4 players are absent (`absenceVariations`).

---

## Step 3: Diagram Mode & Visual Storyboard

Decide with the coach whether the drill reads best as:
- **1-phase static setup** (default for warmups, rondos, and static SSGs): static zones (`showDimensions`, `cornerCones`), standalone cones, rotated mini-goals, players/jokers (`joker` renders amber `#f59e0b`), `0..N` balls, and clear `passArrow` / `runArrow` / `dribbleArrow` annotations.
- **Multi-phase sequence (2–10 phases)** (ideal for multi-step passing circuits or transition sequences): step-by-step movements, `0..4` simultaneous balls per phase, off-curve Bézier `via` for curved runs/passes/wavy dribbles, and concise `title` (≤ 50) + `instruction` (≤ 160) per phase.

Present a compact blueprint summary and ask the coach to confirm before writing code.

---

## Step 4: Implement, Sync Catalog & Validate

Once confirmed:
1. Create `src/data/drills/<themeId>/<kebab-case-id>.ts` using `import type { Drill } from "../../../schema/drill"`.
2. Export and register the drill in `src/data/drills/index.ts`.
3. Regenerate the catalog:
   ```zsh
   npm run sync:drills
   ```
4. Review the diff to confirm zero club names, venue names, dates, schedules, or real player names appear anywhere.
5. Run full validation:
   ```zsh
   npm run typecheck && npm test && npm run build
   ```
   Fix any schema, `viewBox`, catalog-parity, leak-pattern, or Rollup bundle-guard errors immediately.
6. Tell the coach the drill is ready to preview locally at `http://localhost:5173/pelikirja/#/drills/<id>` (reminding them of the dev-only **Grid** toggle to fine-tune coordinates).
7. Make a small, dedicated commit (`feat(drills): add <id>`).
