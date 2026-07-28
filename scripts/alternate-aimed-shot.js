import { CPRAimedAttackRoll } from "../../../systems/cyberpunk-red-core/modules/rolls/cpr-rolls.js";
import { patchAimedAttackRoll } from "./patch-aimed-attack-roll.js";

const MODULE_ID = "alternate-aimed-shot";
const SYSTEM_ID = "cyberpunk-red-core";

Hooks.once("init", () => {
  if (game.system.id !== SYSTEM_ID) return;

  patchAimedAttackRoll(CPRAimedAttackRoll);
  console.info(`${MODULE_ID} | Alternate aimed-shot penalty enabled.`);
});
