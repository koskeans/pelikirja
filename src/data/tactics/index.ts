import type { Tactic } from "../../schema/tactic";
import { frontTwoPress } from "./front-two-press";

export const TACTICS: readonly Tactic[] = [frontTwoPress];

export const TACTICS_BY_ID: Readonly<Record<string, Tactic>> =
  Object.fromEntries(TACTICS.map((t) => [t.id, t]));
