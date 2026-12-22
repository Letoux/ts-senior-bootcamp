import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { wordBreak } from "./exercise.js";

const solve = wordBreak;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [["leetcode", ["leet", "code"]], true],
  [["applepenapple", ["apple", "pen"]], true],
  [["catsandog", ["cats", "dog", "sand", "and", "cat"]], false],
  [["cars", ["car", "ca", "rs"]], true],
  [["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaab", ["a", "aa", "aaa", "aaaa"]], false],
];

describe("Word Break", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`wordBreak(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
