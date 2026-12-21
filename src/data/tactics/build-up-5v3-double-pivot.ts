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
    // Open passing lanes to wide fullbacks #5/#2 at start; wingers #11/#7 start inside (no conga line)
    "home-6": { start: { x: 25, y: 84 }, focus: true, facing: 215 },
    "home-8": { start: { x: 43, y: 80 }, focus: true, facing: 225 },
    "home-11": { start: { x: 15, y: 62 }, focus: true, facing: 120 },
    "home-10": { start: { x: 34, y: 66 }, focus: true, facing: 180 },
    "home-7": { start: { x: 53, y: 62 }, focus: true, facing: 240 },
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
        "home-3": { to: { x: 50, y: 93 }, facing: 340 },
        "home-2": { to: { x: 62, y: 81 }, facing: 295 },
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
      title: "3. 1 pelaa 8:lle — 2 kaventaa, 7 levittää",
      instruction:
        "1 syöttää vapaaseen rakoon 8:lle. Vastustajan 10 on selässä, joten 8 ei käänny — pakki 2 kaventaa välikaistaan seinäksi ja laituri 7 levittää laitaan.",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-8": { to: { x: 43, y: 82 }, facing: 95 },
        "home-2": { to: { x: 55, y: 82 }, facing: 335 },
        "home-3": { to: { x: 48, y: 92 }, facing: 10 },
        "home-4": { to: { x: 22, y: 92 }, facing: 20 },
        "home-5": { to: { x: 14, y: 84 }, facing: 35 },
        "home-6": { to: { x: 27, y: 84 }, facing: 45 },
        "home-11": { to: { x: 7, y: 61 }, facing: 110 },
        "home-7": { to: { x: 62, y: 60 }, facing: 255 },
        "home-10": { to: { x: 38, y: 65 }, facing: 155 },
        "away-10": { to: { x: 42, y: 77 }, facing: "ball" },
        "away-11": { to: { x: 48, y: 85 }, facing: "ball" },
        "away-9": { to: { x: 31, y: 86 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-1" },
        to: { playerId: "home-8" },
      },
      annotations: [
        {
          type: "marking",
          fromPlayerId: "away-10",
          toPlayerId: "home-8",
        },
        {
          type: "runArrow",
          from: { playerId: "home-2" },
          to: { x: 55, y: 82 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-7" },
          to: { x: 62, y: 60 },
        },
      ],
    },
    {
      id: "one-touch-layoff-to-two",
      title: "4. 8 pudottaa yhdellä pakille 2",
      instruction:
        "8 pelaa yhdellä kosketuksella seinän vapaalle 2:lle. Topparit 4 ja 3 sekä 5 ja 6 jäävät suojaamaan vastahyökkäystä.",
      durationMs: 1600,
      autoAdvanceDelayMs: 2500,
      moves: {
        "home-2": { to: { x: 54, y: 79 }, facing: 350 },
        "home-3": { to: { x: 46, y: 90 }, facing: 0 },
        "home-10": { to: { x: 39, y: 65 }, facing: 135 },
        "home-7": { to: { x: 63, y: 58 }, facing: 300 },
        "away-7": { to: { x: 18, y: 86 }, facing: "ball" },
        "away-9": { to: { x: 31, y: 84 }, facing: "ball" },
        "away-11": { to: { x: 49, y: 82 }, facing: "ball" },
        "away-10": { to: { x: 44, y: 78 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-8" },
        to: { playerId: "home-2" },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-2" },
          to: { x: 54, y: 79 },
        },
      ],
    },
    {
      id: "two-drives-halfspace",
      title: "5. Pakki 2 haastaa välikaistaa pitkin ylös",
      instruction:
        "2 lähtee haastamaan välikaistaa pitkin ylös 7:n pitäessä leveyden. Neljä pelaajaa (5, 4, 3, 6) suojaa selustan vastahyökkäyksiltä.",
      durationMs: 1800,
      autoAdvanceDelayMs: 3000,
      moves: {
        "home-2": { to: { x: 51, y: 69 }, facing: 350 },
        "home-8": { to: { x: 42, y: 76 }, facing: 25 },
        "home-10": { to: { x: 37, y: 63 }, facing: 40 },
        "home-7": { to: { x: 63, y: 54 }, facing: 330 },
        "home-9": { to: { x: 35, y: 52 }, facing: 0 },
        "home-3": { to: { x: 44, y: 86 }, facing: 0 },
        "home-4": { to: { x: 25, y: 88 }, facing: 15 },
        "home-5": { to: { x: 16, y: 82 }, facing: 35 },
        "home-6": { to: { x: 32, y: 80 }, facing: 30 },
        "away-7": { to: { x: 19, y: 80 }, facing: "ball" },
        "away-9": { to: { x: 32, y: 81 }, facing: "ball" },
        "away-11": { to: { x: 47, y: 79 }, facing: "ball" },
        "away-10": { to: { x: 46, y: 72 }, facing: "ball" },
        "away-6": { to: { x: 37, y: 68 }, facing: "ball" },
        "away-3": { to: { x: 60, y: 56 }, facing: "ball" },
        "away-5": { to: { x: 43, y: 56 }, facing: "ball" },
      },
      ball: {
        type: "attached",
        playerId: "home-2",
        offset: { x: -0.3, y: -1.3 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-2" },
          to: { x: 51, y: 69 },
        },
        {
          type: "runArrow",
          from: { playerId: "home-7" },
          to: { x: 63, y: 54 },
        },
      ],
    },
  ],
};
