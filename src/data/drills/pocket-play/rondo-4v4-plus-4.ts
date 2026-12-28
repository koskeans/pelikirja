import type { Drill } from "../../../schema/drill";

export const rondo4v4Plus4: Drill = {
  id: "rondo-4v4-plus-4",
  title: "Hallintapeli 4v4 + 4 neljänneksillä (pelattavaksi liikkuminen)",
  themeId: "pocket-play",
  secondaryThemes: ["superiority-concepts", "progression"],
  category: "positional",
  status: "active",
  objective:
    "Harjoitella pelattavaksi liikkumista (3. hyökkääjän rooli) tyhjiin neljänneksiin, pallollisen pelaajan tuen eri muotoja sekä jatkuvaa skannausta ja kolmannen pelaajan käyttöä.",
  coachingPoints: [
    "3. hyökkääjä liikkuu pelattavaksi tyhjään neljännekseen ajoissa ennen syöttöä — ei seisomista pallon odottelussa.",
    "2. hyökkääjä tarjoaa pallollisen pelaajan tuen eri muodot (leveys, eteenpäin taskuun, tuki pallon alla) pois syöttövarjosta ('ei possujunaa').",
    "Skannaa ennen vastaanottoa: etutaskussa kääntyminen vai yhden kosketuksen seinä kolmannelle pelaajalle.",
    "Puolustuksen pelin keskus: 1. puolustaja ohjaa ja peittää keskustaa, 2. puolustaja tukee, 3. puolustaja kontrolloi maali–pelaaja–pallo-kolmiossa.",
    "Pallonmenetyksessä 2 lähintä prässää välittömästi (5 s sääntö).",
  ],
  flow: [
    "Pelataan 24 × 24 m alueella, joka on jaettu neljään 12 × 12 m neljännekseen: 4 sinistä ja 4 punaista sisällä, 4 keltaista jokeria ulkoreunoilla.",
    "Pallollinen joukkue pelaa jokereiden kanssa 8v4-ylivoimalla tavoitteena vaihtaa neljännestä ja edetä vastakkaiselle jokerille.",
    "Neljännessääntö: jokeri ei saa palauttaa palloa suoraan samaan neljännekseen, josta syöttö tuli — sisäpelaajien on liikuttava pelattavaksi vapaisiin neljänneksiin.",
    "Pisteen saa pelaamalla päätyjokerilta vastakkaiselle jokerille vähintään kahden eri neljänneksen kautta. Riistosta roolit vaihtuvat välittömästi; jokerit kiertävät 2–3 min välein.",
  ],
  setup: {
    dimensionsLabel: "24 × 24 m (neljä 12 × 12 m neljännestä)",
    minPlayers: 10,
    idealPlayers: 12,
    maxPlayers: 16,
    durationMin: 18,
    equipmentSummary: [
      "4 keltaista kulmatötsää ja 5 valkoista jakotötsää neljänneksille",
      "4+4 liiviä ja 4 jokeri-liiviä",
      "Vähintään 4 varapalloa reunoille",
    ],
  },
  absenceVariations: [
    {
      playerCount: "10 pelaajaa (3v3 + 4J)",
      adjustment:
        "Pelaa 3v3 sisällä ja 4 jokeria ulkoreunoilla; tiivistä alue 20 × 20 m kokoon (neljännekset 10 × 10 m).",
    },
    {
      playerCount: "11 pelaajaa (4v4 + 3J)",
      adjustment:
        "Pelaa 4v4 sisällä ja 3 ulkojokerilla (yksi sivureuna jää avoimeksi), jolloin 3. hyökkääjän liike vapaaseen neljännekseen korostuu entisestään.",
    },
    {
      playerCount: "13–14 pelaajaa (4v4 + 4J + kierto)",
      adjustment:
        "Lisää 1 keskijokeri (13 pel.) tai kierrätä 1–2 pelaajaa nopeasti 2 min vuoroissa jokereiden kautta.",
    },
    {
      playerCount: "15–16 pelaajaa (5v5–6v6 + 4J)",
      adjustment:
        "Suurenna kenttä 28 × 28 m kokoon (neljännekset 14 × 14 m) ja pelaa 5v5 + 4J (+ 1 kierto) tai 6v6 + 4J.",
    },
  ],
  progressions: [
    "Rajoita reunajokerit 1 kosketukseen (sisäpelaajilla vapaat kosketukset tyhjään tilaan kuljettamista varten).",
    "Lisää sääntö: samassa neljänneksessä saa olla kerrallaan enintään 2 oman joukkueen pelaajaa (pakottaa jatkuvaan tilantäyttöön).",
    "Yhden kosketuksen seinä kolmannelle pelaajalle tyhjään neljännekseen tuo tuplapisteen.",
    "Jos pallon menettänyt joukkue riistää pallon takaisin 5 sekunnin vastaprässillä, joukkue saa lisäpisteen.",
  ],
  diagram: {
    pitchMode: "plain",
    cameraBox: { x: 0, y: 0, width: 32, height: 32 },
    homeRole: "attack",
    equipment: {
      zones: [
        {
          x: 4,
          y: 4,
          width: 12,
          height: 12,
          label: "12 × 12 m",
        },
        {
          x: 16,
          y: 4,
          width: 12,
          height: 12,
        },
        {
          x: 4,
          y: 16,
          width: 12,
          height: 12,
        },
        {
          x: 16,
          y: 16,
          width: 12,
          height: 12,
        },
      ],
      cones: [
        { x: 4, y: 4, color: "yellow" },
        { x: 28, y: 4, color: "yellow" },
        { x: 4, y: 28, color: "yellow" },
        { x: 28, y: 28, color: "yellow" },
        { x: 16, y: 4, color: "white" },
        { x: 16, y: 28, color: "white" },
        { x: 4, y: 16, color: "white" },
        { x: 28, y: 16, color: "white" },
        { x: 16, y: 16, color: "white" },
      ],
    },
    players: [
      { id: "j-top", team: "joker", label: "J", start: { x: 16, y: 2.6 }, facing: 180 },
      { id: "j-bottom", team: "joker", label: "J", start: { x: 16, y: 29.4 }, facing: 0 },
      { id: "j-left", team: "joker", label: "J", start: { x: 2.6, y: 16 }, facing: 90 },
      { id: "j-right", team: "joker", label: "J", start: { x: 29.4, y: 16 }, facing: 270 },
      { id: "h-6", team: "home", label: "6", start: { x: 10.5, y: 22.5 }, facing: 135 },
      { id: "h-8", team: "home", label: "8", start: { x: 21.5, y: 22.0 }, facing: 335 },
      { id: "h-10", team: "home", label: "10", start: { x: 11.8, y: 12.2 }, facing: 140 },
      { id: "h-9", team: "home", label: "9", start: { x: 19.5, y: 13.5 }, facing: 45 },
      { id: "a-1", team: "away", label: "6", start: { x: 12.4, y: 19.6 }, facing: 215 },
      { id: "a-2", team: "away", label: "8", start: { x: 16.5, y: 17.5 }, facing: 205 },
      { id: "a-3", team: "away", label: "4", start: { x: 13.4, y: 8.8 }, facing: 190 },
      { id: "a-4", team: "away", label: "3", start: { x: 18.8, y: 9.0 }, facing: 195 },
    ],
    phases: [
      {
        id: "static-setup",
        moves: {},
        balls: [
          { type: "attached", playerId: "h-6", offset: { x: 0.7, y: 0.8 } },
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
            from: { playerId: "h-6" },
            to: { playerId: "j-bottom" },
          },
          {
            type: "passArrow",
            from: { playerId: "j-bottom" },
            to: { playerId: "h-8" },
          },
          {
            type: "runArrow",
            from: { playerId: "h-9" },
            to: { x: 23.5, y: 8.2 },
            via: { x: 22.2, y: 11.4 },
          },
          {
            type: "passArrow",
            from: { playerId: "h-8" },
            to: { x: 23.5, y: 8.2 },
          },
        ],
      },
    ],
  },
};
