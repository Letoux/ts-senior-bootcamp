import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { listFrom, listToArray } from "../../scripts/structures.js";
import { reverseList } from "./exercise.js";

const solve = (values: number[]) => listToArray(reverseList(listFrom(values)));

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[1, 2, 3, 4, 5]], [5, 4, 3, 2, 1]],
  [[[1, 2]], [2, 1]],
  [[[]], []],
];

describe("Reverse Linked List", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`reverseList(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
