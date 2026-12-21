import type { PlayerEntity, Tactic } from "../../schema/tactic";

const players: PlayerEntity[] = [
  // Own 3 players: #6 passer, #10 in front pocket, #8 staggered support (no conga line)
  { id: "home-6", team: "home", label: "6", start: { x: 32, y: 62 }, focus: true, facing: 10 },
  { id: "home-8", team: "home", label: "8", start: { x: 46, y: 56 }, focus: true, facing: 335 },
  { id: "home-10", team: "home", label: "10", start: { x: 35, y: 44.5 }, focus: true, facing: 145 },
  // 4 opponents forming the pocket (lower line 6-8 to bypass, upper line 4-5 next line)
  { id: "away-6", team: "away", label: "6", start: { x: 27, y: 50 }, focus: true, facing: "ball" },
  { id: "away-8", team: "away", label: "8", start: { x: 41, y: 50 }, focus: true, facing: "ball" },
  { id: "away-4", team: "away", label: "4", start: { x: 27, y: 35.5 }, focus: true, facing: "ball" },
  { id: "away-5", team: "away", label: "5", start: { x: 41, y: 35.5 }, focus: true, facing: "ball" },
];

export const pocketFrontTurn: Tactic = {
  id: "pocket-front-turn",
  title: "Etutasku: 10 kääntyy ja haastaa",
  pitchMode: "plain",
  cameraBox: { x: 16, y: 26, width: 36, height: 42 },
  homeRole: "attack",
  players,
  phases: [
    {
      id: "pass-to-front-pocket",
      title: "1. Skannaus ja syöttö etutaskuun",
      instruction:
        "10 skannaa tilan ja hakeutuu etutaskuun heti ohitettavan linjan taakse. 6 syöttää välistä — selän takana on tilaa kääntyä.",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-10": { to: { x: 34.5, y: 46 }, facing: 135 },
        "home-8": { to: { x: 46, y: 54 }, facing: 345 },
        "away-6": { to: { x: 28.5, y: 50 }, facing: "ball" },
        "away-8": { to: { x: 39.5, y: 50 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-6" },
        to: { playerId: "home-10" },
      },
      annotations: [
        {
          type: "gap",
          playerAId: "away-6",
          playerBId: "away-8",
          label: "Etutasku",
        },
      ],
    },
    {
      id: "turn-into-space",
      title: "2. Kääntyminen tyhjään tilaan",
      instruction:
        "Koska seuraava linja on kaukana, 10 kääntyy ensimmäisellä kosketuksella kasvot ylöspäin. 8 nousee omalla kaistallaan tueksi.",
      durationMs: 1600,
      autoAdvanceDelayMs: 2500,
      moves: {
        "home-10": { to: { x: 34, y: 42.5 }, facing: 0 },
        "home-8": { to: { x: 46, y: 44.5 }, facing: 350 },
        "home-6": { to: { x: 32, y: 56 }, facing: 10 },
        "away-6": { to: { x: 30, y: 48.5 }, facing: "ball" },
        "away-8": { to: { x: 38, y: 48.5 }, facing: "ball" },
        "away-4": { to: { x: 28, y: 36 }, facing: "ball" },
        "away-5": { to: { x: 40, y: 36 }, facing: "ball" },
      },
      ball: {
        type: "attached",
        playerId: "home-10",
        offset: { x: 0, y: -1.3 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-10" },
          to: { x: 34, y: 42.5 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-8" },
          to: { x: 46, y: 44.5 },
        },
      ],
    },
    {
      id: "carry-engage-next-line",
      title: "3. Kuljetus ja seuraavan linjan haasto",
      instruction:
        "10 kuljettaa tyhjään tilaan ja haastaa seuraavan linjan luoden ylivoiman. 8 kiihdyttää tyhjään tilaan, 6 suojaa alla.",
      durationMs: 1800,
      autoAdvanceDelayMs: 2900,
      moves: {
        "home-10": { to: { x: 34, y: 37.5 }, facing: 0 },
        "home-8": { to: { x: 46, y: 33 }, facing: 345 },
        "home-6": { to: { x: 32, y: 51 }, facing: 5 },
        "away-4": { to: { x: 29.5, y: 36.5 }, facing: "ball" },
        "away-5": { to: { x: 38.5, y: 36.5 }, facing: "ball" },
        "away-6": { to: { x: 31, y: 45 }, facing: "ball" },
        "away-8": { to: { x: 38.5, y: 44.5 }, facing: "ball" },
      },
      ball: {
        type: "attached",
        playerId: "home-10",
        offset: { x: 0, y: -1.3 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-10" },
          to: { x: 34, y: 37.5 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-8" },
          to: { x: 46, y: 33 },
        },
      ],
    },
  ],
};
