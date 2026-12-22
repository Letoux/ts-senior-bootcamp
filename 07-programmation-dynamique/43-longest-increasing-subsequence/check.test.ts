import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { lengthOfLIS } from "./exercise.js";

const solve = lengthOfLIS;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[10, 9, 2, 5, 3, 7, 101, 18]], 4],
  [[[0, 1, 0, 3, 2, 3]], 4],
  [[[7, 7, 7]], 1],
  [[[]], 0],
];

describe("Longest Increasing Subsequence", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`lengthOfLIS(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
