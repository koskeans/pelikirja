import type { Drill } from "../../../schema/drill";

export const rondo4v4Plus4: Drill = {
  id: "rondo-4v4-plus-4",
  title: "Rondo 4v4 + 4 jokeria (taskut ja kolmas pelaaja)",
  themeId: "pocket-play",
  secondaryThemes: ["superiority-concepts", "transitions"],
  category: "rondo",
  status: "active",
  objective:
    "Harjoitella määrällisen ja positionaalisen edun hyödyntämistä, jatkuvaa skannausta sekä kolmannen pelaajan käyttöä ahtaassa taskussa.",
  coachingPoints: [
    "Skannaa ennen syöttöä: kääntyminen etutaskussa vai yhden kosketuksen seinä kolmannelle pelaajalle.",
    "Älä jää samaan pystykaistaan ('ei possujunaa') — tarjoa kulma ja avoin peliasento.",
    "Pallonmenetyksessä 2 lähintä prässää välittömästi (5 s sääntö) ja 3. puolustaja kontrolloi linjaa maali–pelaaja–pallo-kolmiossa.",
    "Jokeri pelaa laadukkaalla 1–2 kosketuksen rytmillä kohti vapaata puolta.",
  ],
  flow: [
    "Pelataan 20 × 16 m alueella: 4 sinistä ja 4 punaista sisällä, 4 keltaista jokeria reunoilla.",
    "Pallollinen joukkue pelaa jokereiden kanssa 8v4-ylivoimalla tavoitteena edetä reunajokerilta toiselle keskustan taskun kautta.",
    "Pisteen saa syöttämällä päätyjokerilta toiselle vähintään yhden sisäpelaajan kautta.",
    "Riistosta roolit vaihtuvat välittömästi ja entinen pallollinen prässää 5 sekuntia.",
  ],
  setup: {
    dimensionsLabel: "20 × 16 m",
    minPlayers: 10,
    idealPlayers: 12,
    maxPlayers: 14,
    durationMin: 18,
    equipmentSummary: [
      "4 keltaista kulmatötsää",
      "4+4 liiviä ja 4 jokeri-liiviä",
      "Vähintään 4 varapalloa reunoille",
    ],
  },
  absenceVariations: [
    {
      playerCount: "10–11 pelaajaa",
      adjustment:
        "Pelaa 4v4 + 2 päätyjokeria (10 pel.) tai 4v4 + 3 jokeria (11 pel.) ja kavenna aluetta 18 × 14 m kokoon.",
    },
    {
      playerCount: "13–14 pelaajaa",
      adjustment:
        "Lisää 1–2 keskijokeria (5v5 + 3 tai 5v5 + 4) ja levennä aluetta 22 × 18 m kokoon.",
    },
  ],
  progressions: [
    "Rajoita reunajokerit 1 kosketukseen, sisäpelaajat vapaat kosketukset.",
    "Lisää sääntö: keskustan taskusta pelattu yhden kosketuksen seinä kolmannelle tuo 2 pistettä.",
  ],
  diagram: {
    pitchMode: "plain",
    cameraBox: { x: 0, y: 0, width: 28, height: 24 },
    homeRole: "attack",
    equipment: {
      zones: [
        {
          x: 4,
          y: 4,
          width: 20,
          height: 16,
          label: "Rondo 4v4 + 4J",
          showDimensions: true,
          cornerCones: "yellow",
        },
      ],
    },
    players: [
      { id: "j-top", team: "joker", label: "J", start: { x: 14, y: 4 }, facing: 180 },
      { id: "j-bottom", team: "joker", label: "J", start: { x: 14, y: 20 }, facing: 0 },
      { id: "j-left", team: "joker", label: "J", start: { x: 4, y: 12 }, facing: 90 },
      { id: "j-right", team: "joker", label: "J", start: { x: 24, y: 12 }, facing: 270 },
      { id: "h-6", team: "home", label: "6", start: { x: 9.5, y: 16.5 }, facing: 0 },
      { id: "h-8", team: "home", label: "8", start: { x: 19, y: 15.5 }, facing: 315 },
      { id: "h-10", team: "home", label: "10", start: { x: 14, y: 12 }, facing: 180 },
      { id: "h-9", team: "home", label: "9", start: { x: 19.5, y: 9.5 }, facing: 225 },
      { id: "a-1", team: "away", label: "6", start: { x: 12.5, y: 16.5 }, facing: 160 },
      { id: "a-2", team: "away", label: "8", start: { x: 16.5, y: 14 }, facing: 200 },
      { id: "a-3", team: "away", label: "4", start: { x: 12, y: 9.5 }, facing: 165 },
      { id: "a-4", team: "away", label: "3", start: { x: 17.5, y: 7.2 }, facing: 195 },
    ],
    phases: [
      {
        id: "static-setup",
        moves: {},
        balls: [
          { type: "attached", playerId: "j-bottom", offset: { x: 0, y: -1.0 } },
        ],
        annotations: [
          {
            type: "marking",
            fromPlayerId: "a-3",
            toPlayerId: "h-10",
          },
          {
            type: "marking",
            fromPlayerId: "a-4",
            toPlayerId: "h-9",
          },
          {
            type: "passArrow",
            from: { playerId: "j-bottom" },
            to: { playerId: "h-10" },
          },
          {
            type: "passArrow",
            from: { playerId: "h-10" },
            to: { playerId: "h-8" },
          },
          {
            type: "passArrow",
            from: { playerId: "h-8" },
            to: { playerId: "j-top" },
          },
        ],
      },
    ],
  },
};
