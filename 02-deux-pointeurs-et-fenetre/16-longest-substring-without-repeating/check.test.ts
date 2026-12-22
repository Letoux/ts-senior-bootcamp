import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { lengthOfLongestSubstring } from "./exercise.js";

const solve = lengthOfLongestSubstring;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [["abcabcbb"], 3],
  [["bbbbb"], 1],
  [["pwwkew"], 3],
  [[""], 0],
  [["abba"], 2],
  [[" "], 1],
];

describe("Longest Substring Without Repeating Characters", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`lengthOfLongestSubstring(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
