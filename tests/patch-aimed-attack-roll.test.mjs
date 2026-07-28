import assert from "node:assert/strict";
import test from "node:test";

import {
  calculateAimedShotPenalty,
  patchAimedAttackRoll,
} from "../scripts/patch-aimed-attack-roll.js";

class TestAttackRoll {
  constructor(skillValue) {
    this.skillValue = skillValue;
    this.mods = [];
  }

  addMod(modArray) {
    modArray.forEach((modifier) => {
      if (modifier?.value !== 0) this.mods.push(modifier);
    });
  }
}

class TestAimedAttackRoll extends TestAttackRoll {
  constructor(skillValue) {
    super(skillValue);
    this.addMod([{ value: -8, source: "Aimed Shot Penalty" }]);
  }
}

test("uses the alternative aimed-shot formula", () => {
  assert.equal(calculateAimedShotPenalty(0), -8);
  assert.equal(calculateAimedShotPenalty(6), -5);
  assert.equal(calculateAimedShotPenalty(10), -3);
});

test("replaces the built-in aimed-shot penalty", () => {
  patchAimedAttackRoll(TestAimedAttackRoll);

  const roll = new TestAimedAttackRoll(10);

  assert.deepEqual(roll.mods, [
    { value: -3, source: "Aimed Shot Penalty" },
  ]);
});

test("leaves unrelated modifiers unchanged", () => {
  patchAimedAttackRoll(TestAimedAttackRoll);

  const roll = new TestAimedAttackRoll(6);
  roll.addMod([{ value: 2, source: "Weapon bonus" }]);

  assert.deepEqual(roll.mods, [
    { value: -5, source: "Aimed Shot Penalty" },
    { value: 2, source: "Weapon bonus" },
  ]);
});

test("patching is idempotent", () => {
  patchAimedAttackRoll(TestAimedAttackRoll);
  patchAimedAttackRoll(TestAimedAttackRoll);

  const roll = new TestAimedAttackRoll(8);

  assert.deepEqual(roll.mods, [
    { value: -4, source: "Aimed Shot Penalty" },
  ]);
});
