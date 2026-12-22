import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { treeFrom, treeToArray } from "../../scripts/structures.js";
import { invertTree } from "./exercise.js";

const solve = (values: (number | null)[]) => treeToArray(invertTree(treeFrom(values)));

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[4, 2, 7, 1, 3, 6, 9]], [4, 7, 2, 9, 6, 3, 1]],
  [[[2, 1, 3]], [2, 3, 1]],
  [[[1, 2]], [1, null, 2]],
  [[[]], []],
];

describe("Invert Binary Tree", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`invertTree(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
