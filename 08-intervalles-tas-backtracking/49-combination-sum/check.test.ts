import { describe, expect, it } from "vitest";
import { expectNoCheats, sortDeep, source } from "../../scripts/test-helpers.js";
import { combinationSum } from "./exercise.js";

const solve = combinationSum;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[2, 3, 6, 7], 7], [[2, 2, 3], [7]]],
  [[[2, 3, 5], 8], [[2, 2, 2, 2], [2, 3, 3], [3, 5]]],
  [[[2], 1], []],
  [[[7, 3, 2], 7], [[2, 2, 3], [7]]],
];

describe("Combination Sum", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`combinationSum(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(sortDeep(solve(...args))).toEqual(sortDeep(expected));
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
