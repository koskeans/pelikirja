import type { Tactic } from "../../schema/tactic";
import { buildUp4v2Center } from "./build-up-4v2-center";
import { buildUp4v2HalfspaceCb } from "./build-up-4v2-halfspace-cb";
import { buildUp5v3DoublePivot } from "./build-up-5v3-double-pivot";
import { frontTwoPress } from "./front-two-press";
import { goalKickPress3232 } from "./goal-kick-press-3232";

export const TACTICS: readonly Tactic[] = [
  frontTwoPress,
  goalKickPress3232,
  buildUp4v2Center,
  buildUp4v2HalfspaceCb,
  buildUp5v3DoublePivot,
];

export const TACTICS_BY_ID: Readonly<Record<string, Tactic>> =
  Object.fromEntries(TACTICS.map((t) => [t.id, t]));
