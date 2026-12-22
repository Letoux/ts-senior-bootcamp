import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { treeFrom } from "../../scripts/structures.js";
import { maxDepth } from "./exercise.js";

const solve = (values: (number | null)[]) => maxDepth(treeFrom(values));

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[3, 9, 20, null, null, 15, 7]], 3],
  [[[1, null, 2]], 2],
  [[[]], 0],
  [[[1]], 1],
];

describe("Maximum Depth of Binary Tree", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`maxDepth(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
