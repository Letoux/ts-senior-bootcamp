import { describe, expect, it } from "vitest";
import { expectFast, expectNoCheats, source } from "../../scripts/test-helpers.js";
import { subarraySum } from "./exercise.js";

const solve = subarraySum;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[1, 1, 1], 2], 2],
  [[[1, 2, 3], 3], 2],
  [[[1, -1, 0], 0], 3],
  [[[5], 5], 1],
  [[[1], 0], 0],
];

describe("Subarray Sum Equals K", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`subarraySum(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("reste rapide sur une grande entrée", () => {
    expectFast(() => subarraySum(Array.from({ length: 100_000 }, () => 1), 100_001));
  });
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
