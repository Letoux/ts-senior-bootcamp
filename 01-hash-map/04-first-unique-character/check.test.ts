import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { firstUniqChar } from "./exercise.js";

const solve = firstUniqChar;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [["leetcode"], 0],
  [["loveleetcode"], 2],
  [["aabb"], -1],
  [["z"], 0],
  [[""], -1],
];

describe("First Unique Character", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`firstUniqChar(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(solve(...args)).toEqual(expected);
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
