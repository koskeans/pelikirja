import type { PlayerEntity, Tactic } from "../../schema/tactic";

const players: PlayerEntity[] = [
  // 2v2 equal numbers: advantage comes purely from positioning behind the line + open body shape
  { id: "home-4", team: "home", label: "4", start: { x: 28, y: 60 }, focus: true, facing: 15 },
  { id: "home-10", team: "home", label: "10", start: { x: 26.5, y: 43 }, focus: true, facing: 170 },
  // 2 opponents forming the line to be bypassed
  { id: "away-6", team: "away", label: "6", start: { x: 27.5, y: 50 }, focus: true, facing: "ball" },
  { id: "away-8", team: "away", label: "8", start: { x: 40.5, y: 50 }, focus: true, facing: "ball" },
];

export const advantagePositional: Tactic = {
  id: "advantage-positional",
  title: "Positionaalinen etu (2v2)",
  pitchMode: "plain",
  cameraBox: { x: 16, y: 26, width: 36, height: 42 },
  homeRole: "attack",
  players,
  phases: [
    {
      id: "move-out-of-shadow",
      title: "1. Liike syöttövarjosta linjan taakse",
      instruction:
        "Tasavoimatilanteessa (2v2) 10 liikkuu pois syöttövarjosta linjan taakse puoliavoimeen peliasentoon. Syöttölinja 4:ltä aukeaa.",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-10": { to: { x: 34.5, y: 43.5 }, facing: 135 },
        "home-4": { to: { x: 31.5, y: 59 }, facing: 10 },
      },
      ball: {
        type: "attached",
        playerId: "home-4",
        offset: { x: 0.2, y: -1.3 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-10" },
          to: { x: 34.5, y: 43.5 },
        },
        {
          type: "gap",
          playerAId: "away-6",
          playerBId: "away-8",
          label: "Syöttölinja",
        },
      ],
    },
    {
      id: "line-breaking-pass",
      title: "2. Linjan murtava syöttö (4 → 10)",
      instruction:
        "4 syöttää kovaa linjan läpi 10:lle. Parempi sijoittuminen suhteessa vastustajan linjaan murtaa 2v2-tilanteen ilman ylivoimaa.",
      durationMs: 1500,
      autoAdvanceDelayMs: 2500,
      moves: {
        "home-10": { to: { x: 34.5, y: 43 }, facing: 120 },
        "away-6": { to: { x: 29.5, y: 50 }, facing: "ball" },
        "away-8": { to: { x: 39, y: 50 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-4" },
        to: { playerId: "home-10" },
      },
    },
    {
      id: "turn-and-drive",
      title: "3. Avoin asento ja eteneminen ylös",
      instruction:
        "10 vastaanottaa avoimessa asennossa, kääntyy heti ylös ja kiihdyttää tyhjään tilaan. 4 nousee suojaamaan pallon alle.",
      durationMs: 1800,
      autoAdvanceDelayMs: 2900,
      moves: {
        "home-10": { to: { x: 34.5, y: 31.5 }, facing: 0 },
        "home-4": { to: { x: 32, y: 53 }, facing: 10 },
        "away-6": { to: { x: 31, y: 44 }, facing: "ball" },
        "away-8": { to: { x: 38, y: 44 }, facing: "ball" },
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
          to: { x: 34.5, y: 31.5 },
        },
      ],
    },
  ],
};
