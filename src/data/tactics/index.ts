import type { Tactic } from "../../schema/tactic";
import { advantageDynamic } from "./advantage-dynamic";
import { advantageNumerical } from "./advantage-numerical";
import { advantagePositional } from "./advantage-positional";
import { advantageQualitative } from "./advantage-qualitative";
import { buildUp4v2Center } from "./build-up-4v2-center";
import { buildUp4v2HalfspaceCb } from "./build-up-4v2-halfspace-cb";
import { buildUp5v3DoublePivot } from "./build-up-5v3-double-pivot";
import { goalKickPress3232 } from "./goal-kick-press-3232";
import { pocketBackThirdMan } from "./pocket-back-third-man";
import { pocketBouncePass } from "./pocket-bounce-pass";
import { pocketFrontTurn } from "./pocket-front-turn";

export const TACTICS: readonly Tactic[] = [
  goalKickPress3232,
  buildUp4v2Center,
  buildUp4v2HalfspaceCb,
  buildUp5v3DoublePivot,
  pocketFrontTurn,
  pocketBackThirdMan,
  pocketBouncePass,
  advantageNumerical,
  advantagePositional,
  advantageDynamic,
  advantageQualitative,
];

export const TACTICS_BY_ID: Readonly<Record<string, Tactic>> =
  Object.fromEntries(TACTICS.map((t) => [t.id, t]));
