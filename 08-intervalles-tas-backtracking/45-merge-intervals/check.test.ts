import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { merge } from "./exercise.js";

const solve = merge;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[[1, 3], [2, 6], [8, 10], [15, 18]]], [[1, 6], [8, 10], [15, 18]]],
  [[[[1, 4], [4, 5]]], [[1, 5]]],
  [[[[1, 10], [2, 3]]], [[1, 10]]],
  [[[[5, 6], [1, 2]]], [[1, 2], [5, 6]]],
  [[[]], []],
];

describe("Merge Intervals", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`merge(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
