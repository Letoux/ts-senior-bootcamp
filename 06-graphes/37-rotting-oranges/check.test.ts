import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { orangesRotting } from "./exercise.js";

const solve = orangesRotting;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[[2, 1, 1], [1, 1, 0], [0, 1, 1]]], 4],
  [[[[2, 1, 1], [0, 1, 1], [1, 0, 1]]], -1],
  [[[[0, 2]]], 0],
  [[[[1]]], -1],
  [[[[2, 1, 2]]], 1],
];

describe("Rotting Oranges", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`orangesRotting(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
