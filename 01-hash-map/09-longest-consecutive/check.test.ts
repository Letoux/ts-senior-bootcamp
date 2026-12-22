import { describe, expect, it } from "vitest";
import { expectFast, expectNoCheats, source } from "../../scripts/test-helpers.js";
import { longestConsecutive } from "./exercise.js";

const solve = longestConsecutive;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[100, 4, 200, 1, 3, 2]], 4],
  [[[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], 9],
  [[[]], 0],
  [[[1, 1, 1]], 1],
  [[[-1, 0, 1, 5]], 3],
];

describe("Longest Consecutive Sequence", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`longestConsecutive(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("reste rapide sur une grande entrée", () => {
    expectFast(() => longestConsecutive(Array.from({ length: 100_000 }, (_, i) => 100_000 - i)));
  });
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
