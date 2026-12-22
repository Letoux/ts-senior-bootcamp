import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { treeFrom } from "../../scripts/structures.js";
import { isSameTree } from "./exercise.js";

const solve = (p: (number | null)[], q: (number | null)[]) => isSameTree(treeFrom(p), treeFrom(q));

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[1, 2, 3], [1, 2, 3]], true],
  [[[1, 2], [1, null, 2]], false],
  [[[], []], true],
  [[[1], []], false],
  [[[1, 2, 1], [1, 1, 2]], false],
];

describe("Same Tree", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`isSameTree(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
