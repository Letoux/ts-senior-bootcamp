import { describe, expect, it } from "vitest";
import { expectFast, expectNoCheats, sortDeep, source } from "../../scripts/test-helpers.js";
import { twoSum } from "./exercise.js";

const solve = twoSum;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[2, 7, 11, 15], 9], [0, 1]],
  [[[3, 2, 4], 6], [1, 2]],
  [[[3, 3], 6], [0, 1]],
  [[[-1, -2, -3, -4], -6], [1, 3]],
  [[[0, 4, 3, 0], 0], [0, 3]],
];

describe("Two Sum", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`twoSum(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(sortDeep(solve(...args))).toEqual(sortDeep(expected));
    });
  }
  it("reste rapide sur une grande entrée", () => {
    expectFast(() => twoSum(Array.from({ length: 100_000 }, (_, i) => i), 199_997));
  });
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
