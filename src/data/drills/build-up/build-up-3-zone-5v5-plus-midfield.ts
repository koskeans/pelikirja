import type { Drill } from "../../../schema/drill";

export const buildUp3Zone5v5PlusMidfield: Drill = {
  id: "build-up-3-zone-5v5-plus-midfield",
  title: "Pelin avaaminen 3 vyöhykkeellä (2MV + 5v5 + 2v2+J)",
  themeId: "build-up",
  secondaryThemes: ["progression", "transitions"],
  category: "positional",
  status: "active",
  objective:
    "Harjoitella pelin avaamista maalivahdilta korkean prässin ohi keskivyöhykkeen ylivoimaan (2v2+J), linjan murtamista sekä puolustamisen rooleja (paine, tuki ja kontrollointi).",
  coachingPoints: [
    "Luo ylivoima avausvyöhykkeellä (MV + 5v5) kuljettamalla tyhjään tilaan tai liikkumalla syöttövarjosta pois — ei possujunaa.",
    "Murra prässilinja keskustan tai välikaistan kautta keskivyöhykkeen 2v2+J-ylivoimaan (etutaskussa käänny, takataskussa 1 kosketuksen seinä kolmannelle).",
    "Puolustamisen roolit: 1. puolustaja antaa paineen, 2. sulkee syöttölinjat ja 3. puolustaja (keskivyöhykkeen topparit 4 ja 3) sijoittuu maali–pelaaja–pallo-kolmioon hyökkääjän ja oman maalin väliin vartioiden ja kontrolloiden selustaa.",
    "Hyödynnä kolmannen pelaajan liike ja ajoita pystyjuoksu hyökkäysvyöhykkeelle (paitsiosääntö aktiivinen).",
    "Pidä kova tempo: pallo lähtee aina heti maalivahdilta, lasketaan maalit ja pallonmenetyksessä 2 lähintä prässää välittömästi (5 s sääntö).",
  ],
  flow: [
    "Pelataan 58 × 30 m kentällä: päätyalueet 30 × 24 m ja keskivyöhyke 30 × 10 m; molemmissa päädyissä on iso maali ja maalivahti.",
    "Avausvyöhykkeellä pelataan 5v5 + maalivahti (ylivoima avaajalla), keskivyöhykkeellä 2v2 + keltainen keskijokeri (J) ja hyökkäysvyöhykkeellä viimeistellään maalivahtia vastaan.",
    "Pallo lähtee jokaisen maalin tai ulosmenon jälkeen välittömästi maalivahdilta korkean tempon säilyttämiseksi.",
    "Lasketaan maalit ja pelataan kovatehoisia 4–5 minuutin jaksoja lyhyellä palautuksella; riistosta prässäävä joukkue saa hyökätä heti vastustajan maalia kohti.",
  ],
  setup: {
    dimensionsLabel: "58 × 30 m (24 + 10 + 24 m)",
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
        "Pidä 5v5 päätyalueella ja pelaa keskivyöhykkeellä pelkällä keskijokerilla (2 MV + 5v5 + J).",
    },
    {
      playerCount: "11–12 pelaajaa",
      adjustment:
        "Pelaa 2 MV + 4v4 + keskijokeri (11 pel., 12. pelaaja kiertävänä vaihtona tai 5v4+J) ja tiivistä kenttä 46 × 26 m kokoon.",
    },
    {
      playerCount: "Maalivahdit poissa",
      adjustment:
        "Korvaa isot maalit ja maalivahdit päätyjokerilla ja kahdella pienmaalilla kummassakin päädyssä; pallo lähtee aina päätyjokerilta.",
    },
  ],
  progressions: [
    "Jos kenttätilaa on riittävästi: pelaa sama harjoite 16-alueen (boksin) kanssa niin, että jokainen hyökkäys käynnistyy maalipotkusta.",
    "Kosketusrajoitus hyökkäysvyöhykkeellä (esim. max 2 kosketusta tai yhden kosketuksen viimeistely).",
    "Paitsiosääntö voimassa hyökkäysvyöhykkeellä — palkitsee oikea-aikaisen juoksun linjan taakse.",
    "Porrastettu pisteytys: omalta avausvyöhykkeeltä rakennettu maali 1 p, keskivyöhykkeen riistosta 2 p ja hyökkäysvyöhykkeen riistosta 3 p.",
  ],
  diagram: {
    pitchMode: "plain",
    cameraBox: { x: 16, y: 20, width: 36, height: 64 },
    homeRole: "attack",
    equipment: {
      zones: [
        {
          x: 19,
          y: 23,
          width: 30,
          height: 24,
          label: "Hyökkäysvyöhyke · 30 × 24 m",
          cornerCones: "yellow",
        },
        {
          x: 19,
          y: 47,
          width: 30,
          height: 10,
          label: "Keskivyöhyke 2v2+J · 10 m",
          cornerCones: "orange",
        },
        {
          x: 19,
          y: 57,
          width: 30,
          height: 24,
          label: "Avausvyöhyke 5v5 · 30 × 24 m",
          cornerCones: "yellow",
        },
      ],
      miniGoals: [
        { x: 34, y: 23, width: 7.32, rotation: 180 },
        { x: 34, y: 81, width: 7.32, rotation: 0 },
      ],
    },
    players: [
      // Bottom build-up zone (30 × 24 m, y: 57..81): Home MV + 5v5
      { id: "home-mv", team: "home", label: "MV", start: { x: 34, y: 79.2 }, facing: 0 },
      { id: "home-4", team: "home", label: "4", start: { x: 26, y: 74 }, facing: 0 },
      { id: "home-3", team: "home", label: "3", start: { x: 42, y: 74 }, facing: 0 },
      { id: "home-5", team: "home", label: "5", start: { x: 21.5, y: 66 }, facing: 45 },
      { id: "home-2", team: "home", label: "2", start: { x: 46.5, y: 66 }, facing: 315 },
      { id: "home-6", team: "home", label: "6", start: { x: 34, y: 67.5 }, facing: 0 },
      // Away high press (1st defenders 9 & 10, 2nd covering defenders 7, 11, 8 — all goal-side)
      { id: "away-9", team: "away", label: "9", start: { x: 29.5, y: 70.5 }, facing: 160 },
      { id: "away-10", team: "away", label: "10", start: { x: 38.5, y: 70.5 }, facing: 200 },
      { id: "away-7", team: "away", label: "7", start: { x: 24.5, y: 62.5 }, facing: 190 },
      { id: "away-11", team: "away", label: "11", start: { x: 43.5, y: 62.5 }, facing: 170 },
      { id: "away-8", team: "away", label: "8", start: { x: 34, y: 62.5 }, facing: 180 },
      // Middle zone (30 × 10 m, y: 47..57): 2v2 + J
      // Away 4 & 3 hold 3rd-defender controlling role strictly goal-side in the goal-player-ball triangle
      { id: "joker-1", team: "joker", label: "J", start: { x: 34, y: 55.2 }, facing: 180 },
      { id: "home-8", team: "home", label: "8", start: { x: 25.5, y: 54.5 }, facing: 45 },
      { id: "home-10", team: "home", label: "10", start: { x: 42.5, y: 54.5 }, facing: 315 },
      { id: "away-4", team: "away", label: "4", start: { x: 29, y: 50.2 }, facing: 160 },
      { id: "away-3", team: "away", label: "3", start: { x: 39, y: 50.2 }, facing: 200 },
      // Top attacking zone (30 × 24 m, y: 23..47): Away MV
      { id: "away-mv", team: "away", label: "MV", start: { x: 34, y: 26.8 }, facing: 180 },
    ],
    phases: [
      {
        id: "setup",
        moves: {},
        balls: [
          { type: "attached", playerId: "home-mv", offset: { x: 0, y: -1.0 } },
        ],
        annotations: [
          {
            type: "marking",
            fromPlayerId: "away-4",
            toPlayerId: "home-8",
          },
          {
            type: "marking",
            fromPlayerId: "away-3",
            toPlayerId: "home-10",
          },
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
            to: { x: 41, y: 36 },
            via: { x: 45, y: 46 },
          },
        ],
      },
    ],
  },
};
