import type { PlayerEntity, Tactic } from "../../schema/tactic";

const players: PlayerEntity[] = [
  // Own 3 players: #6 passer, #10 pinned deep in back pocket, #8 third-man support
  { id: "home-6", team: "home", label: "6", start: { x: 31, y: 61 }, focus: true, facing: 15 },
  { id: "home-8", team: "home", label: "8", start: { x: 46, y: 56 }, focus: true, facing: 335 },
  { id: "home-10", team: "home", label: "10", start: { x: 34, y: 39.5 }, focus: true, facing: 175 },
  // 4 opponents forming the pocket
  { id: "away-6", team: "away", label: "6", start: { x: 27, y: 50 }, focus: true, facing: "ball" },
  { id: "away-8", team: "away", label: "8", start: { x: 41, y: 50 }, focus: true, facing: "ball" },
  { id: "away-4", team: "away", label: "4", start: { x: 27, y: 35.5 }, focus: true, facing: "ball" },
  { id: "away-5", team: "away", label: "5", start: { x: 41, y: 35.5 }, focus: true, facing: "ball" },
];

export const pocketBackThirdMan: Tactic = {
  id: "pocket-back-third-man",
  title: "Takatasku: seinä kolmannelle (8)",
  pitchMode: "plain",
  cameraBox: { x: 16, y: 26, width: 36, height: 42 },
  homeRole: "attack",
  players,
  phases: [
    {
      id: "pass-to-back-pocket",
      title: "1. Syöttö takataskuun, paine selässä",
      instruction:
        "10 on lähellä seuraavaa linjaa, joten vastustaja on heti selässä. 8 lukee tilanteen ja aloittaa terävän tukiliikkeen.",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-8": { to: { x: 44.5, y: 47.5 }, facing: 345 },
        "away-4": { to: { x: 30, y: 37 }, facing: "ball" },
        "away-5": { to: { x: 36.5, y: 37 }, facing: "ball" },
        "away-6": { to: { x: 29, y: 50 }, facing: "ball" },
        "away-8": { to: { x: 39, y: 49.5 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-6" },
        to: { playerId: "home-10" },
      },
      annotations: [
        {
          type: "marking",
          fromPlayerId: "away-5",
          toPlayerId: "home-10",
        },
        {
          type: "runArrow",
          from: { playerId: "home-8" },
          to: { x: 44.5, y: 47.5 },
        },
      ],
    },
    {
      id: "one-touch-layoff-to-eight",
      title: "2. Yhden kosketuksen seinä 8:lle",
      instruction:
        "Kääntyminen selässä olevan paineen alla on riski. 10 pudottaa yhdellä kosketuksella suoraan eteenpäin liikkuvalle 8:lle.",
      durationMs: 1500,
      autoAdvanceDelayMs: 2400,
      moves: {
        "home-10": { to: { x: 34, y: 39.5 }, facing: 120 },
        "home-8": { to: { x: 44.5, y: 44.5 }, facing: 350 },
        "home-6": { to: { x: 32, y: 56 }, facing: 25 },
        "away-5": { to: { x: 38, y: 37.5 }, facing: "ball" },
        "away-8": { to: { x: 40, y: 48.5 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-10" },
        to: { playerId: "home-8" },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-8" },
          to: { x: 44.5, y: 44.5 },
        },
      ],
    },
    {
      id: "third-man-progresses",
      title: "3. Kolmas pelaaja 8 etenee vauhdilla",
      instruction:
        "8 saa pallon kasvot ylöspäin dynaamisessa edussa ja kiihdyttää ohi linjan. 10 irtoaa syöttösuunnaksi, 6 suojaa alla.",
      durationMs: 1800,
      autoAdvanceDelayMs: 2900,
      moves: {
        "home-8": { to: { x: 44.5, y: 31.5 }, facing: 355 },
        "home-10": { to: { x: 30, y: 33 }, facing: 35 },
        "home-6": { to: { x: 33, y: 51 }, facing: 20 },
        "away-5": { to: { x: 40.5, y: 35 }, facing: "ball" },
        "away-4": { to: { x: 33, y: 35 }, facing: "ball" },
        "away-8": { to: { x: 42, y: 43 }, facing: "ball" },
        "away-6": { to: { x: 33, y: 46 }, facing: "ball" },
      },
      ball: {
        type: "attached",
        playerId: "home-8",
        offset: { x: 0, y: -1.3 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-8" },
          to: { x: 44.5, y: 31.5 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-10" },
          to: { x: 30, y: 33 },
        },
      ],
    },
  ],
};
