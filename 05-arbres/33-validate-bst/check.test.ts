import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { treeFrom } from "../../scripts/structures.js";
import { isValidBST } from "./exercise.js";

const solve = (values: (number | null)[]) => isValidBST(treeFrom(values));

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[2, 1, 3]], true],
  [[[5, 1, 4, null, null, 3, 6]], false],
  [[[5, 4, 6, null, null, 3, 7]], false],
  [[[2, 2, 2]], false],
  [[[]], true],
];

describe("Validate Binary Search Tree", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`isValidBST(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
