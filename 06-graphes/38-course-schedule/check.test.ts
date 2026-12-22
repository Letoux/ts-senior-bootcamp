import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { canFinish } from "./exercise.js";

const solve = canFinish;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[2, [[1, 0]]], true],
  [[2, [[1, 0], [0, 1]]], false],
  [[4, [[1, 0], [2, 0], [3, 1], [3, 2]]], true],
  [[3, [[0, 1], [1, 2], [2, 0]]], false],
  [[1, []], true],
];

describe("Course Schedule", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`canFinish(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
