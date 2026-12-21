import type { Tactic } from "../../schema/tactic";
import { createFormation } from "../formations";

const homePlayers = createFormation("home-4-2-3-1", {
  overrides: {
    "home-1": { start: { x: 34, y: 100.5 }, focus: true, facing: 0 },
    "home-5": { start: { x: 6, y: 80 }, focus: true, facing: 35 },
    "home-4": { start: { x: 24, y: 97 }, focus: true, facing: "ball" },
    "home-3": { start: { x: 41, y: 99.5 }, focus: true, facing: { playerId: "home-1" } },
    "home-2": { start: { x: 55, y: 80 }, focus: true, facing: 325 },
    // 4v2: #6 sits centrally between opponent's narrow front two; #8 lifts into right pocket
    // No conga line: left #5 wide / #11 tucked slightly inside; right #2 inside / #7 wide
    "home-6": { start: { x: 34, y: 84 }, focus: true, facing: 180 },
    "home-8": { start: { x: 46, y: 66 }, focus: true, facing: 215 },
    "home-11": { start: { x: 14, y: 60 }, focus: true, facing: 120 },
    "home-10": { start: { x: 24, y: 66 }, focus: true, facing: 165 },
    "home-7": { start: { x: 61, y: 61 }, focus: true, facing: 250 },
    "home-9": { start: { x: 34, y: 53 }, focus: true, facing: 180 },
  },
});

const awayPlayers = createFormation("away-4-4-2", {
  exclude: ["away-1"],
  overrides: {
    // Narrow front two closing #6 in the middle
    "away-9": { start: { x: 29, y: 86 }, focus: true, facing: "ball" },
    "away-10": { start: { x: 39, y: 86 }, focus: true, facing: "ball" },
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

export const buildUp4v2HalfspaceCb: Tactic = {
  id: "build-up-4v2-halfspace-cb",
  title: "Avaus 4v2: Toppari sivusta ohi 1. linjan",
  pitchMode: "half",
  halfSide: "defend",
  homeRole: "attack",
  players: [...homePlayers, ...awayPlayers],
  phases: [
    {
      id: "goal-kick-narrow-strikers",
      title: "1. Toppari 3 avaa 1:lle, kärjet kapealla",
      instruction:
        "Toppari 3 avaa maalipotkun 1:lle ja topparit levittävät. Vastustajan kärjet pitävät välin tiiviisti kiinni 6:n ympärillä.",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-3": { to: { x: 50, y: 94 }, facing: "ball" },
        "home-4": { to: { x: 18, y: 94 }, facing: "ball" },
        "away-9": { to: { x: 29, y: 89 }, facing: "ball" },
        "away-10": { to: { x: 39, y: 89 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-3" },
        to: { playerId: "home-1" },
      },
      annotations: [
        {
          type: "gap",
          playerAId: "away-9",
          playerBId: "away-10",
          label: "Väli kiinni",
        },
        {
          type: "runArrow",
          from: { playerId: "home-4" },
          to: { x: 18, y: 94 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-3" },
          to: { x: 50, y: 94 },
        },
      ],
    },
    {
      id: "cb-lifts-halfspace",
      title: "2. Topparit nostavat kärkien sivulle",
      instruction:
        "Kun keskusta on tukossa, 4 ja 3 nostavat välikaistoilla kärkien sivulle etuun. Maalivahti 1 odottaa ja syöttää 4:lle ohi kärjen.",
      durationMs: 1800,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-4": { to: { x: 17, y: 87 }, facing: 25 },
        "home-3": { to: { x: 51, y: 87 }, facing: 335 },
        "home-5": { to: { x: 6, y: 74 }, facing: 40 },
        "home-2": { to: { x: 54, y: 81 }, facing: 320 },
        "home-6": { to: { x: 34, y: 84.5 }, facing: 290 },
        "away-9": { to: { x: 28, y: 90 }, facing: "ball" },
        "away-10": { to: { x: 39, y: 90 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-1" },
        to: { playerId: "home-4" },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-4" },
          to: { x: 17, y: 87 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-3" },
          to: { x: 51, y: 87 },
        },
      ],
    },
    {
      id: "cb-drives-past-line",
      title: "3. Toppari 4 kuljettaa ohi 1. linjan",
      instruction:
        "4 kuljettaa välikaistasta ohi 1. linjan. Kymppi 10 liikkuu vastustajan 7:n ja 6:n taakse etuun niin, että syöttöväli on selvästi auki.",
      durationMs: 1800,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-4": { to: { x: 19, y: 77 }, facing: 10 },
        "home-3": { to: { x: 41, y: 86 }, facing: 340 },
        "home-5": { to: { x: 6, y: 72 }, facing: 50 },
        "home-2": { to: { x: 52, y: 82 }, facing: 315 },
        "home-6": { to: { x: 32, y: 79 }, facing: 320 },
        "home-10": { to: { x: 21, y: 63 }, facing: 190 },
        "home-8": { to: { x: 43, y: 64 }, facing: 230 },
        "home-11": { to: { x: 14, y: 58 }, facing: 110 },
        "away-7": { to: { x: 14, y: 73 }, facing: "ball" },
        "away-6": { to: { x: 27, y: 72 }, facing: "ball" },
        "away-9": { to: { x: 25, y: 85 }, facing: "ball" },
        "away-10": { to: { x: 38, y: 84 }, facing: "ball" },
        "away-8": { to: { x: 38, y: 72 }, facing: "ball" },
      },
      ball: {
        type: "attached",
        playerId: "home-4",
        offset: { x: 0.4, y: -1.3 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-4" },
          to: { x: 19, y: 77 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-10" },
          to: { x: 21, y: 63 },
        },
        {
          type: "gap",
          playerAId: "away-7",
          playerBId: "away-6",
          label: "Väli auki",
        },
      ],
    },
    {
      id: "accelerate-to-ten",
      title: "4. Kiihdytys pystysyötöllä 10:lle",
      instruction:
        "Toppari 4 murtaa linjan 7:n ja 6:n välistä taskuun 10:lle. 8 ja 11 kiihdyttävät ylös — 6 ja 3 suojaavat keskustan.",
      durationMs: 1800,
      autoAdvanceDelayMs: 3000,
      moves: {
        "home-10": { to: { x: 21, y: 62 }, facing: 15 },
        "home-8": { to: { x: 41, y: 57 }, facing: 350 },
        "home-11": { to: { x: 13, y: 53 }, facing: 15 },
        "home-9": { to: { x: 34, y: 52 }, facing: 0 },
        "home-7": { to: { x: 60, y: 57 }, facing: 275 },
        "home-6": { to: { x: 31, y: 77 }, facing: 340 },
        "home-3": { to: { x: 37, y: 85 }, facing: 340 },
        "home-2": { to: { x: 49, y: 80 }, facing: 315 },
        "away-7": { to: { x: 15, y: 71 }, facing: "ball" },
        "away-6": { to: { x: 27, y: 70 }, facing: "ball" },
        "away-4": { to: { x: 25, y: 56 }, facing: "ball" },
        "away-9": { to: { x: 25, y: 81 }, facing: "ball" },
        "away-10": { to: { x: 38, y: 81 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-4" },
        to: { playerId: "home-10" },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-8" },
          to: { x: 41, y: 57 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-11" },
          to: { x: 13, y: 53 },
        },
      ],
    },
  ],
};
