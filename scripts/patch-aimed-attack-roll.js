const AIMED_SHOT_SOURCE = "Aimed Shot Penalty";
const PATCH_MARKER = Symbol.for(
  "alternate-aimed-shot.CPRAimedAttackRoll.addMod"
);

/**
 * Calculate the alternative aimed-shot penalty.
 *
 * @param {number} skillValue Skill level used by the attack roll.
 * @returns {number} The modifier applied to the aimed attack.
 */
export function calculateAimedShotPenalty(skillValue) {
  return -8 + skillValue * 0.5;
}

/**
 * Replace only the built-in aimed-shot penalty while preserving the system's
 * CPRAimedAttackRoll class and all other modifiers.
 *
 * @param {typeof import("../../../systems/cyberpunk-red-core/modules/rolls/cpr-rolls.js").CPRAimedAttackRoll} AimedAttackRoll
 *   The Cyberpunk RED - CORE aimed-attack roll class.
 */
export function patchAimedAttackRoll(AimedAttackRoll) {
  const { prototype } = AimedAttackRoll;
  if (prototype[PATCH_MARKER]) return;

  const originalAddMod = prototype.addMod;

  Object.defineProperty(prototype, PATCH_MARKER, {
    configurable: false,
    value: true,
  });

  Object.defineProperty(prototype, "addMod", {
    configurable: true,
    writable: true,
    value(modArray) {
      if (!Array.isArray(modArray)) {
        return originalAddMod.call(this, modArray);
      }

      const adjustedMods = modArray.map((modifier) => {
        if (modifier?.source !== AIMED_SHOT_SOURCE) return modifier;

        const skillValue = Number(this.skillValue);
        if (!Number.isFinite(skillValue)) return modifier;

        return {
          ...modifier,
          value: calculateAimedShotPenalty(skillValue),
        };
      });

      return originalAddMod.call(this, adjustedMods);
    },
  });
}
