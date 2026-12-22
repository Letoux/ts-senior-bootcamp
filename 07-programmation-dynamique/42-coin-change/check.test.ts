import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { coinChange } from "./exercise.js";

const solve = coinChange;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[1, 2, 5], 11], 3],
  [[[2], 3], -1],
  [[[1, 3, 4], 6], 2],
  [[[1], 0], 0],
  [[[186, 419, 83, 408], 6249], 20],
];

describe("Coin Change", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`coinChange(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
