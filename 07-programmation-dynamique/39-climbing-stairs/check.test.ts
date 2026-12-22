import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { climbStairs } from "./exercise.js";

const solve = climbStairs;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[2], 2],
  [[3], 3],
  [[1], 1],
  [[5], 8],
  [[45], 1836311903],
];

describe("Climbing Stairs", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`climbStairs(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
