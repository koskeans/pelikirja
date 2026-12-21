import type { AnnotationSpec, Tactic } from "../../schema/tactic";
import { createFormation } from "../formations";

const homePlayers = createFormation("home-3-2-3-2", {
  exclude: ["home-1"],
  overrides: {
    // Crisp 3-2-3-2 horizontal lines compact inside the 3 middle channels (x in [18..50])
    // All defending players face the ball in every phase
    // Front 2 (y = 17)
    "home-10": { start: { x: 27, y: 17 }, focus: true, facing: "ball" },
    "home-9": { start: { x: 41, y: 17 }, focus: true, facing: "ball" },
    // Upper 3 (y = 27)
    "home-11": { start: { x: 18, y: 27 }, focus: true, facing: "ball" },
    "home-8": { start: { x: 34, y: 27 }, focus: true, facing: "ball" },
    "home-7": { start: { x: 50, y: 27 }, focus: true, facing: "ball" },
    // Double pivot 2 (y = 37): 6-3
    "home-6": { start: { x: 26, y: 37 }, focus: true, facing: "ball" },
    "home-3": { start: { x: 42, y: 37 }, focus: true, facing: "ball" },
    // Back 3 (5-4-2; center CB #4 goal-side below away striker #9)
    "home-5": { start: { x: 19, y: 48 }, focus: true, facing: "ball" },
    "home-4": { start: { x: 34, y: 52 }, focus: true, facing: "ball" },
    "home-2": { start: { x: 49, y: 48 }, focus: true, facing: "ball" },
  },
});

const awayPlayers = createFormation("away-4-2-3-1", {
  overrides: {
    "away-1": { start: { x: 34, y: 5 }, focus: true },
    "away-2": { start: { x: 6, y: 21 }, focus: true },
    "away-4": { start: { x: 22, y: 7 }, focus: true },
    "away-5": { start: { x: 46, y: 7 }, focus: true },
    "away-3": { start: { x: 62, y: 21 }, focus: true },
    "away-6": { focus: true },
    "away-8": { focus: true },
    "away-7": { start: { x: 8, y: 39 }, focus: true },
    "away-10": { focus: true },
    "away-11": { start: { x: 60, y: 39 }, focus: true },
    "away-9": { start: { x: 34, y: 46 }, focus: true },
  },
});

const ALL_MARKINGS: AnnotationSpec[] = [
  { type: "marking", fromPlayerId: "home-10", toPlayerId: "away-4" },
  { type: "marking", fromPlayerId: "home-9", toPlayerId: "away-5" },
  { type: "marking", fromPlayerId: "home-11", toPlayerId: "away-2" },
  { type: "marking", fromPlayerId: "home-8", toPlayerId: "away-6" },
  { type: "marking", fromPlayerId: "home-7", toPlayerId: "away-3" },
  { type: "marking", fromPlayerId: "home-6", toPlayerId: "away-10" },
  { type: "marking", fromPlayerId: "home-3", toPlayerId: "away-8" },
  { type: "marking", fromPlayerId: "home-5", toPlayerId: "away-7" },
  { type: "marking", fromPlayerId: "home-4", toPlayerId: "away-9" },
  { type: "marking", fromPlayerId: "home-2", toPlayerId: "away-11" },
];

export const goalKickPress3232: Tactic = {
  id: "goal-kick-press-3232",
  title: "Maalipotkuprässi 3-2-3-2 vs 4-2-3-1",
  pitchMode: "half",
  halfSide: "attack",
  homeRole: "defend",
  players: [...homePlayers, ...awayPlayers],
  phases: [
    {
      id: "goal-kick-trigger",
      title: "1. Kaventaminen ja maalipotku",
      instruction:
        "Kärjet 9 ja 10 odottavat 16-viivalla, ja koko joukkue kaventaa kolmelle keskikaistalle välikaistoihin. Jokainen tunnistaa vartioitavansa.",
      durationMs: 1600,
      autoAdvanceDelayMs: 2600,
      moves: {
        "away-4": { to: { x: 20, y: 9.5 }, facing: { playerId: "away-2" } },
        "home-10": { to: { x: 26, y: 17 }, facing: "ball" },
        "home-9": { to: { x: 39, y: 17 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "away-1" },
        to: { playerId: "away-4" },
      },
      annotations: [...ALL_MARKINGS],
    },
    {
      id: "near-striker-press",
      title: "2. Lähempi kärki iskee 16-viivalta",
      instruction:
        "Hyökkääjä 10 iskee kaarella toppariin 4 ja ohjaa laitaan. Painoton puoli kaventaa yhä tiiviimmin keskelle välikaistalle.",
      durationMs: 1900,
      autoAdvanceDelayMs: 2800,
      moves: {
        "away-4": { to: { x: 18, y: 12.5 }, facing: { playerId: "away-2" } },
        "home-10": {
          to: { x: 21.5, y: 13 },
          via: { x: 25, y: 12.5 },
          facing: "ball",
        },
        "home-9": { to: { x: 36, y: 16.5 }, facing: "ball" },
        "home-11": { to: { x: 14, y: 25 }, facing: "ball" },
        "home-8": { to: { x: 28, y: 27 }, facing: "ball" },
        "home-7": { to: { x: 44, y: 27 }, facing: "ball" },
        "home-6": { to: { x: 24, y: 37 }, facing: "ball" },
        "home-3": { to: { x: 38, y: 37 }, facing: "ball" },
        "home-5": { to: { x: 16, y: 46 }, facing: "ball" },
        "home-4": { to: { x: 30, y: 51 }, facing: "ball" },
        "home-2": { to: { x: 44, y: 48 }, facing: "ball" },
      },
      ball: {
        type: "attached",
        playerId: "away-4",
        offset: { x: -0.9, y: 1.1 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-10" },
          to: { x: 21.5, y: 13 },
          via: { x: 25, y: 12.5 },
        },
        ...ALL_MARKINGS,
      ],
    },
    {
      id: "wide-trap",
      title: "3. Laitaloukku vasemmalla",
      instruction:
        "Toppari 4 pakotetaan laitapakille 2. Laituri 11 iskee kiinni, 10 sulkee palautuksen ja painoton puoli liukuu tiiviisti keskustaan.",
      durationMs: 1800,
      autoAdvanceDelayMs: 3000,
      moves: {
        "away-2": { to: { x: 6, y: 23 }, facing: 155 },
        "home-11": { to: { x: 9, y: 25 }, facing: "ball" },
        "home-10": { to: { x: 17.5, y: 15.5 }, facing: "ball" },
        "home-9": { to: { x: 32, y: 18 }, facing: "ball" },
        "home-8": { to: { x: 24, y: 27 }, facing: "ball" },
        "home-7": { to: { x: 39, y: 27 }, facing: "ball" },
        "home-6": { to: { x: 21, y: 37 }, facing: "ball" },
        "home-3": { to: { x: 35, y: 37 }, facing: "ball" },
        "home-5": { to: { x: 13, y: 46 }, facing: "ball" },
        "home-4": { to: { x: 28, y: 51 }, facing: "ball" },
        "home-2": { to: { x: 40, y: 48 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "away-4" },
        to: { playerId: "away-2" },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-11" },
          to: { x: 9, y: 25 },
        },
        ...ALL_MARKINGS,
      ],
    },
  ],
};
