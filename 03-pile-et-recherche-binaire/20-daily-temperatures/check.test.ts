import { describe, expect, it } from "vitest";
import { expectFast, expectNoCheats, source } from "../../scripts/test-helpers.js";
import { dailyTemperatures } from "./exercise.js";

const solve = dailyTemperatures;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[73, 74, 75, 71, 69, 72, 76, 73]], [1, 1, 4, 2, 1, 1, 0, 0]],
  [[[30, 40, 50]], [1, 1, 0]],
  [[[50, 40, 30]], [0, 0, 0]],
  [[[30, 30]], [0, 0]],
];

describe("Daily Temperatures", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`dailyTemperatures(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("reste rapide sur une grande entrée", () => {
    expectFast(() => dailyTemperatures(Array.from({ length: 100_000 }, (_, i) => 100_000 - i)));
  });
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
