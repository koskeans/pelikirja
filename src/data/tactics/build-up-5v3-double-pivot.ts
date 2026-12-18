import type { Tactic } from "../../schema/tactic";
import { createFormation } from "../formations";

const homePlayers = createFormation("home-4-2-3-1", {
  overrides: {
    "home-1": { start: { x: 34, y: 100 }, focus: true, facing: 320 },
    "home-5": { start: { x: 6, y: 80 }, focus: true, facing: 35 },
    "home-4": { start: { x: 20, y: 95 }, focus: true, facing: "ball" },
    "home-3": { start: { x: 48, y: 95 }, focus: true, facing: "ball" },
    "home-2": { start: { x: 62, y: 80 }, focus: true, facing: 325 },
    // 5v3: both #6 and #8 occupy the two gaps between the opponent's front three (staggered)
    "home-6": { start: { x: 25, y: 84 }, focus: true, facing: 215 },
    "home-8": { start: { x: 43, y: 80 }, focus: true, facing: 225 },
    "home-11": { start: { x: 8, y: 62 }, focus: true, facing: 115 },
    "home-10": { start: { x: 34, y: 66 }, focus: true, facing: 180 },
    "home-7": { start: { x: 60, y: 62 }, focus: true, facing: 245 },
    "home-9": { start: { x: 34, y: 53 }, focus: true, facing: 180 },
  },
});

const awayPlayers = createFormation("away-4-3-3", {
  exclude: ["away-1"],
  overrides: {
    "away-7": { start: { x: 16, y: 85 }, focus: true, facing: "ball" },
    "away-9": { start: { x: 34, y: 86 }, focus: true, facing: "ball" },
    "away-11": { start: { x: 52, y: 85 }, focus: true, facing: "ball" },
    "away-8": { start: { x: 24, y: 73 }, focus: true, facing: "ball" },
    "away-6": { start: { x: 34, y: 67 }, focus: true, facing: "ball" },
    "away-10": { start: { x: 44, y: 73 }, focus: true, facing: "ball" },
    "away-2": { start: { x: 10, y: 56 }, focus: true, facing: "ball" },
    "away-4": { start: { x: 26, y: 54 }, focus: true, facing: "ball" },
    "away-5": { start: { x: 42, y: 54 }, focus: true, facing: "ball" },
    "away-3": { start: { x: 58, y: 56 }, focus: true, facing: "ball" },
  },
});

export const buildUp5v3DoublePivot: Tactic = {
  id: "build-up-5v3-double-pivot",
  title: "Avaus 5v3: Kaksi pohjaa 3 hyökkääjää vastaan",
  pitchMode: "half",
  halfSide: "defend",
  homeRole: "attack",
  players: [...homePlayers, ...awayPlayers],
  phases: [
    {
      id: "gk-to-cb-stagger",
      title: "1. 1 avaa 4:lle — 6 ja 8 porrastavat",
      instruction:
        "Kolmea hyökkääjää vastaan 6 ja 8 sijoittuvat kumpikin omaan rakoonsa (5v3). Maalivahti 1 avaa vasemmalle topparille 4.",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-4": { to: { x: 18, y: 93 }, facing: 35 },
        "home-6": { to: { x: 25, y: 85 }, facing: 215 },
        "home-8": { to: { x: 43, y: 79.5 }, facing: 225 },
        "away-7": { to: { x: 17, y: 88 }, facing: "ball" },
        "away-9": { to: { x: 30, y: 86.5 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-1" },
        to: { playerId: "home-4" },
      },
      annotations: [
        {
          type: "gap",
          playerAId: "away-7",
          playerBId: "away-9",
          label: "Rako 6:lle",
        },
        {
          type: "gap",
          playerAId: "away-9",
          playerBId: "away-11",
          label: "Rako 8:lle",
        },
      ],
    },
    {
      id: "bait-and-return-to-gk",
      title: "2. Prässi vedetään vasemmalle, palautus 1:lle",
      instruction:
        "Vastustajan kärkikolmikko liukuu vasemmalle sulkemaan 4:n ja 6:n. Toppari 4 palauttaa 1:lle — oikea rako aukeaa 8:lle!",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-1": { to: { x: 36, y: 99 }, facing: 20 },
        "home-8": { to: { x: 43, y: 82 }, facing: 205 },
        "home-3": { to: { x: 52, y: 93 }, facing: 325 },
        "home-2": { to: { x: 62, y: 74 }, facing: 315 },
        "home-10": { to: { x: 38, y: 66 }, facing: 165 },
        "away-7": { to: { x: 18, y: 91 }, facing: "ball" },
        "away-9": { to: { x: 26, y: 87 }, facing: "ball" },
        "away-11": { to: { x: 50, y: 86 }, facing: "ball" },
        "away-8": { to: { x: 22, y: 75 }, facing: "ball" },
        "away-10": { to: { x: 40, y: 74 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-4" },
        to: { playerId: "home-1" },
      },
      annotations: [
        {
          type: "gap",
          playerAId: "away-9",
          playerBId: "away-11",
          label: "Väli auki",
        },
        {
          type: "runArrow",
          from: { playerId: "home-8" },
          to: { x: 43, y: 82 },
        },
      ],
    },
    {
      id: "line-breaking-pass-to-eight",
      title: "3. 1 murtaa 1. linjan syötöllä 8:lle",
      instruction:
        "Maalivahti 1 syöttää suoraan vapaaseen rakoon 8:lle. 8 skannaa ja ottaa ensimmäisen kosketuksen eteenpäin ohi 1. linjan.",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-8": { to: { x: 43, y: 78 }, facing: 10 },
        "home-6": { to: { x: 28, y: 83 }, facing: 35 },
        "home-10": { to: { x: 36, y: 65 }, facing: 155 },
        "home-7": { to: { x: 57, y: 58 }, facing: 315 },
        "away-10": { to: { x: 41, y: 75 }, facing: "ball" },
        "away-9": { to: { x: 31, y: 86 }, facing: "ball" },
        "away-11": { to: { x: 49, y: 85 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-1" },
        to: { playerId: "home-8" },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-10" },
          to: { x: 36, y: 65 },
        },
      ],
    },
    {
      id: "eight-accelerates-forward",
      title: "4. 8 kiihdyttää keskeltä pystyyn",
      instruction:
        "8 kuljettaa ohi 2. linjan ja murtaa pystysyötöllä 10:lle taskuun. 7 ja 9 kiihdyttävät heti ylöspäin.",
      durationMs: 1800,
      autoAdvanceDelayMs: 3000,
      moves: {
        "home-8": { to: { x: 42, y: 73 }, facing: 345 },
        "home-10": { to: { x: 36, y: 62 }, facing: 0 },
        "home-7": { to: { x: 54, y: 54 }, facing: 350 },
        "home-11": { to: { x: 14, y: 55 }, facing: 15 },
        "home-9": { to: { x: 34, y: 52 }, facing: 0 },
        "away-6": { to: { x: 35, y: 68 }, facing: "ball" },
        "away-5": { to: { x: 40, y: 56 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-8" },
        to: { playerId: "home-10" },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-8" },
          to: { x: 42, y: 73 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-7" },
          to: { x: 54, y: 54 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-9" },
          to: { x: 34, y: 52 },
        },
      ],
    },
  ],
};
