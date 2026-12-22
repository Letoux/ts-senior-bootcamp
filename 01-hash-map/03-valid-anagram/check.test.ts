import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { isAnagram } from "./exercise.js";

const solve = isAnagram;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [["anagram", "nagaram"], true],
  [["rat", "car"], false],
  [["a", "ab"], false],
  [["aacc", "ccac"], false],
  [["", ""], true],
];

describe("Valid Anagram", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`isAnagram(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
