import type { Drill } from "../../../schema/drill";

export const coneActivationPairs: Drill = {
  id: "cone-activation-pairs",
  title: "Tötsäaktivointi pareittain",
  themeId: "warmup",
  category: "warmup",
  status: "active",
  objective:
    "Valmistaa jalat, suunnanmuutokset ja jatkuva skannaus peliasentoon ennen pallollista päävaihetta.",
  coachingPoints: [
    "Pidä katse ylhäällä ja skannaa parin liike ennen suunnanmuutosta.",
    "Pysy matalassa, tasapainoisessa peliasennossa tötsän kierrossa.",
    "Nosta tempoa nousujohteisesti kierros kierrokselta.",
  ],
  flow: [
    "Pelaajat asettuvat pareittain vastakkaisille aloitustötsille (16 × 14 m alue).",
    "Valmentajan merkistä tai parin aloitteesta juoksu keskitötsälle, terävä suunnanmuutos ja kiihdytys portin läpi.",
    "Kevyt palautushölkkä ulkokautta jonon päähän; 3–4 erilaista liikesarjaa (askeltiheyttä, sivuliikettä, rytminvaihtoa).",
  ],
  setup: {
    dimensionsLabel: "16 × 14 m",
    minPlayers: 6,
    idealPlayers: 12,
    maxPlayers: 20,
    durationMin: 12,
    equipmentSummary: [
      "4 keltaista kulmatötsää",
      "6 värillistä keski- ja porttitötsää",
    ],
  },
  progressions: [
    "Lisää reaktiokäsky värillä (punainen = oikea portti, sininen = vasen portti).",
    "Pari tekee peililiikkeen: hyökkäävä pelaaja valitsee portin ja toinen reagoi perässä.",
  ],
  diagram: {
    pitchMode: "plain",
    cameraBox: { x: 0, y: 0, width: 20, height: 18 },
    homeRole: "attack",
    equipment: {
      zones: [
        {
          x: 2,
          y: 2,
          width: 16,
          height: 14,
          label: "Aktivointialue",
          showDimensions: true,
          cornerCones: "yellow",
        },
      ],
      cones: [
        { x: 10, y: 6, color: "red" },
        { x: 10, y: 12, color: "red" },
        { x: 6, y: 9, color: "blue" },
        { x: 14, y: 9, color: "blue" },
        { x: 6, y: 5, color: "orange" },
        { x: 14, y: 13, color: "orange" },
      ],
    },
    players: [
      { id: "p-a", team: "home", label: "A", start: { x: 4, y: 13 }, facing: 0 },
      { id: "p-b", team: "home", label: "B", start: { x: 4, y: 15 }, facing: 0 },
      { id: "p-c", team: "home", label: "C", start: { x: 16, y: 13 }, facing: 0 },
      { id: "p-d", team: "away", label: "D", start: { x: 4, y: 3.5 }, facing: 180 },
      { id: "p-e", team: "away", label: "E", start: { x: 16, y: 3.5 }, facing: 180 },
      { id: "p-f", team: "away", label: "F", start: { x: 16, y: 5.5 }, facing: 180 },
    ],
    phases: [
      {
        id: "setup",
        moves: {},
        balls: [],
        annotations: [
          {
            type: "runArrow",
            from: { playerId: "p-a" },
            to: { x: 10, y: 12 },
          },
          {
            type: "runArrow",
            from: { x: 10, y: 12 },
            to: { x: 14, y: 9 },
          },
          {
            type: "runArrow",
            from: { playerId: "p-e" },
            to: { x: 10, y: 6 },
          },
          {
            type: "runArrow",
            from: { x: 10, y: 6 },
            to: { x: 6, y: 9 },
          },
        ],
      },
    ],
  },
};
