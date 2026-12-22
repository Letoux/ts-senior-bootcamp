import { describe, expect, it } from "vitest";
import { expectFast, expectNoCheats, source } from "../../scripts/test-helpers.js";
import { maxProfit } from "./exercise.js";

const solve = maxProfit;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[7, 1, 5, 3, 6, 4]], 5],
  [[[7, 6, 4, 3, 1]], 0],
  [[[2, 4, 1]], 2],
  [[[5]], 0],
];

describe("Best Time to Buy and Sell Stock", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`maxProfit(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("reste rapide sur une grande entrée", () => {
    expectFast(() => maxProfit(Array.from({ length: 100_000 }, (_, i) => 100_000 - i)));
  });
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
