import type { ThemePlaylist } from "../schema/tactic";

export const THEMES: readonly ThemePlaylist[] = [
  {
    id: "high-press",
    title: "Korkea prässi",
    status: "active",
    tacticIds: ["goal-kick-press-3232"],
  },
  {
    id: "build-up",
    title: "Pelin avaaminen",
    status: "active",
    tacticIds: [
      "build-up-4v2-center",
      "build-up-4v2-halfspace-cb",
      "build-up-5v3-double-pivot",
    ],
  },
  {
    id: "pocket-play",
    title: "Taskupeli",
    status: "active",
    tacticIds: [
      "pocket-front-turn",
      "pocket-back-third-man",
      "pocket-bounce-pass",
    ],
  },
];
