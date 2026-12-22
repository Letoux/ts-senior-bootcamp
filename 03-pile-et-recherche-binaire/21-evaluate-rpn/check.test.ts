import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { evalRPN } from "./exercise.js";

const solve = evalRPN;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[["2", "1", "+", "3", "*"]], 9],
  [[["4", "13", "5", "/", "+"]], 6],
  [[["3", "5", "-"]], -2],
  [[["-7", "2", "/"]], -3],
  [[["18"]], 18],
];

describe("Evaluate Reverse Polish Notation", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`evalRPN(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
