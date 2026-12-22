import { describe, expect, it } from "vitest";
import { expectNoCheats, sortDeep, source } from "../../scripts/test-helpers.js";
import { threeSum } from "./exercise.js";

const solve = threeSum;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[-1, 0, 1, 2, -1, -4]], [[-1, -1, 2], [-1, 0, 1]]],
  [[[0, 1, 1]], []],
  [[[0, 0, 0, 0]], [[0, 0, 0]]],
  [[[-2, 0, 0, 2, 2]], [[-2, 0, 2]]],
  [[[]], []],
];

describe("3Sum", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`threeSum(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(sortDeep(solve(...args))).toEqual(sortDeep(expected));
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
