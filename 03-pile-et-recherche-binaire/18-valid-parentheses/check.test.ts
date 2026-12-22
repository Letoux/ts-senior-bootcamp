import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { isValid } from "./exercise.js";

const solve = isValid;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [["()[]{}"], true],
  [["(]"], false],
  [["([{}])"], true],
  [["([)]"], false],
  [["("], false],
  [[")"], false],
];

describe("Valid Parentheses", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`isValid(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
