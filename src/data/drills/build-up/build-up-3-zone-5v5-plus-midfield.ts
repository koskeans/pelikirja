import type { Drill } from "../../../schema/drill";

export const buildUp3Zone5v5PlusMidfield: Drill = {
  id: "build-up-3-zone-5v5-plus-midfield",
  title: "Pelin avaaminen 3 vyöhykkeellä (2MV + 5v5 + 2v2+J)",
  themeId: "build-up",
  secondaryThemes: ["progression", "transitions"],
  category: "positional",
  status: "active",
  objective:
    "Harjoitella pelin avaamista maalivahdilta korkean prässin ohi keskivyöhykkeen ylivoimaan (2v2+J), linjan murtamista ja kovatehoista etenemistä maalintekoon.",
  coachingPoints: [
    "Luo ylivoima avausvyöhykkeellä (MV + 5v5) kuljettamalla tyhjään tilaan tai liikkumalla syöttövarjosta pois — ei possujunaa.",
    "Murra prässilinja keskustan tai välikaistan kautta keskivyöhykkeen 2v2+J-ylivoimaan (etutaskussa käänny, takataskussa 1 kosketuksen seinä kolmannelle).",
    "Hyödynnä kolmannen pelaajan liike ja ajoita pystyjuoksu hyökkäysvyöhykkeelle (paitsiosääntö aktiivinen).",
    "Pidä kova tempo: pallo lähtee aina heti maalivahdilta, lasketaan maalit ja pallonmenetyksessä 2 lähintä prässää välittömästi (5 s sääntö).",
  ],
  flow: [
    "Pelataan 48 × 30 m kentällä, joka on jaettu kolmeen 16 m vyöhykkeeseen; molemmissa päädyissä on iso maali ja maalivahti.",
    "Avausvyöhykkeellä pelataan 5v5 + maalivahti (ylivoima avaajalla), keskivyöhykkeellä 2v2 + keltainen keskijokeri (J) ja hyökkäysvyöhykkeellä viimeistellään maalivahtia vastaan.",
    "Pallo lähtee jokaisen maalin tai ulosmenon jälkeen välittömästi maalivahdilta korkean tempon säilyttämiseksi.",
    "Lasketaan maalit ja pelataan kovatehoisia 4–5 minuutin jaksoja lyhyellä palautuksella; riistosta prässäävä joukkue saa hyökätä heti vastustajan maalia kohti.",
  ],
  setup: {
    dimensionsLabel: "48 × 30 m (3 × 16 m vyöhyke)",
    minPlayers: 11,
    idealPlayers: 17,
    maxPlayers: 18,
    durationMin: 24,
    equipmentSummary: [
      "2 isoa maalia (tai 4 pienmaalia jos maalivahdit poissa)",
      "12 tötsää (ulkorajat ja 2 vyöhykerajaa)",
      "Liivit (7 + 7 + 1 jokeri-liivi)",
      "Runsaasti varapalloja molemmilla maaleilla",
    ],
  },
  absenceVariations: [
    {
      playerCount: "15 pelaajaa",
      adjustment:
        "Pidä 5v5 päätyalueella ja muuta keskivyöhyke 1v1 + keskijokeri -muotoon (2 MV + 5v5 + 1v1 + J).",
    },
    {
      playerCount: "13 pelaajaa",
      adjustment:
        "Pidä 5v5 päätyalueella ja pelaa keskivyöhykkeellä pelkällä keskijokerilla (2 MV + 5v5 + J); kavenna keskivyöhykettä tarvittaessa 12 metriin.",
    },
    {
      playerCount: "11–12 pelaajaa",
      adjustment:
        "Pelaa 2 MV + 4v4 + keskijokeri (11 pel., 12. pelaaja kiertävänä vaihtona tai 5v4+J) ja tiivistä kenttä 42 × 26 m kokoon.",
    },
    {
      playerCount: "Maalivahdit poissa",
      adjustment:
        "Korvaa isot maalit ja maalivahdit päätyjokerilla ja kahdella pienmaalilla kummassakin päädyssä; pallo lähtee aina päätyjokerilta.",
    },
  ],
  progressions: [
    "Kosketusrajoitus hyökkäysvyöhykkeellä (esim. max 2 kosketusta tai yhden kosketuksen viimeistely).",
    "Paitsiosääntö voimassa hyökkäysvyöhykkeellä — palkitsee oikea-aikaisen juoksun linjan taakse.",
    "Porrastettu pisteytys: omalta avausvyöhykkeeltä rakennettu maali 1 p, keskivyöhykkeen riistosta 2 p ja hyökkäysvyöhykkeen riistosta 3 p.",
  ],
  diagram: {
    pitchMode: "plain",
    cameraBox: { x: 16, y: 24, width: 36, height: 56 },
    homeRole: "attack",
    equipment: {
      zones: [
        {
          x: 19,
          y: 28,
          width: 30,
          height: 16,
          label: "Hyökkäysvyöhyke (paitsio)",
          cornerCones: "yellow",
        },
        {
          x: 19,
          y: 44,
          width: 30,
          height: 16,
          label: "Keskivyöhyke 2v2 + J",
          cornerCones: "orange",
        },
        {
          x: 19,
          y: 60,
          width: 30,
          height: 16,
          label: "Avausvyöhyke 5v5",
          showDimensions: true,
          cornerCones: "yellow",
        },
      ],
      miniGoals: [
        { x: 34, y: 28, width: 7.32, rotation: 180 },
        { x: 34, y: 76, width: 7.32, rotation: 0 },
      ],
    },
    players: [
      // Bottom build-up zone (Home MV + 5v5)
      { id: "home-mv", team: "home", label: "MV", start: { x: 34, y: 74.5 }, facing: 0 },
      { id: "home-4", team: "home", label: "4", start: { x: 26, y: 71 }, facing: 0 },
      { id: "home-3", team: "home", label: "3", start: { x: 42, y: 71 }, facing: 0 },
      { id: "home-5", team: "home", label: "5", start: { x: 21.5, y: 65 }, facing: 45 },
      { id: "home-2", team: "home", label: "2", start: { x: 46.5, y: 65 }, facing: 315 },
      { id: "home-6", team: "home", label: "6", start: { x: 34, y: 65.5 }, facing: 0 },
      { id: "away-9", team: "away", label: "9", start: { x: 30, y: 68 }, facing: 160 },
      { id: "away-10", team: "away", label: "10", start: { x: 38, y: 68 }, facing: 200 },
      { id: "away-7", team: "away", label: "7", start: { x: 24.5, y: 63 }, facing: 190 },
      { id: "away-11", team: "away", label: "11", start: { x: 43.5, y: 63 }, facing: 170 },
      { id: "away-8", team: "away", label: "8", start: { x: 34, y: 62 }, facing: 180 },
      // Middle zone (2v2 + J)
      { id: "joker-1", team: "joker", label: "J", start: { x: 34, y: 52 }, facing: 180 },
      { id: "home-8", team: "home", label: "8", start: { x: 26.5, y: 55 }, facing: 45 },
      { id: "home-10", team: "home", label: "10", start: { x: 41.5, y: 49 }, facing: 315 },
      { id: "away-4", team: "away", label: "4", start: { x: 29, y: 48.5 }, facing: 180 },
      { id: "away-3", team: "away", label: "3", start: { x: 39, y: 55 }, facing: 180 },
      // Top attacking zone (Away MV)
      { id: "away-mv", team: "away", label: "MV", start: { x: 34, y: 29.5 }, facing: 180 },
    ],
    phases: [
      {
        id: "setup",
        moves: {},
        balls: [
          { type: "attached", playerId: "home-mv", offset: { x: 0, y: -1.1 } },
        ],
        annotations: [
          {
            type: "passArrow",
            from: { playerId: "home-mv" },
            to: { playerId: "home-3" },
          },
          {
            type: "passArrow",
            from: { playerId: "home-3" },
            to: { playerId: "home-2" },
          },
          {
            type: "passArrow",
            from: { playerId: "home-2" },
            to: { playerId: "joker-1" },
          },
          {
            type: "passArrow",
            from: { playerId: "joker-1" },
            to: { playerId: "home-10" },
          },
          {
            type: "runArrow",
            from: { playerId: "home-10" },
            to: { x: 37, y: 36 },
          },
        ],
      },
    ],
  },
};
