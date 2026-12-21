import type { PlayerEntity, Tactic } from "../../schema/tactic";

const players: PlayerEntity[] = [
  // Own 3 players: #6 passer, #10 dropping into the line for bounce pass, #8 staggered right
  { id: "home-6", team: "home", label: "6", start: { x: 32, y: 62 }, focus: true, facing: 10 },
  { id: "home-8", team: "home", label: "8", start: { x: 46, y: 56 }, focus: true, facing: 335 },
  { id: "home-10", team: "home", label: "10", start: { x: 34, y: 46.5 }, focus: true, facing: 180 },
  // 4 opponents forming the pocket
  { id: "away-6", team: "away", label: "6", start: { x: 27, y: 50 }, focus: true, facing: "ball" },
  { id: "away-8", team: "away", label: "8", start: { x: 41, y: 50 }, focus: true, facing: "ball" },
  { id: "away-4", team: "away", label: "4", start: { x: 27, y: 35.5 }, focus: true, facing: "ball" },
  { id: "away-5", team: "away", label: "5", start: { x: 41, y: 35.5 }, focus: true, facing: "ball" },
];

export const pocketBouncePass: Tactic = {
  id: "pocket-bounce-pass",
  title: "Käyttöpallo: 10 → 6 → 8 etenee",
  pitchMode: "plain",
  cameraBox: { x: 16, y: 26, width: 36, height: 42 },
  homeRole: "attack",
  players,
  phases: [
    {
      id: "drop-into-line",
      title: "1. 10 valuu linjaan, syöttö 6 → 10",
      instruction:
        "10 valuu ohitettavaan linjaan hakemaan käyttöpalloa. Kun 6 syöttää, molemmat vastustajan keskikenttäpelaajat puristavat sisään.",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-10": { to: { x: 34, y: 50.5 }, facing: 180 },
        "home-8": { to: { x: 46.5, y: 54.5 }, facing: 330 },
        "away-6": { to: { x: 30.5, y: 50.5 }, facing: "ball" },
        "away-8": { to: { x: 37.5, y: 50.5 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-6" },
        to: { playerId: "home-10" },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-10" },
          to: { x: 34, y: 50.5 },
        },
        {
          type: "marking",
          fromPlayerId: "away-6",
          toPlayerId: "home-10",
        },
        {
          type: "marking",
          fromPlayerId: "away-8",
          toPlayerId: "home-10",
        },
      ],
    },
    {
      id: "bounce-back-to-six",
      title: "2. Käyttöpallo 10 → 6 tiivistää linjan",
      instruction:
        "10 pelaa yhdellä kosketuksella takaisin 6:lle. Vastustajat pysyvät tiiviinä keskellä — 8 liikkuu terävästi ulkopuolelle auenneeseen tilaan.",
      durationMs: 1500,
      autoAdvanceDelayMs: 2500,
      moves: {
        "home-6": { to: { x: 35, y: 60.5 }, facing: 40 },
        "home-8": { to: { x: 46.5, y: 48.5 }, facing: 335 },
        "away-6": { to: { x: 31.5, y: 52 }, facing: "ball" },
        "away-8": { to: { x: 36.5, y: 52 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-10" },
        to: { playerId: "home-6" },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-8" },
          to: { x: 46.5, y: 48.5 },
        },
      ],
    },
    {
      id: "pass-outside-to-eight",
      title: "3. 6 pelaa avautuneeseen tilaan 8:lle",
      instruction:
        "6 jatkaa pallon heti ohi tiivistyneen linjan 8:lle. 8 vastaanottaa puoliavoimessa asennossa kasvot kohti etenemissuuntaa.",
      durationMs: 1600,
      autoAdvanceDelayMs: 2500,
      moves: {
        "home-8": { to: { x: 46, y: 44.5 }, facing: 350 },
        "home-10": { to: { x: 32, y: 43.5 }, facing: 45 },
        "away-8": { to: { x: 39, y: 50.5 }, facing: "ball" },
        "away-6": { to: { x: 33, y: 50 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-6" },
        to: { playerId: "home-8" },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-8" },
          to: { x: 46, y: 44.5 },
        },
      ],
    },
    {
      id: "eight-drives-forward",
      title: "4. 8 etenee ja haastaa seuraavan linjan",
      instruction:
        "8 kuljettaa tyhjään tilaan ja haastaa seuraavan linjan. 10 nousee takaisin taskuun pelattavaksi ja 6 suojaa pallon alla.",
      durationMs: 1800,
      autoAdvanceDelayMs: 2900,
      moves: {
        "home-8": { to: { x: 45, y: 33 }, facing: 350 },
        "home-10": { to: { x: 34, y: 37.5 }, facing: 25 },
        "home-6": { to: { x: 35, y: 53 }, facing: 20 },
        "away-5": { to: { x: 41.5, y: 36 }, facing: "ball" },
        "away-4": { to: { x: 31.5, y: 35.5 }, facing: "ball" },
        "away-8": { to: { x: 41.5, y: 43.5 }, facing: "ball" },
        "away-6": { to: { x: 34, y: 46 }, facing: "ball" },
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
          to: { x: 45, y: 33 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-10" },
          to: { x: 34, y: 37.5 },
        },
      ],
    },
  ],
};
