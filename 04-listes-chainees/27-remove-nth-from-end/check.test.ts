import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { listFrom, listToArray } from "../../scripts/structures.js";
import { removeNthFromEnd } from "./exercise.js";

const solve = (values: number[], n: number) => listToArray(removeNthFromEnd(listFrom(values), n));

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[1, 2, 3, 4, 5], 2], [1, 2, 3, 5]],
  [[[1], 1], []],
  [[[1, 2], 1], [1]],
  [[[1, 2], 2], [2]],
];

describe("Remove Nth Node From End of List", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`removeNthFromEnd(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
