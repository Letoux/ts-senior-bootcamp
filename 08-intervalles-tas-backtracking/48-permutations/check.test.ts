import { describe, expect, it } from "vitest";
import { expectNoCheats, sortOuter, source } from "../../scripts/test-helpers.js";
import { permute } from "./exercise.js";

const solve = permute;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[[1, 2]], [[1, 2], [2, 1]]],
  [[[1, 2, 3]], [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]],
  [[[1]], [[1]]],
];

describe("Permutations", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`permute(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(sortOuter(solve(...args))).toEqual(sortOuter(expected));
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
