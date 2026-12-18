import type { AnnotationSpec, Tactic } from "../../schema/tactic";
import { createFormation } from "../formations";

const homePlayers = createFormation("home-3-2-3-2", {
  exclude: ["home-1"],
  overrides: {
    "home-10": { start: { x: 27, y: 17 }, focus: true, facing: { playerId: "away-4" } },
    "home-9": { start: { x: 41, y: 17 }, focus: true, facing: { playerId: "away-5" } },
    "home-11": { start: { x: 12, y: 27 }, focus: true, facing: { playerId: "away-2" } },
    "home-8": { start: { x: 27, y: 31 }, focus: true, facing: { playerId: "away-6" } },
    "home-7": { start: { x: 56, y: 27 }, focus: true, facing: { playerId: "away-3" } },
    "home-6": { start: { x: 31, y: 41 }, focus: true, facing: { playerId: "away-10" } },
    "home-4": { start: { x: 43, y: 33 }, focus: true, facing: { playerId: "away-8" } },
    "home-3": { start: { x: 14, y: 44 }, focus: true, facing: { playerId: "away-7" } },
    "home-5": { start: { x: 34, y: 52 }, focus: true, facing: { playerId: "away-9" } },
    "home-2": { start: { x: 54, y: 44 }, focus: true, facing: { playerId: "away-11" } },
  },
});

const awayPlayers = createFormation("away-4-2-3-1", {
  overrides: {
    "away-1": { focus: true },
    "away-2": { focus: true },
    "away-4": { focus: true },
    "away-5": { focus: true },
    "away-3": { focus: true },
    "away-6": { focus: true },
    "away-8": { focus: true },
    "away-7": { focus: true },
    "away-10": { focus: true },
    "away-11": { focus: true },
    "away-9": { focus: true },
  },
});

const ALL_MARKINGS: AnnotationSpec[] = [
  { type: "marking", fromPlayerId: "home-10", toPlayerId: "away-4" },
  { type: "marking", fromPlayerId: "home-9", toPlayerId: "away-5" },
  { type: "marking", fromPlayerId: "home-11", toPlayerId: "away-2" },
  { type: "marking", fromPlayerId: "home-8", toPlayerId: "away-6" },
  { type: "marking", fromPlayerId: "home-7", toPlayerId: "away-3" },
  { type: "marking", fromPlayerId: "home-6", toPlayerId: "away-10" },
  { type: "marking", fromPlayerId: "home-4", toPlayerId: "away-8" },
  { type: "marking", fromPlayerId: "home-3", toPlayerId: "away-7" },
  { type: "marking", fromPlayerId: "home-5", toPlayerId: "away-9" },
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
      title: "1. Maalipotku topparille",
      instruction:
        "Kärkipari 9 ja 10 odottaa 16-viivalla. Maalivahti avaa topparille 4 — jokainen pelaaja lukitsee oman vartioitavansa.",
      durationMs: 1600,
      autoAdvanceDelayMs: 2600,
      moves: {
        "away-4": { to: { x: 21, y: 15 }, facing: { playerId: "away-2" } },
        "home-10": { to: { x: 26, y: 17 }, facing: { playerId: "away-4" } },
        "home-9": { to: { x: 40, y: 17 }, facing: { playerId: "away-5" } },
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
        "Hyökkääjä 10 iskee kaarevalla juoksulla toppariin 4 ja ohjaa pelin laitaan. 9 lukitsee toisen topparin ja keskusta tiivistyy.",
      durationMs: 1900,
      autoAdvanceDelayMs: 2800,
      moves: {
        "away-4": { to: { x: 19, y: 16 }, facing: { playerId: "away-2" } },
        "home-10": {
          to: { x: 22.5, y: 16 },
          via: { x: 26, y: 14 },
          facing: { playerId: "away-4" },
        },
        "home-9": { to: { x: 37, y: 16.5 }, facing: { playerId: "away-5" } },
        "home-11": { to: { x: 11, y: 24 }, facing: { playerId: "away-2" } },
        "home-8": { to: { x: 25, y: 29.5 }, facing: { playerId: "away-6" } },
        "home-4": { to: { x: 40, y: 31 }, facing: { playerId: "away-8" } },
        "home-6": { to: { x: 32, y: 40 }, facing: { playerId: "away-10" } },
        "home-7": { to: { x: 53, y: 26 }, facing: { playerId: "away-3" } },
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
          to: { x: 22.5, y: 16 },
          via: { x: 26, y: 14 },
        },
        ...ALL_MARKINGS,
      ],
    },
    {
      id: "wide-trap",
      title: "3. Laitaloukku vasemmalla",
      instruction:
        "Toppari 4 pakotetaan laitapakille 2. Laituri 11 iskee kiinni, 10 sulkee palautuksen ja koko pakka liukuu laitaan.",
      durationMs: 1800,
      autoAdvanceDelayMs: 3000,
      moves: {
        "away-2": { to: { x: 7, y: 23 }, facing: 155 },
        "home-11": { to: { x: 9.5, y: 25 }, facing: { playerId: "away-2" } },
        "home-10": { to: { x: 18, y: 18.5 }, facing: { playerId: "away-2" } },
        "home-8": { to: { x: 22, y: 28 }, facing: { playerId: "away-6" } },
        "home-3": { to: { x: 11, y: 41.5 }, facing: { playerId: "away-7" } },
        "home-6": { to: { x: 29, y: 39.5 }, facing: { playerId: "away-10" } },
        "home-5": { to: { x: 31, y: 50.5 }, facing: { playerId: "away-9" } },
        "home-9": { to: { x: 34, y: 19 }, facing: { playerId: "away-5" } },
        "home-4": { to: { x: 37, y: 30.5 }, facing: { playerId: "away-8" } },
        "home-7": { to: { x: 49, y: 27 }, facing: { playerId: "away-3" } },
        "home-2": { to: { x: 50, y: 43 }, facing: { playerId: "away-11" } },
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
          to: { x: 9.5, y: 25 },
        },
        ...ALL_MARKINGS,
      ],
    },
  ],
};
