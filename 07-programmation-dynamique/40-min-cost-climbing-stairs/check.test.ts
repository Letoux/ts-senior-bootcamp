import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { minCostClimbingStairs } from "./exercise.js";

const solve = minCostClimbingStairs;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[10, 15, 20]], 15],
  [[[1, 100, 1, 1, 1, 100, 1, 1, 100, 1]], 6],
  [[[5, 3]], 3],
  [[[0, 0, 0]], 0],
];

describe("Min Cost Climbing Stairs", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`minCostClimbingStairs(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
