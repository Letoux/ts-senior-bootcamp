import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { moveZeroes } from "./exercise.js";

const solve = (nums: number[]) => {
  moveZeroes(nums);
  return nums;
};

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[0, 1, 0, 3, 12]], [1, 3, 12, 0, 0]],
  [[[0]], [0]],
  [[[1, 2]], [1, 2]],
  [[[0, 0, 5]], [5, 0, 0]],
];

describe("Move Zeroes", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`moveZeroes(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
