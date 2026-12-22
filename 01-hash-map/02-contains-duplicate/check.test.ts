import { describe, expect, it } from "vitest";
import { expectFast, expectNoCheats, source } from "../../scripts/test-helpers.js";
import { containsDuplicate } from "./exercise.js";

const solve = containsDuplicate;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[1, 2, 3, 1]], true],
  [[[1, 2, 3, 4]], false],
  [[[]], false],
  [[[0, 0]], true],
];

describe("Contains Duplicate", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`containsDuplicate(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("reste rapide sur une grande entrée", () => {
    expectFast(() => containsDuplicate(Array.from({ length: 100_000 }, (_, i) => i)));
  });
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
