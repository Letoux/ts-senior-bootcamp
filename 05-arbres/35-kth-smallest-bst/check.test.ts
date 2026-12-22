import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { treeFrom } from "../../scripts/structures.js";
import { kthSmallest } from "./exercise.js";

const solve = (values: (number | null)[], k: number) => kthSmallest(treeFrom(values), k);

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[3, 1, 4, null, 2], 1], 1],
  [[[5, 3, 6, 2, 4, null, null, 1], 3], 3],
  [[[3, 1, 4, null, 2], 4], 4],
  [[[1], 1], 1],
];

describe("Kth Smallest Element in a BST", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`kthSmallest(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
