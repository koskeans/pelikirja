import type { PlayerEntity, Tactic } from "../../schema/tactic";

const players: PlayerEntity[] = [
  // 2v1 numerical superiority: #8 ball carrier in half-space, #7 holding width (no conga line)
  { id: "home-8", team: "home", label: "8", start: { x: 27, y: 58 }, focus: true, facing: 20 },
  { id: "home-7", team: "home", label: "7", start: { x: 43, y: 53 }, focus: true, facing: 345 },
  // 1 opponent caught between ball carrier and free teammate
  { id: "away-3", team: "away", label: "3", start: { x: 34, y: 46 }, focus: true, facing: "ball" },
];

export const advantageNumerical: Tactic = {
  id: "advantage-numerical",
  title: "Määrällinen etu (2v1)",
  pitchMode: "plain",
  cameraBox: { x: 16, y: 26, width: 36, height: 42 },
  homeRole: "attack",
  players,
  phases: [
    {
      id: "carry-to-commit",
      title: "1. Kuljetus sitoo puolustajan",
      instruction:
        "8 kuljettaa kohti puolustajaa 3 ja sitoo hänet palloon. 7 pysyy leveällä omalla kaistallaan — luodaan selkeä 2v1-ylivoima.",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-8": { to: { x: 29.5, y: 49.5 }, facing: 25 },
        "home-7": { to: { x: 43.5, y: 46 }, facing: 345 },
        "away-3": { to: { x: 31.5, y: 46 }, facing: "ball" },
      },
      ball: {
        type: "attached",
        playerId: "home-8",
        offset: { x: 0.4, y: -1.2 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-8" },
          to: { x: 29.5, y: 49.5 },
        },
        {
          type: "marking",
          fromPlayerId: "away-3",
          toPlayerId: "home-8",
        },
      ],
    },
    {
      id: "pass-to-free-man",
      title: "2. Syöttö vapaalle pelaajalle (8 → 7)",
      instruction:
        "Kun puolustaja 3 joutuu reagoimaan pallolliseen, 8 syöttää oikealla hetkellä vapaalle 7:lle. Yksi puolustaja ei voi estää molempia.",
      durationMs: 1500,
      autoAdvanceDelayMs: 2500,
      moves: {
        "home-7": { to: { x: 43.5, y: 40.5 }, facing: 355 },
        "home-8": { to: { x: 30, y: 47.5 }, facing: 35 },
        "away-3": { to: { x: 35, y: 43.5 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-8" },
        to: { playerId: "home-7" },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-7" },
          to: { x: 43.5, y: 40.5 },
        },
      ],
    },
    {
      id: "free-man-accelerates",
      title: "3. Vapaa pelaaja 7 etenee tyhjään tilaan",
      instruction:
        "7 kiihdyttää tyhjään tilaan ohi ohitetun puolustajan. 8 tukee ja suojaa pallon alla valmiina seuraavaan vaiheeseen.",
      durationMs: 1800,
      autoAdvanceDelayMs: 2900,
      moves: {
        "home-7": { to: { x: 42, y: 31 }, facing: 350 },
        "home-8": { to: { x: 31, y: 41 }, facing: 25 },
        "away-3": { to: { x: 38.5, y: 38 }, facing: "ball" },
      },
      ball: {
        type: "attached",
        playerId: "home-7",
        offset: { x: 0, y: -1.3 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-7" },
          to: { x: 42, y: 31 },
        },
      ],
    },
  ],
};
