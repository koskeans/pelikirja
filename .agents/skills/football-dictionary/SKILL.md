---
name: football-dictionary
description: >-
  Multilingual football (soccer) coaching dictionary and terminology guide for
  Pelikirja. Translates tactical concepts, positions, pitch zones, actions, and
  team coaching phrases across languages (currently Finnish and English,
  designed to scale to additional languages). ALWAYS load this skill when
  translating football terms, writing or reviewing player-facing texts (titles,
  instructions, themes, annotations), discussing tactics in Finnish or another
  supported language, or updating/expanding team football vocabulary.
---

# Football Dictionary (Multilingual Coaching Terminology)

Canonical multilingual football vocabulary for Pelikirja. Keeps tactical
principles (`../game-principles/SKILL.md`) language-independent while ensuring
consistent, authentic coaching language across all supported languages.

The term bank lives in [references/glossary.md](./references/glossary.md).

## Supported Languages

| Code | Language | Coaching Register & Conventions |
| :--- | :--- | :--- |
| `en` | English | Modern international coaching English (positional play / UEFA terminology). Concise, clear, concrete. |
| `fi` | Finnish | Concrete, pitch-authentic Finnish coaching language for 15-year-old players. Prefer established pitch terms (*tasku*, *välikaista*, *selusta*, *käyttöpallo*) over stiff literal translations. Keep player-facing instructions direct and punchy. |

## How to Use This Dictionary

### 1. Translating Football Terms

1. Read [references/glossary.md](./references/glossary.md) and locate the concept
   by its language-neutral `Key`, canonical term, or synonym.
2. **Always translate by football concept, not word-for-word.** Many football
   terms do not translate literally (e.g., `bounce-pass` → *käyttöpallo*,
   `cover-shadow` → *syöttövarjo*, `rest-defense` → *suojaus pallon alla*,
   `conga-line` → *possujuna*).
3. **Use the first term in a language cell as the canonical team term.** Terms
   after a comma are accepted synonyms or spoken pitch alternatives.
4. When a user asks to translate a term or phrase:
   - Return the canonical translation in the target language(s).
   - Include accepted synonyms and brief tactical context when helpful.
   - If the term is **not yet in the glossary**, provide the best idiomatic
     football translation based on real coaching usage, clearly mark it as not
     yet in the dictionary, and offer to add it to `references/glossary.md`.

### 2. Writing Pelikirja Content (Tactics, Themes, Coaching Notes)

When authoring or reviewing tactic titles, phase instructions, annotations, or
theme summaries:
- Follow the canonical terms in [references/glossary.md](./references/glossary.md)
  for the target language (default `fi` for Pelikirja UI copy).
- Respect the audience (U15 players): choose crisp, actionable phrasing that
  fits Pelikirja's fixed UI limits (`title` ≤ 50 chars, `instruction` ≤ 160 chars).
- Never include real player names or jersey-to-name mappings; refer to players
  only by Dutch position numbers (`1`–`11`) or position terms.

## Maintaining & Improving the Dictionary

### Adding or Refining Terms

Edit [references/glossary.md](./references/glossary.md) following these rules:
1. Place the entry under the matching thematic section (or add a new section if
   a whole new domain emerges, e.g., set pieces).
2. Assign a stable, language-neutral `kebab-case` `Key` (e.g., `half-space`,
   `third-man-run`). Never rename an existing `Key` unless migrating all
   references.
3. Put the **preferred/canonical team term first** in each language column,
   followed by comma-separated synonyms/aliases if useful.
4. Keep `Context` short and concrete so translators in any language understand
   the exact on-pitch meaning.

### Adding a New Language

This skill is designed to scale cleanly beyond `en` and `fi`:
1. Use the standard **ISO 639-1 two-letter language code** (e.g., `sv`, `es`,
   `de`, `nl`, `fr`, `pt`).
2. Add the language row to the **Supported Languages** table in this `SKILL.md`,
   specifying its coaching register and tone conventions.
3. Update this skill's frontmatter `description` to list the newly supported
   language.
4. Add translations keyed to the existing `Key` identifiers:
   - **Up to ~4–5 languages:** add a new `<code>` column directly to every
     table in [references/glossary.md](./references/glossary.md) so all
     translations stay side by side and easy to compare.
   - **Beyond 5 languages:** optionally split additional languages into
     `references/languages/<code>.md` tables keyed by the exact same `Key`
     column (`| Key | Term(s) | Language Notes |`) to keep files readable and
     token-efficient, and link them from the Supported Languages table above.
5. Verify every new translation uses **authentic football coaching terminology**
   in that language — never literal machine translations.
