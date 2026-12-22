import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { characterReplacement } from "./exercise.js";

const solve = characterReplacement;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [["ABAB", 2], 4],
  [["AABABBA", 1], 4],
  [["AAAA", 0], 4],
  [["ABC", 0], 1],
  [["", 1], 0],
];

describe("Longest Repeating Character Replacement", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`characterReplacement(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
