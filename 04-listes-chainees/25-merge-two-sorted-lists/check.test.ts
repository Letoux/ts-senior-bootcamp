import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { listFrom, listToArray } from "../../scripts/structures.js";
import { mergeTwoLists } from "./exercise.js";

const solve = (a: number[], b: number[]) => listToArray(mergeTwoLists(listFrom(a), listFrom(b)));

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[1, 2, 4], [1, 3, 4]], [1, 1, 2, 3, 4, 4]],
  [[[], []], []],
  [[[], [0]], [0]],
  [[[5], [1, 2]], [1, 2, 5]],
];

describe("Merge Two Sorted Lists", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`mergeTwoLists(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
