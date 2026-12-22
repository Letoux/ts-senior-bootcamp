import { describe, expect, it } from "vitest";
import { expectFast, expectNoCheats, source } from "../../scripts/test-helpers.js";
import { maxArea } from "./exercise.js";

const solve = maxArea;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[1, 8, 6, 2, 5, 4, 8, 3, 7]], 49],
  [[[1, 1]], 1],
  [[[4, 3, 2, 1, 4]], 16],
  [[[1, 2, 1]], 2],
];

describe("Container With Most Water", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`maxArea(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("reste rapide sur une grande entrée", () => {
    expectFast(() => maxArea(Array.from({ length: 100_000 }, (_, i) => i)));
  });
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
