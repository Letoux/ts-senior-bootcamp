import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { findKthLargest } from "./exercise.js";

const solve = findKthLargest;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[3, 2, 1, 5, 6, 4], 2], 5],
  [[[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], 4],
  [[[1], 1], 1],
  [[[10, 9, 2], 1], 10],
  [[[-1, -2, -3], 3], -3],
];

describe("Kth Largest Element in an Array", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`findKthLargest(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
