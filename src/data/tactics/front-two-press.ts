import type { Tactic } from "../../schema/tactic";
import { createFormation } from "../formations";

const homePlayers = createFormation("home-4-4-2", {
  include: ["home-6", "home-7", "home-8", "home-9", "home-10", "home-11"],
  overrides: {
    "home-9": { start: { x: 40, y: 31 }, focus: true },
    "home-10": { start: { x: 28, y: 31 }, focus: true },
    "home-11": { start: { x: 14, y: 44 }, focus: true },
    "home-6": { start: { x: 27, y: 48 } },
    "home-8": { start: { x: 42, y: 48 } },
    "home-7": { start: { x: 55, y: 45 } },
  },
});

const awayPlayers = createFormation("away-4-4-2", {
  include: ["away-1", "away-2", "away-3", "away-4", "away-5", "away-6", "away-8"],
  overrides: {
    "away-4": { start: { x: 23, y: 17 }, focus: true },
    "away-2": { start: { x: 9, y: 25 }, focus: true },
    "away-6": { start: { x: 34, y: 33 } },
  },
});

export const frontTwoPress: Tactic = {
  id: "front-two-press",
  title: "Kahden hyökkääjän prässi",
  pitchMode: "half",
  halfSide: "attack",
  homeRole: "defend",
  players: [...homePlayers, ...awayPlayers],
  phases: [
    {
      id: "trigger-pass",
      title: "1. Syöttö topparille",
      instruction:
        "Hyökkääjät 9 ja 10 pitävät välinsä tiiviinä keskellä, kun maalivahti avaa topparille 4.",
      durationMs: 1600,
      autoAdvanceDelayMs: 2500,
      moves: {
        "away-4": { to: { x: 21, y: 19 } },
        "home-10": { to: { x: 27, y: 29 } },
        "home-9": { to: { x: 38, y: 29 } },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "away-1" },
        to: { playerId: "away-4" },
      },
      annotations: [
        {
          type: "gap",
          playerAId: "home-10",
          playerBId: "home-9",
          label: "Väli kiinni",
        },
      ],
    },
    {
      id: "near-forward-press",
      title: "2. Lähempi iskee pallolliseen",
      instruction:
        "Pelaaja 10 prässää kaarevalla juoksulla topparia 4 ja ohjaa pelin laitaan. Pelaaja 9 peittää syötön keskelle.",
      durationMs: 1900,
      autoAdvanceDelayMs: 2800,
      moves: {
        "away-4": { to: { x: 19, y: 21 }, facing: { playerId: "away-2" } },
        "home-10": {
          to: { x: 23, y: 23 },
          via: { x: 28, y: 25 },
          facing: { playerId: "away-4" },
        },
        "home-9": { to: { x: 34, y: 27 }, facing: { playerId: "away-4" } },
        "home-11": { to: { x: 13, y: 36 }, facing: { playerId: "away-2" } },
        "home-6": { to: { x: 28, y: 41 }, facing: "ball" },
      },
      ball: {
        type: "attached",
        playerId: "away-4",
        offset: { x: -0.8, y: 1.2 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-10" },
          to: { x: 23, y: 23 },
          via: { x: 28, y: 25 },
        },
        {
          type: "gap",
          playerAId: "home-10",
          playerBId: "home-9",
        },
        {
          type: "marking",
          fromPlayerId: "home-9",
          toPlayerId: "away-6",
        },
      ],
    },
    {
      id: "trap-wide",
      title: "3. Laitaloukku",
      instruction:
        "Toppari pakotetaan laitaan pelaajalle 2. Laituri 11 sulkee etenemisen ja 10 estää palautuksen keskelle.",
      durationMs: 1800,
      autoAdvanceDelayMs: 3000,
      moves: {
        "away-2": { to: { x: 8, y: 28 }, facing: 155 },
        "home-11": { to: { x: 11, y: 30 }, facing: { playerId: "away-2" } },
        "home-10": { to: { x: 19, y: 24 }, facing: { playerId: "away-2" } },
        "home-9": { to: { x: 32, y: 31 }, facing: { playerId: "away-2" } },
        "home-6": { to: { x: 26, y: 38 }, facing: "ball" },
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
          to: { x: 11, y: 30 },
        },
        {
          type: "marking",
          fromPlayerId: "home-10",
          toPlayerId: "away-4",
        },
        {
          type: "marking",
          fromPlayerId: "home-9",
          toPlayerId: "away-6",
        },
      ],
    },
  ],
};
