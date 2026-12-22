import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { treeFrom } from "../../scripts/structures.js";
import { lowestCommonAncestor } from "./exercise.js";

const solve = (values: (number | null)[], p: number, q: number) => lowestCommonAncestor(treeFrom(values), p, q);

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 2, 8], 6],
  [[[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 2, 4], 2],
  [[[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 5, 3], 4],
  [[[2, 1], 2, 1], 2],
];

describe("Lowest Common Ancestor of a BST", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`lowestCommonAncestor(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
