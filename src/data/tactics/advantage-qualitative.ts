import type { PlayerEntity, Tactic } from "../../schema/tactic";

const players: PlayerEntity[] = [
  // Qualitative superiority: isolate #11 in a wide 1v1 against #2
  { id: "home-6", team: "home", label: "6", start: { x: 38, y: 59 }, focus: true, facing: 315 },
  { id: "home-11", team: "home", label: "11", start: { x: 23, y: 52 }, focus: true, facing: 40 },
  // 2 opponents: #8 fixed centrally, #2 isolated 1v1 wide
  { id: "away-8", team: "away", label: "8", start: { x: 37, y: 50 }, focus: true, facing: "ball" },
  { id: "away-2", team: "away", label: "2", start: { x: 24.5, y: 43 }, focus: true, facing: "ball" },
];

export const advantageQualitative: Tactic = {
  id: "advantage-qualitative",
  title: "Laadullinen etu (1v1-haasto)",
  pitchMode: "plain",
  cameraBox: { x: 16, y: 26, width: 36, height: 42 },
  homeRole: "attack",
  players,
  phases: [
    {
      id: "isolate-1v1",
      title: "1. Eristäminen 1v1-tilanteeseen (6 → 11)",
      instruction:
        "6 sitoo vastustajan keskelle ja syöttää 11:lle laitaan. Tavoitteena on eristää taito- tai nopeusetu puhtaaseen 1v1-tilanteeseen.",
      durationMs: 1600,
      autoAdvanceDelayMs: 2500,
      moves: {
        "home-6": { to: { x: 37, y: 57.5 }, facing: 310 },
        "home-11": { to: { x: 23, y: 50 }, facing: 15 },
        "away-8": { to: { x: 36.5, y: 51.5 }, facing: "ball" },
        "away-2": { to: { x: 24.5, y: 45 }, facing: "ball" },
      },
      ball: {
        type: "inFlight",
        from: { playerId: "home-6" },
        to: { playerId: "home-11" },
      },
      annotations: [
        {
          type: "marking",
          fromPlayerId: "away-2",
          toPlayerId: "home-11",
        },
      ],
    },
    {
      id: "feint-and-beat-1v1",
      title: "2. Rohkea haasto ja rytminvaihto",
      instruction:
        "11 haastaa puolustajan 2 suoraan, vie painopisteen sisään ja räjähtää rytminvaihdolla ulkopuolelta ohi.",
      durationMs: 1700,
      autoAdvanceDelayMs: 2600,
      moves: {
        "home-11": {
          to: { x: 20.5, y: 41 },
          via: { x: 19.5, y: 46 },
          facing: 355,
        },
        "away-2": { to: { x: 25.5, y: 45.5 }, facing: "ball" },
        "away-8": { to: { x: 35.5, y: 49 }, facing: "ball" },
        "home-6": { to: { x: 36.5, y: 54.5 }, facing: 335 },
      },
      ball: {
        type: "attached",
        playerId: "home-11",
        offset: { x: -0.2, y: -1.3 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-11" },
          via: { x: 19.5, y: 46 },
          to: { x: 20.5, y: 41 },
        },
      ],
    },
    {
      id: "attack-space-toward-box",
      title: "3. Eteneminen ohi kohti boksia",
      instruction:
        "11 kiihdyttää tyhjään tilaan ohi puolustajan ja hyökkää kohti boksia. 6 tasapainottaa ja suojaa keskustan pallon alla.",
      durationMs: 1800,
      autoAdvanceDelayMs: 2900,
      moves: {
        "home-11": { to: { x: 23, y: 30.5 }, facing: 15 },
        "home-6": { to: { x: 36, y: 51 }, facing: 345 },
        "away-2": { to: { x: 25.5, y: 38.5 }, facing: "ball" },
        "away-8": { to: { x: 35, y: 44 }, facing: "ball" },
      },
      ball: {
        type: "attached",
        playerId: "home-11",
        offset: { x: 0.2, y: -1.3 },
      },
      annotations: [
        {
          type: "runArrow",
          from: { playerId: "home-11" },
          to: { x: 23, y: 30.5 },
        },
      ],
    },
  ],
};
