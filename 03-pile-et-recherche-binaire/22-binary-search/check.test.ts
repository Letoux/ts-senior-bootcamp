import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { search } from "./exercise.js";

const solve = search;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[-1, 0, 3, 5, 9, 12], 9], 4],
  [[[-1, 0, 3, 5, 9, 12], 2], -1],
  [[[5], 5], 0],
  [[[], 1], -1],
  [[[1, 2], 2], 1],
];

describe("Binary Search", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`search(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
