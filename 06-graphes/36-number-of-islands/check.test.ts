import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { numIslands } from "./exercise.js";

const solve = numIslands;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[["1", "1", "0"], ["1", "0", "0"], ["0", "0", "1"]]], 2],
  [[[["1", "0"], ["0", "1"]]], 2],
  [[[["1", "1", "1"], ["1", "0", "1"], ["1", "1", "1"]]], 1],
  [[[["0"]]], 0],
  [[[]], 0],
];

describe("Number of Islands", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`numIslands(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
