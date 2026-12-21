import type { PlayerEntity, Tactic } from "../../schema/tactic";

const players: PlayerEntity[] = [
  // Dynamic superiority: #7 accelerates at speed past stationary, ball-watching #3
  { id: "home-8", team: "home", label: "8", start: { x: 27, y: 56 }, focus: true, facing: 30 },
  { id: "home-7", team: "home", label: "7", start: { x: 43, y: 54 }, focus: true, facing: 350 },
  // 2 opponents: #4 steps to ball, #3 flat-footed facing the ball
  { id: "away-4", team: "away", label: "4", start: { x: 31, y: 45 }, focus: true, facing: "ball" },
  { id: "away-3", team: "away", label: "3", start: { x: 41, y: 45 }, focus: true, facing: "ball" },
];

export const advantageDynamic: Tactic = {
  id: "advantage-dynamic",
  title: "Dynaaminen etu: liike tyhjään tilaan",
  pitchMode: "plain",
  cameraBox: { x: 16, y: 26, width: 36, height: 42 },
  homeRole: "attack",
  players,
  phases: [
    {
      id: "timed-acceleration",
      title: "1. Puolustaja paikoillaan — 7 kiihdyttää",
      instruction:
        "8 kuljettaa ja sitoo 4:n. Vastustajan 3 jää paikoilleen kasvot palloon — 7 ajoittaa räjähtävän liikkeen vauhdilla tyhjään tilaan.",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-8": { to: { x: 29, y: 53 }, facing: 35 },
        "home-7": { to: { x: 44.5, y: 45 }, facing: 350 },
        "away-4": { to: { x: 30, y: 48.5 }, facing: "ball" },
        "away-3": { to: { x: 40, y: 46 }, facing: "ball" },
      },
      ball: {
        type: "attached",
        playerId: "home-8",
        offset: { x: 0.4, y: -1.2 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-7" },
          to: { x: 44.5, y: 45 },
        },
        {
          type: "marking",
          fromPlayerId: "away-4",
          toPlayerId: "home-8",
        },
      ],
    },
    {
      id: "pass-into-stride",
      title: "2. Syöttö vauhtiin selustaan (8 → 7)",
      instruction:
        "8 pelaa pallon liikkeeseen linjan taakse. Täydessä vauhdissa oleva 7 ehtii palloon selvästi ennen paikoiltaan kääntyvää puolustajaa.",
      durationMs: 1600,
      autoAdvanceDelayMs: 2500,
      moves: {
        "home-7": { to: { x: 43, y: 36.5 }, facing: 350 },
        "away-3": { to: { x: 40.5, y: 42 }, facing: 355 },
        "away-4": { to: { x: 31, y: 47 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-8" },
        to: { playerId: "home-7" },
        via: { x: 38.5, y: 43 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-7" },
          to: { x: 43, y: 36.5 },
        },
      ],
    },
    {
      id: "break-away-at-speed",
      title: "3. Vauhtietu ratkaisee etenemisen",
      instruction:
        "7 karkaa vauhdilla tyhjään tilaan kohti maalia. Dynaaminen etu syntyy liikkeen ajoituksesta ja terävyydestä, 8 suojaa alla.",
      durationMs: 1800,
      autoAdvanceDelayMs: 2900,
      moves: {
        "home-7": { to: { x: 40, y: 29.5 }, facing: 340 },
        "home-8": { to: { x: 30, y: 47 }, facing: 25 },
        "away-3": { to: { x: 40, y: 36.5 }, facing: "ball" },
        "away-4": { to: { x: 33, y: 42 }, facing: "ball" },
      },
      ball: {
        type: "attached",
        playerId: "home-7",
        offset: { x: -0.3, y: -1.2 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-7" },
          to: { x: 40, y: 29.5 },
        },
      ],
    },
  ],
};
