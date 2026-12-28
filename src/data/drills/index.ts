import type { Drill } from "../../schema/drill";
import { passingCircuitDiamondDouble } from "./passing/passing-circuit-diamond-double";
import { rondo4v4Plus4 } from "./pocket-play/rondo-4v4-plus-4";
import { ssg5v3PlusJokers } from "./transitions/ssg-5v3-plus-jokers";
import { coneActivationPairs } from "./warmup/cone-activation-pairs";

export const DRILLS: readonly Drill[] = [
  coneActivationPairs,
  rondo4v4Plus4,
  ssg5v3PlusJokers,
  passingCircuitDiamondDouble,
];

export const DRILLS_BY_ID: Readonly<Record<string, Drill>> = Object.fromEntries(
  DRILLS.map((drill) => [drill.id, drill])
);
