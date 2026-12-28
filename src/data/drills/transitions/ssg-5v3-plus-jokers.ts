import type { Drill } from "../../../schema/drill";

export const ssg5v3PlusJokers: Drill = {
  id: "ssg-5v3-plus-jokers",
  title: "Pienpeli 5v3 + reunajokerit (tilanteenvaihdot)",
  themeId: "transitions",
  secondaryThemes: ["superiority-concepts", "progression"],
  category: "ssg",
  status: "active",
  objective:
    "Yhdistää ylivoimalla eteneminen keskustan ja välikaistojen kautta välittömään 5 sekunnin vastaprässiin ja nopeaan riistohyökkäykseen pienmaaleihin.",
  coachingPoints: [
    "Hyökkäävä 5v3: houkuttele prässi ja pelaa vapaa mies välikaistaan tai reunajokerille.",
    "Pallonmenetyksessä 2 lähintä prässää heti (5 s sääntö) ja katkaisee syötön pienmaaliin.",
    "Riistänyt 3-pelaajan joukkue: etene ensin syöttämällä tai kuljettamalla suoraan pienmaaliin.",
    "Pidä suojaus pallon alla (+1) ja suojaa 10-tasku keskellä.",
  ],
  flow: [
    "Pelataan 24 × 24 m keskialueella, jonka päädyissä on yhteensä 4 pienmaalia ja sivuilla 4 jokeria.",
    "Sininen 5 pelaajan joukkue avaa ja pyrkii etenemään 2–3 syötön ja jokerin kautta yläpään pienmaaleihin.",
    "Punainen 3 pelaajan joukkue prässää yhdessä; riistosta se hyökkää välittömästi kohti alapään pienmaaleja (max 6 s).",
    "Kierrot 3 min jaksoissa, jotta kaikki pelaavat prässäävänä alivoimana ja ylivoimana.",
  ],
  setup: {
    dimensionsLabel: "24 × 24 m (+ pienmaalit)",
    minPlayers: 10,
    idealPlayers: 12,
    maxPlayers: 16,
    durationMin: 22,
    equipmentSummary: [
      "4 pienmaalia",
      "4 oranssia kulmatötsää",
      "Liivit (5 + 3 + 4 jokeria)",
      "Runsaasti palloja päädyissä nopeaan jatkoon",
    ],
  },
  absenceVariations: [
    {
      playerCount: "10–11 pelaajaa",
      adjustment:
        "Pelaa 4v3 + 3 jokeria (10 pel.) tai 5v3 + 3 jokeria (11 pel., yksi jokeri puolellaan ja yksi päädyssä).",
    },
    {
      playerCount: "13–16 pelaajaa",
      adjustment:
        "Pelaa 5v4 + 4 jokeria (13 pel.) tai 6v4 + 4–6 jokeria ja kasvata kenttä 28 × 26 m kokoon.",
    },
  ],
  progressions: [
    "Lisää 4. puolustaja (5v4 + 4J) paineen kasvattamiseksi.",
    "Riistosta tehty maali 5 sekunnin sisällä lasketaan 2 pisteen arvoiseksi.",
  ],
  diagram: {
    pitchMode: "plain",
    cameraBox: { x: 0, y: 0, width: 40, height: 34 },
    homeRole: "attack",
    equipment: {
      zones: [
        {
          x: 8,
          y: 5,
          width: 24,
          height: 24,
          label: "Pienpeli 5v3",
          showDimensions: true,
          cornerCones: "orange",
        },
      ],
      miniGoals: [
        { x: 14, y: 2.5, width: 2.5, rotation: 180 },
        { x: 26, y: 2.5, width: 2.5, rotation: 180 },
        { x: 14, y: 31.5, width: 2.5, rotation: 0 },
        { x: 26, y: 31.5, width: 2.5, rotation: 0 },
      ],
    },
    players: [
      { id: "h-4", team: "home", label: "4", start: { x: 14, y: 25 }, facing: 0 },
      { id: "h-3", team: "home", label: "3", start: { x: 26, y: 25 }, facing: 0 },
      { id: "h-6", team: "home", label: "6", start: { x: 20, y: 21 }, facing: 0 },
      { id: "h-8", team: "home", label: "8", start: { x: 14, y: 14.5 }, facing: 180 },
      { id: "h-10", team: "home", label: "10", start: { x: 24.5, y: 13.5 }, facing: 180 },
      // 3-defender triangle: 1st presser (a-7), 2nd cover (a-9), 3rd controller goal-side (a-11)
      { id: "a-7", team: "away", label: "7", start: { x: 24.5, y: 20.5 }, facing: 165 },
      { id: "a-9", team: "away", label: "9", start: { x: 19, y: 17 }, facing: 175 },
      { id: "a-11", team: "away", label: "11", start: { x: 18, y: 11.2 }, facing: 185 },
      { id: "j-l1", team: "joker", label: "J", start: { x: 5, y: 12 }, facing: 90 },
      { id: "j-l2", team: "joker", label: "J", start: { x: 5, y: 22 }, facing: 90 },
      { id: "j-r1", team: "joker", label: "J", start: { x: 35, y: 12 }, facing: 270 },
      { id: "j-r2", team: "joker", label: "J", start: { x: 35, y: 22 }, facing: 270 },
    ],
    phases: [
      {
        id: "phase-overload",
        title: "Ylivoima 5v3 + reunajokeri",
        instruction:
          "Sininen houkuttelee prässin keskelle ja pelaa välikaistan sekä reunajokerin kautta eteenpäin.",
        durationMs: 1800,
        moves: {
          "h-6": { to: { x: 22, y: 19 } },
          "h-10": { to: { x: 26, y: 10 } },
          "a-7": { to: { x: 24, y: 17 } },
          "a-9": { to: { x: 21, y: 19.5 } },
        },
        balls: [
          {
            type: "inFlight",
            from: { playerId: "h-3" },
            to: { playerId: "h-6" },
          },
        ],
        annotations: [
          {
            type: "passArrow",
            from: { playerId: "h-3" },
            to: { playerId: "h-6" },
          },
          {
            type: "passArrow",
            from: { playerId: "h-6" },
            to: { playerId: "j-r1" },
          },
          {
            type: "runArrow",
            from: { playerId: "h-10" },
            to: { x: 26, y: 10 },
          },
        ],
      },
      {
        id: "phase-transition",
        title: "Riisto ja 5 s vastaprässi",
        instruction:
          "Punainen riistää ja hyökkää heti alapään pienmaaliin; 2 lähintä sinistä prässää välittömästi.",
        durationMs: 1800,
        moves: {
          "a-9": { to: { x: 20.5, y: 21 } },
          "a-7": { to: { x: 25, y: 26 } },
          "a-11": { to: { x: 16, y: 18 } },
          "h-6": { to: { x: 21, y: 20.5 } },
          "h-3": { to: { x: 23.5, y: 23.5 } },
          "h-4": { to: { x: 16, y: 27 } },
        },
        balls: [
          {
            type: "inFlight",
            from: { playerId: "a-9" },
            to: { playerId: "a-7" },
          },
        ],
        annotations: [
          {
            type: "passArrow",
            from: { playerId: "a-9" },
            to: { playerId: "a-7" },
          },
          {
            type: "runArrow",
            from: { playerId: "h-6" },
            to: { x: 21.5, y: 21 },
          },
          {
            type: "runArrow",
            from: { playerId: "h-3" },
            to: { x: 23, y: 23.5 },
          },
        ],
      },
    ],
  },
};
