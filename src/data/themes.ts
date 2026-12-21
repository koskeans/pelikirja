import type { ThemePlaylist } from "../schema/tactic";

export const THEMES: readonly ThemePlaylist[] = [
  {
    id: "high-press",
    title: "Korkea prässi",
    summary:
      "3-2-3-2 prässi: riistä ensin ja estä selustaan pelaaminen — prässätään yhdessä ja suljetaan keskusta.",
    status: "active",
    tacticIds: ["goal-kick-press-3232"],
  },
  {
    id: "build-up",
    title: "Pelin avaaminen",
    summary:
      "Luo ylivoima 1. linjaan (4v2 tai 5v3), etene keskustasta tai välikaistoista ja suojaa pallon alla.",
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
    summary:
      "Skannaa tila ennen vastaanottoa: etutaskussa käänny, takataskusta seinä kolmannelle, linjassa käyttöpallo.",
    status: "active",
    tacticIds: [
      "pocket-front-turn",
      "pocket-back-third-man",
      "pocket-bounce-pass",
    ],
  },
  {
    id: "superiority-concepts",
    title: "Edun käsitteet",
    summary:
      "Luo ohitettavaan linjaan etu kuljettamalla tai liikkumalla: määrällinen, positionaalinen, dynaaminen tai laadullinen etu.",
    status: "active",
    tacticIds: [
      "advantage-numerical",
      "advantage-positional",
      "advantage-dynamic",
      "advantage-qualitative",
    ],
  },
];

export const THEMES_BY_ID: Readonly<Record<string, ThemePlaylist>> =
  Object.fromEntries(THEMES.map((t) => [t.id, t]));

export function getThemeForTactic(tacticId: string): ThemePlaylist | undefined {
  return THEMES.find((t) => t.tacticIds.includes(tacticId));
}
