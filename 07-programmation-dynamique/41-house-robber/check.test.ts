import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { rob } from "./exercise.js";

const solve = rob;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[1, 2, 3, 1]], 4],
  [[[2, 7, 9, 3, 1]], 12],
  [[[2, 1, 1, 2]], 4],
  [[[5]], 5],
  [[[]], 0],
];

describe("House Robber", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`rob(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
