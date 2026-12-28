import type { Drill } from "../../../schema/drill";

export const ssg3v3FourCorners: Drill = {
  id: "ssg-3v3-four-corners",
  title: "Kulmapeli 3v3–4v4 (pelattavaksi liikkuminen ja neljä kulmaa)",
  themeId: "pocket-play",
  secondaryThemes: ["progression", "transitions"],
  category: "ssg",
  status: "active",
  objective:
    "Harjoitella pelattavaksi liikkumista (3. hyökkääjän rooli) vapaisiin kulmaruutuihin, pallollisen pelaajan tuen eri muotoja sekä painopisteen vaihtoa ilman jokereita.",
  coachingPoints: [
    "3. hyökkääjä ajoittaa terävän liikkeen tyhjään kulmaruutuun syötön hetkellä — ruudussa ei saa odottaa valmiina.",
    "2. hyökkääjä avaa pallollisen pelaajan tuen eri muodot (leveys, eteenpäin, tuki pallon alla) pois syöttövarjosta ('ei possujunaa').",
    "Jatkuva skannaus ennen vastaanottoa: kun yksi kulma suljetaan, vaihda painopiste nopeasti vastakkaiseen kulmaan.",
    "Puolustuksen pelin keskus: 1. puolustaja prässää ja ohjaa, 2. puolustaja tukee, 3. puolustaja kontrolloi kauimmaisia kulmia maali–pelaaja–pallo-kolmiossa.",
    "Pallonmenetyksessä 2 lähintä prässää välittömästi (5 s sääntö) ja riistosta edetään heti tyhjään kulmaan.",
  ],
  flow: [
    "Pelataan 22 × 22 m neliössä, jonka jokaisessa neljässä kulmassa on 4 × 4 m kulmaruutu. Pelataan tasalukuisena 3v3 (tai 4v4) ilman jokereita.",
    "Pisteen saa syöttämällä pallon tyhjään kulmaruutuun juoksevalle joukkuetoverille, joka ottaa pallon hallitusti haltuun ruudun sisällä.",
    "Kulmaruudussa ei saa odottaa paikallaan eikä samaan kulmaan saa tehdä kahta pistettä peräkkäin — pisteen jälkeen pallo pelataan ulos ja haetaan uusi kulma.",
    "Riistosta peli jatkuu välittömästi ilman pysähdystä; pallon menettänyt joukkue käynnistää 5 sekunnin vastaprässin.",
  ],
  setup: {
    dimensionsLabel: "22 × 22 m (kulmaruudut 4 × 4 m)",
    minPlayers: 6,
    idealPlayers: 6,
    maxPlayers: 10,
    durationMin: 16,
    equipmentSummary: [
      "4 keltaista ulkokulmatötsää ja 12 oranssia tötsää kulmaruuduille",
      "3–5 liiviä per joukkue (ei jokereita)",
      "Vähintään 4 varapalloa kentän reunoille",
    ],
  },
  absenceVariations: [
    {
      playerCount: "6 pelaajaa (3v3)",
      adjustment:
        "Perusmuoto 22 × 22 m kentällä (4 × 4 m kulmaruudut). Selkeät 1.–3. hyökkääjän ja 1.–3. puolustajan roolit.",
    },
    {
      playerCount: "7 pelaajaa (3v3 + 1 vaihto)",
      adjustment:
        "Pelaa 3v3 ilman jokeria nopealla 1–2 min kierrolla tai vaihtamalla 2 pisteen välein, jotta peli pysyy tasalukuisena.",
    },
    {
      playerCount: "8 pelaajaa (4v4 tai 3v3 + 1+1 pääty)",
      adjustment:
        "Pelaa 4v4 sisällä (24 × 24 m) tai ota käyttöön Espanjalaiset kulmat: 3v3 sisällä + 1 oma päätypelaaja kummallekin joukkueelle vastakkaisilla päädyillä.",
    },
    {
      playerCount: "9–10 pelaajaa (4v4 + 1+1 / 3v3 + 2+2)",
      adjustment:
        "Maksimikoko 5v5 (26 × 26 m): 4v4 sisällä + 1+1 omaa päätypelaajaa tai 3v3 sisällä + 2+2 omaa päätypelaajaa. Yli 10 pelaajalla jaa kahteen 3v3-kenttään.",
    },
  ],
  progressions: [
    "Espanjalaiset kulmat omilla päätypelaajilla (4v4–5v5 bonus): molemmilla joukkueilla on 1–2 omaa päätypelaajaa ulkopuolella (ei jokereita). Käytä päätypelaajaa 1–2 kosketuksen käyttöpallona kolmannen pelaajan kulmajuoksun vapauttamiseen; kulmassa pisteen tehnyt voi vaihtaa paikkaa päätypelaajan kanssa.",
    "Seinäsyöttö kulmasta ulos: piste hyväksytään vasta, kun kulmaruudussa vastaanottanut pelaaja pelaa 1–2 kosketuksella ulos tukivalle 2. hyökkääjälle.",
    "Puolustaja saa seurata kulmaruutuun: hyökkääjän on tehtävä vastaliike (ensin vastaan, sitten kulmaan) vauhtiedun luomiseksi.",
    "Lisää mahdollisuus tehdä piste myös kuljettamalla pallo hallitusti kulmaruutuun 1v1-haaston jälkeen (laadullinen etu).",
  ],
  diagram: {
    pitchMode: "plain",
    cameraBox: { x: 0, y: 0, width: 28, height: 28 },
    homeRole: "attack",
    equipment: {
      zones: [
        {
          x: 3,
          y: 3,
          width: 22,
          height: 22,
          label: "Kulmapeli 3v3 (22 × 22 m)",
          cornerCones: "yellow",
        },
        { x: 3, y: 3, width: 4, height: 4 },
        { x: 21, y: 3, width: 4, height: 4 },
        { x: 3, y: 21, width: 4, height: 4 },
        { x: 21, y: 21, width: 4, height: 4 },
      ],
      cones: [
        { x: 7, y: 3, color: "orange" },
        { x: 7, y: 7, color: "orange" },
        { x: 3, y: 7, color: "orange" },
        { x: 21, y: 3, color: "orange" },
        { x: 21, y: 7, color: "orange" },
        { x: 25, y: 7, color: "orange" },
        { x: 3, y: 21, color: "orange" },
        { x: 7, y: 21, color: "orange" },
        { x: 7, y: 25, color: "orange" },
        { x: 21, y: 25, color: "orange" },
        { x: 21, y: 21, color: "orange" },
        { x: 25, y: 21, color: "orange" },
      ],
    },
    players: [
      { id: "h-6", team: "home", label: "6", start: { x: 11.0, y: 18.0 }, facing: 65 },
      { id: "h-8", team: "home", label: "8", start: { x: 18.5, y: 16.5 }, facing: 345 },
      { id: "h-10", team: "home", label: "10", start: { x: 14.5, y: 10.5 }, facing: 60 },
      { id: "a-1", team: "away", label: "6", start: { x: 13.0, y: 15.5 }, facing: 215 },
      { id: "a-2", team: "away", label: "8", start: { x: 16.8, y: 13.5 }, facing: 200 },
      { id: "a-3", team: "away", label: "4", start: { x: 17.5, y: 7.5 }, facing: 205 },
    ],
    phases: [
      {
        id: "static-setup",
        moves: {},
        balls: [
          { type: "attached", playerId: "h-6", offset: { x: 0.9, y: -0.3 } },
        ],
        annotations: [
          {
            type: "marking",
            fromPlayerId: "a-3",
            toPlayerId: "h-10",
          },
          {
            type: "passArrow",
            from: { playerId: "h-6" },
            to: { playerId: "h-8" },
          },
          {
            type: "runArrow",
            from: { playerId: "h-10" },
            to: { x: 22.8, y: 5.2 },
            via: { x: 19.2, y: 8.6 },
          },
          {
            type: "passArrow",
            from: { playerId: "h-8" },
            to: { x: 22.8, y: 5.2 },
          },
        ],
      },
    ],
  },
};
