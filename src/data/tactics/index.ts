import type { Tactic } from "../../schema/tactic";
import { buildUp4v2Center } from "./build-up-4v2-center";
import { frontTwoPress } from "./front-two-press";
import { goalKickPress3232 } from "./goal-kick-press-3232";

export const TACTICS: readonly Tactic[] = [
  frontTwoPress,
  goalKickPress3232,
  buildUp4v2Center,
];

export const TACTICS_BY_ID: Readonly<Record<string, Tactic>> =
  Object.fromEntries(TACTICS.map((t) => [t.id, t]));
