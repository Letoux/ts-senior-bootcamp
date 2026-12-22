import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { searchRotated } from "./exercise.js";

const solve = searchRotated;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[4, 5, 6, 7, 0, 1, 2], 0], 4],
  [[[4, 5, 6, 7, 0, 1, 2], 3], -1],
  [[[3, 1], 1], 1],
  [[[1], 0], -1],
  [[[1, 2, 3], 3], 2],
];

describe("Search in Rotated Sorted Array", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`searchRotated(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
