import { describe, expect, it } from "vitest";
import { expectNoCheats, sortDeep, source } from "../../scripts/test-helpers.js";
import { intersect } from "./exercise.js";

const solve = intersect;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[1, 2, 2, 1], [2, 2]], [2, 2]],
  [[[4, 9, 5], [9, 4, 9, 8, 4]], [4, 9]],
  [[[1, 2], [3]], []],
  [[[], [1]], []],
];

describe("Intersection of Two Arrays II", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`intersect(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(sortDeep(solve(...args))).toEqual(sortDeep(expected));
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
