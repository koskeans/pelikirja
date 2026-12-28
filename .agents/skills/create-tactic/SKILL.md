---
name: create-tactic
description: >-
  Guided conversational workflow for authoring new player-facing football match
  tactics in Pelikirja (src/data/tactics/). Use when the user asks to create,
  design, or add a new match tactic, tactical scenario, or play to the player
  playbook.
---

# Create Pelikirja Tactic (Guided Workflow)

Guide the coach step by step through designing and implementing a validated player-facing match tactic under `src/data/tactics/`. Keep questions short and conversational — ask **one compact step at a time** (2–3 related questions max per turn) instead of dumping a long form. Always reply in the user's language (usually Finnish).

Before designing or reviewing any tactic, read `../game-principles/SKILL.md` and verify the scenario against the team's game principles checklist (superiority concepts, third man & pocket play, progression, scoring, defending, and transitions).

For all player-facing coaching terms and translations (Finnish, English, or other supported languages), read `../football-dictionary/SKILL.md` and use the canonical terms from `../football-dictionary/references/glossary.md`.

Before writing tactic coordinates, read [pitch-coords.md](./references/pitch-coords.md) for the exact metric pitch reference and `viewBox` bounds.

## Hard Constraints (Always Enforce)

- **Privacy:** Never write real player names, jersey-to-name mappings, or match schedules anywhere. `PlayerEntity.label` must strictly be `"1"`–`"11"` (`/^(?:[1-9]|1[01])$/`).
- **No `zod` in browser code:** Use `import type { Tactic } from "../../schema/tactic"`.
- **Fixed UI limits:** Tactic `title` ≤ 50 chars, each phase `title` ≤ 50 chars, each phase `instruction` ≤ 160 chars.
- **ViewBox discipline:** Every focus player's `start` / `move.to` / `move.via`, the `ball`, and all `annotations` must stay inside the active `viewBox`.
- **Icons & role:** `homeRole: "attack"` renders `home` as circles with curved arms and `away` as triangles with curved arms; `homeRole: "defend"` swaps them (`home` = defending triangles, `away` = attacking circles).

## Step 1: Goal, Theme & Team Role

Ask the coach:
1. **Tactic title & coaching objective:** What situation is being taught (e.g., build-up from the back, high press, wide overload)?
2. **Theme:** Which theme in `src/data/themes.ts` should this belong to (read `src/data/themes.ts` first so you can list existing themes or offer to create a new one)?
3. **Home team role (`homeRole`):** Is our team (`home`, blue, attacking upward toward `y = 0`) **attacking** (`"attack"`) or **defending / pressing** (`"defend"`)?

## Step 2: Format, Pitch View & Visible Players

Ask the coach:
1. **Game format & pitch view:**
   - Full pitch (`pitchMode: "full"`, `68 × 105 m`)
   - Half pitch (`pitchMode: "half"` + `halfSide: "attack"` or `"defend"`)
   - Small-sided / plain turf (`pitchMode: "plain"` + optional `cameraBox` in meters, e.g., `40 × 40 m`)
2. **Visible players:** How many players per team should appear (e.g., full 11v11, or only relevant lines such as 6v7 or 4v4)?
3. **Formation & focus players:** Which formation(s) (`home-4-2-3-1`, `home-4-4-2`, `away-4-4-2`, `away-4-3-3`, or add a new preset to `src/data/formations.ts` if needed) and which position numbers (`1`–`11`) are the **focus players** (`focus: true`, full brightness; others dimmed)?

## Step 3: Phase-by-Phase Storyboard (2–4 Phases)

Walk through the phases cleanly (either all at once if the coach gives a full description, or phase by phase):
For each phase, clarify or propose:
- **Ball:** `attached` to a player (with optional `offset`) or `inFlight` (`from` → `to`, optional `via` curve).
- **Player movements (`moves`):** Who moves, where (`to`), and straight vs. curved run (`via`).
- **Body orientation (`facing`):** Note any key body angles (e.g., curved press forcing wide, half-turn receiving) using degrees (`0°` = up, `90°` = right, `180°` = down, `270°` = left), `"ball"`, `{ playerId }`, or a target `{ x, y }`. Unspecified players default to moving direction or facing the ball.
- **Annotations:** `marking` (between two players), `gap` (line + optional short label between two teammates), `runArrow` (dashed arrow for key runs).
- **Coaching text:** Short phase `title` (≤ 50 chars) and actionable player-facing `instruction` (≤ 160 chars).

## Step 4: Confirm Blueprint Before Coding

Present a brief, scannable summary of the tactic (ID, title, theme, `pitchMode`/`halfSide`/`cameraBox`, `homeRole`, visible & focus players, and the 2–4 phases with coaching texts) and ask the coach to confirm or adjust before writing files.

## Step 5: Implement, Validate & Review

Once confirmed:
1. Create `src/data/tactics/<kebab-case-id>.ts` using `createFormation` from `../formations` (or custom `PlayerEntity[]` for small-sided tactical scenarios) and `import type { Tactic } from "../../schema/tactic"`.
2. Register the new tactic in `src/data/tactics/index.ts`.
3. Add its `id` to the chosen theme (or create the new theme) in `src/data/themes.ts`.
4. Run validation:
   ```zsh
   npm run typecheck && npm test
   ```
   Fix any Zod schema, `viewBox`, or text-length errors immediately.
5. Tell the coach the tactic is ready to preview locally (`npm run dev` — remind them of the top-bar **Grid** toggle if they want to tweak exact coordinates).
6. Make a dedicated, small commit for the new tactic (`feat(tactics): add <id>`).
