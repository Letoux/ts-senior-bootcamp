import { describe, expect, it } from "vitest";
import { expectNoCheats, sortDeep, source } from "../../scripts/test-helpers.js";
import { topKFrequent } from "./exercise.js";

const solve = topKFrequent;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[1, 1, 1, 2, 2, 3], 2], [1, 2]],
  [[[1], 1], [1]],
  [[[4, 4, 4, 6, 6, 5, 5, 5, 5], 1], [5]],
  [[[-1, -1, 10, 10, 10, 2], 2], [-1, 10]],
];

describe("Top K Frequent Elements", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`topKFrequent(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(sortDeep(solve(...args))).toEqual(sortDeep(expected));
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
