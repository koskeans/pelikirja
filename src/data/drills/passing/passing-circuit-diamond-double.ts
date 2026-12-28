import type { Drill } from "../../../schema/drill";

export const passingCircuitDiamondDouble: Drill = {
  id: "passing-circuit-diamond-double",
  title: "Timanttisyöttökierto kahdella pallolla",
  themeId: "passing",
  secondaryThemes: ["pocket-play", "progression"],
  category: "passing-circuit",
  status: "active",
  objective:
    "Harjoitella kahden pallon rytmissä käyttöpalloa taskuun, yhden kosketuksen seinää kolmannelle pelaajalle ja kaarevaa kuljetusta seuraavalle asemalle.",
  coachingPoints: [
    "Syötä kova, maata pitkin tuleva syöttö vastaanottajan oikealle jalalle.",
    "Keskiasemalla (C ja F) irtoa tötsästä ennen syöttöä ja pelaa yhden kosketuksen seinä sivulle.",
    "Laita-asemalla (B ja E) ota ensimmäinen kosketus eteenpäin ja kuljeta rytminvaihdolla kaarella päätyyn.",
    "Pidä kaksi palloa peilikuvana synkronissa — katse ylös ennen syöttöä.",
  ],
  flow: [
    "Asetelma 24 × 24 m timantissa: 2 päätyasemaa (A ja D), 2 laita-asemaa (B ja E) sekä 2 keskiasemaa (C ja F).",
    "Vaihe 1: A syöttää keskelle C:lle ja samanaikaisesti D syöttää F:lle (2 palloa liikkeessä).",
    "Vaihe 2: C pelaa yhden kosketuksen seinän B:lle ja F pelaa E:lle. Syöttäjät liikkuvat yhden aseman eteenpäin.",
    "Vaihe 3: B kuljettaa kaarella ulkokautta D:n jonoon ja E kuljettaa kaarella A:n jonoon, josta kierto alkaa uudelleen.",
  ],
  setup: {
    dimensionsLabel: "24 × 24 m timantti",
    minPlayers: 8,
    idealPlayers: 12,
    maxPlayers: 18,
    durationMin: 15,
    equipmentSummary: [
      "6 tötsää (2 keltaista, 2 sinistä, 2 punaista)",
      "4 palloa (2 kierrossa + 2 varapalloa päädyissä)",
    ],
  },
  absenceVariations: [
    {
      playerCount: "8–10 pelaajaa",
      adjustment:
        "Pelaa yhdellä pallolla tai lyhennä etäisyyksiä 18 × 18 m timantiksi, jotta kierron tempo pysyy korkeana ilman taukoja.",
    },
    {
      playerCount: "15–18 pelaajaa",
      adjustment:
        "Jaa ryhmä kahdelle vierekkäiselle timantille (2 × 8–9 pel.) jonoajan minimoimiseksi.",
    },
  ],
  progressions: [
    "Vaihda kierron suunta peilikuvaksi (vasemman jalan vastaanotot ja kuljetukset).",
    "Lisää seinäsyöttö laita-asemalta takaisin keskelle ennen kaarevaa kuljetusta.",
  ],
  diagram: {
    pitchMode: "plain",
    cameraBox: { x: 0, y: 0, width: 32, height: 32 },
    homeRole: "attack",
    equipment: {
      cones: [
        { x: 16, y: 4, color: "yellow" },
        { x: 16, y: 28, color: "yellow" },
        { x: 5, y: 16, color: "blue" },
        { x: 27, y: 16, color: "blue" },
        { x: 16, y: 11.5, color: "red" },
        { x: 16, y: 20.5, color: "red" },
      ],
    },
    players: [
      { id: "st-a", team: "home", label: "A", start: { x: 16, y: 4 }, facing: 180 },
      { id: "st-b", team: "home", label: "B", start: { x: 5, y: 16 }, facing: 90 },
      { id: "st-c", team: "home", label: "C", start: { x: 16, y: 11.5 }, facing: 0 },
      { id: "st-d", team: "home", label: "D", start: { x: 16, y: 28 }, facing: 0 },
      { id: "st-e", team: "home", label: "E", start: { x: 27, y: 16 }, facing: 270 },
      { id: "st-f", team: "home", label: "F", start: { x: 16, y: 20.5 }, facing: 180 },
    ],
    phases: [
      {
        id: "phase-1-bounce",
        title: "Syöttö keskiasemalle (2 palloa)",
        instruction:
          "A syöttää C:lle ja D syöttää samanaikaisesti F:lle. Keskipelaajat irtoavat tötsältä vastaan.",
        durationMs: 1600,
        moves: {
          "st-c": { to: { x: 14.5, y: 10 } },
          "st-f": { to: { x: 17.5, y: 22 } },
        },
        balls: [
          { type: "inFlight", from: { playerId: "st-a" }, to: { playerId: "st-c" } },
          { type: "inFlight", from: { playerId: "st-d" }, to: { playerId: "st-f" } },
        ],
        annotations: [
          {
            type: "passArrow",
            from: { playerId: "st-a" },
            to: { playerId: "st-c" },
          },
          {
            type: "passArrow",
            from: { playerId: "st-d" },
            to: { playerId: "st-f" },
          },
        ],
      },
      {
        id: "phase-2-layoff",
        title: "Yhden kosketuksen seinä laitaan",
        instruction:
          "C pudottaa yhdellä kosketuksella B:lle ja F pelaa E:lle. Päätypelaajat liikkuvat keskiasemalle.",
        durationMs: 1600,
        moves: {
          "st-a": { to: { x: 16, y: 11.5 } },
          "st-d": { to: { x: 16, y: 20.5 } },
          "st-b": { to: { x: 6, y: 18 } },
          "st-e": { to: { x: 26, y: 14 } },
        },
        balls: [
          { type: "inFlight", from: { playerId: "st-c" }, to: { playerId: "st-b" } },
          { type: "inFlight", from: { playerId: "st-f" }, to: { playerId: "st-e" } },
        ],
        annotations: [
          {
            type: "passArrow",
            from: { playerId: "st-c" },
            to: { playerId: "st-b" },
          },
          {
            type: "passArrow",
            from: { playerId: "st-f" },
            to: { playerId: "st-e" },
          },
          {
            type: "runArrow",
            from: { playerId: "st-a" },
            to: { x: 16, y: 11.5 },
          },
          {
            type: "runArrow",
            from: { playerId: "st-d" },
            to: { x: 16, y: 20.5 },
          },
        ],
      },
      {
        id: "phase-3-dribble",
        title: "Kaareva kuljetus ja asemavaihto",
        instruction:
          "B kuljettaa kaarella D:n päätyyn ja E kuljettaa A:n päätyyn. C ja F siirtyvät laita-asemille.",
        durationMs: 2000,
        moves: {
          "st-b": { to: { x: 16, y: 28 }, via: { x: 7, y: 26 } },
          "st-e": { to: { x: 16, y: 4 }, via: { x: 25, y: 6 } },
          "st-c": { to: { x: 5, y: 16 } },
          "st-f": { to: { x: 27, y: 16 } },
        },
        balls: [
          { type: "attached", playerId: "st-b", offset: { x: 0.7, y: 0.7 } },
          { type: "attached", playerId: "st-e", offset: { x: -0.7, y: -0.7 } },
        ],
        annotations: [
          {
            type: "dribbleArrow",
            from: { playerId: "st-b" },
            to: { x: 16, y: 28 },
            via: { x: 7, y: 26 },
          },
          {
            type: "dribbleArrow",
            from: { playerId: "st-e" },
            to: { x: 16, y: 4 },
            via: { x: 25, y: 6 },
          },
          {
            type: "runArrow",
            from: { playerId: "st-c" },
            to: { x: 5, y: 16 },
          },
          {
            type: "runArrow",
            from: { playerId: "st-f" },
            to: { x: 27, y: 16 },
          },
        ],
      },
    ],
  },
};
