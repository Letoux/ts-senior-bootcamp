import { describe, expect, it } from "vitest";
import { expectNoCheats, sortDeep, source } from "../../scripts/test-helpers.js";
import { subsets } from "./exercise.js";

const solve = subsets;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[1, 2]], [[], [1], [2], [1, 2]]],
  [[[1, 2, 3]], [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]],
  [[[0]], [[], [0]]],
  [[[]], [[]]],
];

describe("Subsets", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`subsets(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(sortDeep(solve(...args))).toEqual(sortDeep(expected));
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
