# Pelikirja Pitch Coordinates & Schema Reference

## Coordinate System (`68 m × 105 m`)

- `x ∈ [0, 68]`: left touchline `0` → center `34` → right touchline `68`.
- `y ∈ [0, 105]`: top goal line `0` (home attacking end) → halfway line `52.5` → bottom goal line `105` (home defending end).
- `home` always attacks upward (`y → 0`). `away` attacks downward (`y → 105`).

### Key Metric Landmarks

| Landmark | `x` (m) | `y` (m) |
| :--- | :--- | :--- |
| Left / Right touchline | `0` / `68` | `0..105` |
| Left / Right half-space (välikaista) | `~18–22` / `~46–50` | `0..105` |
| Center channel | `34` | `0..105` |
| Top goal (attacking end) | `30.34..37.66` | `0` |
| Top 6-yard box | `24.84..43.16` | `0..5.5` |
| Top penalty spot | `34` | `11` |
| Top 18-yard box | `13.84..54.16` | `0..16.5` |
| Halfway line & center circle (`r = 9.15`) | `34` | `52.5` |
| Bottom 18-yard box | `13.84..54.16` | `88.5..105` |
| Bottom penalty spot | `34` | `94` |
| Bottom 6-yard box | `24.84..43.16` | `99.5..105` |
| Bottom goal (defending end) | `30.34..37.66` | `105` |

## Active `viewBox` Bounds by `pitchMode`

All focus players (`start`, `move.to`, `move.via`), `ball`, and `annotations` must stay inside these bounds (keep at least ~2–3 m margin from edges for visual comfort):

- `full`: `x ∈ [0, 68]`, `y ∈ [0, 105]`
- `half` + `halfSide: "attack"` (default): `x ∈ [0, 68]`, `y ∈ [0, 56]`
- `half` + `halfSide: "defend"`: `x ∈ [0, 68]`, `y ∈ [49, 105]`
- `plain` (default): `x ∈ [0, 68]`, `y ∈ [0, 68]` — or custom `cameraBox: { x, y, width, height }` within `[0..68, 0..105]`.

## Body Orientation (`facing`)

- `0`: facing straight up (`-y`, toward attacking goal)
- `45`: half-turn up-right
- `90`: facing right (`+x`)
- `180`: facing down (`+y`, toward defending goal)
- `270` (or `-90`): facing left (`-x`)
- `"ball"`: face the ball
- `{ playerId: "away-4" }`: face a specific player
- `{ x: 34, y: 0 }`: face a fixed coordinate

## Existing Formation Presets (`src/data/formations.ts`)

- `"home-4-4-2"`: `home-1` (GK), `home-2` (RB), `home-3` (LB), `home-4` (RCB), `home-5` (LCB), `home-6` (LCM), `home-7` (RM), `home-8` (RCM), `home-9` (RS), `home-10` (LS), `home-11` (LM).
- `"away-4-4-2"`: `away-1`..`away-11` mirrored at the attacking end.
- Use `createFormation(preset, { include?, exclude?, overrides? })` to pick only the visible players and set `start`, `focus: true`, and `facing`.
