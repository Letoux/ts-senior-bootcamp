import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { treeFrom } from "../../scripts/structures.js";
import { levelOrder } from "./exercise.js";

const solve = (values: (number | null)[]) => levelOrder(treeFrom(values));

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[3, 9, 20, null, null, 15, 7]], [[3], [9, 20], [15, 7]]],
  [[[1]], [[1]]],
  [[[]], []],
  [[[1, 2, null, 3]], [[1], [2], [3]]],
];

describe("Binary Tree Level Order Traversal", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`levelOrder(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
