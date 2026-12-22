import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { isPalindrome } from "./exercise.js";

const solve = isPalindrome;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [["A man, a plan, a canal: Panama"], true],
  [["race a car"], false],
  [[" "], true],
  [["0P"], false],
  [["abba"], true],
];

describe("Valid Palindrome", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`isPalindrome(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
