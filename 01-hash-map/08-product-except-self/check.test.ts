import { describe, expect, it } from "vitest";
import { expectNoCheats, noNegativeZero, source } from "../../scripts/test-helpers.js";
import { productExceptSelf } from "./exercise.js";

const solve = productExceptSelf;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[1, 2, 3, 4]], [24, 12, 8, 6]],
  [[[2, 3]], [3, 2]],
  [[[5, 0, 2]], [0, 10, 0]],
  [[[0, 0, 3]], [0, 0, 0]],
];

describe("Product of Array Except Self", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`productExceptSelf(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(noNegativeZero(solve(...args))).toEqual(noNegativeZero(expected));
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
