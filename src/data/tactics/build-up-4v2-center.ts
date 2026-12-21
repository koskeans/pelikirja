import type { Tactic } from "../../schema/tactic";
import { createFormation } from "../formations";

const homePlayers = createFormation("home-4-2-3-1", {
  overrides: {
    "home-1": { start: { x: 34, y: 100.5 }, focus: true, facing: 0 },
    "home-5": { start: { x: 13, y: 80 }, focus: true, facing: 35 },
    "home-4": { start: { x: 27, y: 99.5 }, focus: true, facing: { playerId: "home-1" } },
    "home-3": { start: { x: 44, y: 97 }, focus: true, facing: "ball" },
    "home-2": { start: { x: 62, y: 80 }, focus: true, facing: 325 },
    // 4v2: single pivot #6 between opponent's front two; #8 lifts into right half-space pocket
    // No conga line: left #5 inside / #11 wide; right #2 wide / #7 tucked slightly inside
    "home-6": { start: { x: 34, y: 84 }, focus: true, facing: 170 },
    "home-8": { start: { x: 46, y: 67 }, focus: true, facing: 205 },
    "home-11": { start: { x: 7, y: 61 }, focus: true, facing: 110 },
    "home-10": { start: { x: 24, y: 66 }, focus: true, facing: 155 },
    "home-7": { start: { x: 54, y: 61 }, focus: true, facing: 240 },
    "home-9": { start: { x: 34, y: 53 }, focus: true, facing: 180 },
  },
});

const awayPlayers = createFormation("away-4-4-2", {
  exclude: ["away-1"],
  overrides: {
    // High 4-4-2 press in our defensive half
    "away-9": { start: { x: 27, y: 86 }, focus: true, facing: "ball" },
    "away-10": { start: { x: 41, y: 86 }, focus: true, facing: "ball" },
    "away-7": { start: { x: 13, y: 74 }, focus: true, facing: "ball" },
    "away-6": { start: { x: 28, y: 73 }, focus: true, facing: "ball" },
    "away-8": { start: { x: 40, y: 73 }, focus: true, facing: "ball" },
    "away-11": { start: { x: 55, y: 74 }, focus: true, facing: "ball" },
    "away-2": { start: { x: 10, y: 56 }, focus: true, facing: "ball" },
    "away-4": { start: { x: 26, y: 54 }, focus: true, facing: "ball" },
    "away-5": { start: { x: 42, y: 54 }, focus: true, facing: "ball" },
    "away-3": { start: { x: 58, y: 56 }, focus: true, facing: "ball" },
  },
});

export const buildUp4v2Center: Tactic = {
  id: "build-up-4v2-center",
  title: "Avaus 4v2: 6-paikka ja seinä kolmannelle",
  pitchMode: "half",
  halfSide: "defend",
  homeRole: "attack",
  players: [...homePlayers, ...awayPlayers],
  phases: [
    {
      id: "goal-kick-to-gk",
      title: "1. Toppari 4 avaa 1:lle, kärjet prässäävät",
      instruction:
        "Toppari 4 syöttää maalipotkun 1:lle ja topparit levittävät. Vastustajan kärjet prässäävät 1:tä — pohja 6 hakee edun kärkien väliin (4v2).",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-4": { to: { x: 17, y: 95 }, facing: "ball" },
        "home-3": { to: { x: 51, y: 95 }, facing: "ball" },
        "home-6": { to: { x: 34, y: 85.5 }, facing: 165 },
        "away-9": { to: { x: 26, y: 92 }, facing: "ball" },
        "away-10": { to: { x: 42, y: 92 }, facing: "ball" },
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
          playerBId: "away-10",
          label: "Väli auki",
        },
        {
          type: "runArrow",
          from: { playerId: "home-4" },
          to: { x: 17, y: 95 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-3" },
          to: { x: 51, y: 95 },
        },
        {
          type: "runArrow",
          from: { playerId: "away-9" },
          to: { x: 26, y: 92 },
        },
        {
          type: "runArrow",
          from: { playerId: "away-10" },
          to: { x: 42, y: 92 },
        },
      ],
    },
    {
      id: "pass-to-six",
      title: "2. Syöttö kärkien välistä 6:lle",
      instruction:
        "Kun kärjet antavat painetta 1:lle, väli jää auki. 1 pelaa kovaa kärkien välistä 6:lle, ja toppari 3 nostaa pelattavaksi seinää varten.",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-6": { to: { x: 34, y: 86 }, facing: 120 },
        "home-3": { to: { x: 50, y: 88 }, facing: 335 },
        "home-4": { to: { x: 18, y: 92 }, facing: 25 },
        "home-5": { to: { x: 14, y: 82 }, facing: 40 },
        "home-2": { to: { x: 62, y: 74 }, facing: 320 },
        "home-7": { to: { x: 54, y: 60 }, facing: 240 },
        "home-8": { to: { x: 46, y: 66 }, facing: 205 },
        "away-8": { to: { x: 36, y: 82 }, facing: "ball" },
        "away-10": { to: { x: 41, y: 95 }, facing: "ball" },
        "away-9": { to: { x: 28, y: 96 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-1" },
        to: { playerId: "home-6" },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-3" },
          to: { x: 50, y: 88 },
        },
        {
          type: "marking",
          fromPlayerId: "away-8",
          toPlayerId: "home-6",
        },
      ],
    },
    {
      id: "bounce-third-man",
      title: "3. Seinä kolmannelle topparille 3",
      instruction:
        "Vastustajan 8 on selässä, joten 6 pelaa yhden kosketuksen seinän vapaalle topparille 3. 3 saa pallon liikkeeseen ohi 1. linjan.",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-3": { to: { x: 49, y: 81 }, facing: 350 },
        "home-4": { to: { x: 23, y: 89 }, facing: 25 },
        "home-5": { to: { x: 16, y: 82 }, facing: 45 },
        "home-6": { to: { x: 33, y: 82 }, facing: 35 },
        "home-8": { to: { x: 45, y: 66 }, facing: 200 },
        "home-10": { to: { x: 29, y: 65 }, facing: 150 },
        "home-2": { to: { x: 63, y: 71 }, facing: 315 },
        "home-7": { to: { x: 54, y: 59 }, facing: 230 },
        "away-9": { to: { x: 29, y: 89 }, facing: "ball" },
        "away-10": { to: { x: 45, y: 88 }, facing: "ball" },
        "away-11": { to: { x: 55, y: 73 }, facing: "ball" },
        "away-8": { to: { x: 38, y: 80 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-6" },
        to: { playerId: "home-3" },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-3" },
          to: { x: 49, y: 81 },
        },
      ],
    },
    {
      id: "accelerate-upfield",
      title: "4. Kiihdytys välikaistasta ylös",
      instruction:
        "Toppari 3 kuljettaa ja murtaa seuraavan linjan pystysyötöllä taskuun 8:lle. 7 ja 9 kiihdyttävät ylös — 6 suojaa 10-taskun pallon alla.",
      durationMs: 1800,
      autoAdvanceDelayMs: 3000,
      moves: {
        "home-3": { to: { x: 47, y: 76 }, facing: 350 },
        "home-4": { to: { x: 27, y: 87 }, facing: 20 },
        "home-5": { to: { x: 17, y: 81 }, facing: 45 },
        "home-6": { to: { x: 33, y: 78 }, facing: 20 },
        "home-8": { to: { x: 44, y: 65 }, facing: 350 },
        "home-7": { to: { x: 53, y: 54 }, facing: 350 },
        "home-9": { to: { x: 38, y: 52 }, facing: 0 },
        "home-10": { to: { x: 31, y: 61 }, facing: 20 },
        "home-11": { to: { x: 8, y: 57 }, facing: 85 },
        "away-9": { to: { x: 29, y: 83 }, facing: "ball" },
        "away-10": { to: { x: 43, y: 82 }, facing: "ball" },
        "away-11": { to: { x: 52, y: 74 }, facing: "ball" },
        "away-8": { to: { x: 40, y: 74 }, facing: "ball" },
        "away-5": { to: { x: 43, y: 56 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-3" },
        to: { playerId: "home-8" },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-3" },
          to: { x: 47, y: 76 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-7" },
          to: { x: 53, y: 54 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-9" },
          to: { x: 38, y: 52 },
        },
      ],
    },
  ],
};
