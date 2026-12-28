---
name: plan-training
description: >-
  Local, club-agnostic AI coaching workflow for auditing private season and
  period plans against team game principles, structuring progressive weekly
  steps with observable on-pitch cues, and assembling Finnish WhatsApp training
  session plans with verified Pelikirja drill links. Read-only on tracked
  repository files.
---

# Plan Training (Season Audit, Period Progression & WhatsApp Session Plans)

Use this skill locally to review private season/period plans (`kausisuunnitelma` / `jaksosuunnitelma`), design progressive weekly steps with observable on-pitch cues, and assemble pitch-ready Finnish WhatsApp training session plans (`harjoitussuunnitelma`).

Always reply in the coach's language (usually Finnish) using canonical coaching terminology from `../football-dictionary/SKILL.md` and `../football-dictionary/references/glossary.md`.

Always read and apply `../game-principles/SKILL.md` before auditing any plan, proposing weekly progressions, or assembling a training session.

## Strict Privacy Firewall & Read-Only Boundary

Pelikirja is a **public repository** and a **public GitHub Pages site**. Enforce these rules without exception:

1. **Read-only on tracked repo files:** Never edit, create, or stage tracked repository files during `plan-training`. Output audits, weekly progression plans, and WhatsApp session messages directly in conversation (or write only inside a local untracked path if the coach explicitly requests a local file).
2. **Private input paths only:** Read draft season plans, period plans, attendance notes, or club reference PDFs/images **only** from outside tracked git paths — specifically the gitignored `context/` directory or an external local folder path supplied by the coach.
3. **Never leak private data into git:** Never copy club names, team identifiers, venue names, match/training dates, schedules, or real player names into tracked files, public drills, or commit messages.
4. **Separate drill authoring:** If a session reveals a missing canonical drill that should be added to Pelikirja's public Drill Library, keep `plan-training` read-only and hand off public authoring to `create-drill` as a separate step with all club, schedule, and player details stripped.

---

## Workflow 1: Season & Period Plan Audit

When the coach shares a local season plan (`kausisuunnitelma`) or period plan (`jaksosuunnitelma`) from `context/` or an external local path:

1. **Read the local source material** (Markdown, text, spreadsheets, PDFs, or screenshots) and summarize the current period structure, themes, and weekly rhythm briefly without repeating private club or player names unnecessarily.
2. **Audit against `../game-principles/SKILL.md`:** Check each period and the season arc as a whole against the core principles:
   - **Superiority concepts:** Numerical, positional, dynamic, and qualitative superiority — is the team training how to create advantage by carrying and off-ball movement?
   - **Third man & pocket play:** Front pocket (turn), back pocket (1-touch lay-off to 3rd man), dropping into the line (bounce pass), continuous scanning, and support-run sharpness.
   - **Progression:** Bypassing lines through center and half-spaces, `4v2`/`5v3` build-up gaps, driving into space to engage the next line, "no conga line", winger–fullback rotation, rest-defense (`+1` behind the ball and protecting the `#10` pocket).
   - **Scoring & final third:** Getting into the box boldly with 4–5 players, runs in behind, shots on target.
   - **Defending:** 4-2-3-1 base shape, 3-2-3-2 high press, far-side winger tuck, priorities (1. win the ball, 2. deny in behind), forcing wide, CBs central / closing the "gate" / `#6`–`#8` cover, goal-side discipline.
   - **Transitions:** 5-second rule (`2` nearest counter-press immediately), forward-first positive transition (`pass`/`carry` before retaining).
3. **Surface concrete gaps and risks:**
   - Missing or under-weighted principles across the season.
   - Conflicts or disconnects between stated period goals and actual weekly activities.
   - Static weekly templates copied unchanged across an 8–15 week period with no clear progression.
   - Premature theme transitions where the previous period's learning objective has not been verified on the pitch.
4. **Propose prioritized improvements** in a scannable format (what to keep, what to adjust first, and what to carry over into the next period as a review theme).

---

## Workflow 2: Progressive Weekly Steps & Observable On-Pitch Cues

To prevent an 8–15 week period from becoming one static repeated template:

1. **Break the period into progressive weekly steps** (typically 2–4 sub-blocks across the period):
   - **Foundation weeks:** Clear overload / simplified pressure so players recognize the picture and cues (e.g., open body shape, pocket recognition, `4v2`/`5v3` build-up spacing).
   - **Decision & timing weeks:** Realistic pressure, live triggers, and opposing cues (e.g., reading front pocket vs. back pocket, timing third-man support, winger–fullback rotation).
   - **Game-transfer & transition weeks:** Larger formats and linked transitions (e.g., pairing build-up/progression with rest-defense `+1`, `#10` pocket protection, and 5-second counter-pressing).
2. **Define observable on-pitch cues (not data-analytics metrics):**
   - Write 2–4 binary or visually observable pitch-side cues per weekly step that any coach can judge live from the touchline with the naked eye.
   - Avoid metrics that require video coding, GPS trackers, or post-match spreadsheets.
   - Good examples:
     - *"Pelaaja skannaa ennen syöttöä ja kääntyy etutaskussa ensimmäisellä kosketuksella kohti vastustajan maalia."*
     - *"Kun syöttö tulee takataskuun paineen alle, pallo pelataan yhdellä kosketuksella eteenpäin katsovalle kolmannelle pelaajalle."*
     - *"Pallonmenetyksessä 2 lähintä prässää välittömästi (5 s sääntö) ja pallon alla säilyy +1 pelaaja."*
3. **Add period checkpoint / exit criteria:**
   - State what the team should visibly demonstrate in small-sided or match play before moving to the next period.
   - Suggest one concrete adjustment if the group has not yet met the checkpoint (e.g., carry the principle over as the opening rondo/activation theme while starting the next period's main block).

---

## Workflow 3: Session Assembly & Finnish WhatsApp Output

When assembling a training session (`harjoitussuunnitelma`) for a given week/theme and expected player count:

### Step 1: Confirm Session Parameters

If not already provided, ask concisely (2–3 short questions max):
1. Target theme and weekly focus cue(s).
2. Expected player count (plus goalkeeper count if relevant) and typical backup count for late absences.
3. Total session duration (e.g., 75 or 90 min) and available pitch space (e.g., half pitch, quarter pitch).

### Step 2: Match Drills (Two-Phase Catalog Contract)

Check whether `src/data/drills/catalog.json` exists in the workspace:

- **If `src/data/drills/catalog.json` does NOT exist yet (Phase 1 plain-text mode):**
  - Do not fabricate `#/drills/<id>` links.
  - Assemble a complete, pitch-ready Finnish session plan in plain text covering the session phases (e.g., *alkulämmittely* → *syöttökierto / rondo / hallintapeli* → *pienpeli*), including explicit field dimensions, player splits, absence adaptations (*poissaolosovitus*), and 1–2 coaching key points (*valmentajan avainasiat*) per block.
- **If `src/data/drills/catalog.json` DOES exist (Catalog mode):**
  - Read **only** `src/data/drills/catalog.json` to select drills — do not scan all individual drill TypeScript files.
  - Filter strictly to **active** drills (`status === "active"`).
  - Match by primary `themeId` or `secondaryThemes`, `category`, and player count (`minPlayers <= headcount <= maxPlayers`).
  - If an active drill fits the theme and player count, prefer linking it over inventing a one-off drill. If no catalog drill fits a block, write that block in plain text and note that it can later be authored via `create-drill`.

### Step 3: Verify Drill Links & Deployment State (Catalog Mode Only)

Before outputting any `#/drills/<id>` URL:

1. **Read base URL from `package.json`:** Read `"homepage"` from `package.json` (e.g., `https://koskeans.github.io/pelikirja/`), ensure a single trailing slash, and form each URL as `<homepage>#/drills/<id>`.
2. **Verify every ID exists:** Confirm every emitted `<id>` appears verbatim in `src/data/drills/catalog.json` with `status === "active"`. Never guess or synthesize a drill URL.
3. **Check git publish state (read-only):** Run a quick read-only check (`git status --short` and, if an upstream branch exists, `git log --oneline @{u}..HEAD`) to see whether any referenced drill module or `src/data/drills/catalog.json` has uncommitted or unpushed local changes.
   - If any linked drill is uncommitted or unpushed, **explicitly warn the coach outside the WhatsApp block** that those links will return "not found" on GitHub Pages until the changes are committed, pushed to `main`, and refreshed (allow ~10 minutes for GitHub Pages HTTP cache).

### Step 4: Format the Finnish WhatsApp Message

Output a clean, copy-paste-ready Finnish WhatsApp message using canonical terms from `../football-dictionary/references/glossary.md`.

Rules for the WhatsApp message:
- Keep it scannable on a phone screen with clear section breaks and total timing.
- Put each drill's **title, duration, dimensions, player split (and brief absence fallback if useful), and 1–2 coaching key points directly above its URL** so an assistant coach can run the station even on weak pitch-side reception.
- Never include real player names or sensitive private notes inside generic templates unless the coach explicitly keeps the message strictly in private chat.

**Recommended Finnish WhatsApp template:**

```text
*Treenit — <Teema / Viikon painopiste>*
Kesto: <esim. 75 min> | Suunniteltu: <esim. 14 pel.>

*Tavoite:* <1 lauseen konkreettinen oppimistavoite>

1. *<Harjoite 1> (<esim. 15 min>)*
- Alue & jako: <esim. 20×15 m, parit / 2 ryhmää>
- Avainasiat: <1–2 lyhyttä, kentällä havaittavaa avainasiaa>
- Poissaolot: <lyhyt varaohje esim. -2 pel. tilanteeseen>
<https://koskeans.github.io/pelikirja/#/drills/<id> — vain jos vahvistettu catalog.json:sta>

2. *<Harjoite 2> (<esim. 25 min>)*
- Alue & jako: <esim. 25×20 m, 4v4+4 jokeria>
- Avainasiat: <1–2 lyhyttä avainasiaa>
- Poissaolot: <esim. 12 pel. → 4v4+2 tai 3v3+4>
<vahvistettu URL tai jätä pois jos plain-text>

3. *<Harjoite 3> (<esim. 30 min>)*
- Alue & jako: <esim. 45×35 m, pienpeli 6v6+2>
- Avainasiat: <1–2 lyhyttä avainasiaa>
- Poissaolot: <lyhyt varaohje>
<vahvistettu URL tai jätä pois jos plain-text>

*Loppuyhteenveto (5 min):* <1 kysymys pelaajille viikon avainasiasta>
```
