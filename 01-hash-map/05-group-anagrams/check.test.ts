import { describe, expect, it } from "vitest";
import { expectNoCheats, sortDeep, source } from "../../scripts/test-helpers.js";
import { groupAnagrams } from "./exercise.js";

const solve = groupAnagrams;

const cases: [args: Parameters<typeof solve>, expected: unknown][] = [
  [[["eat", "tea", "tan", "ate", "nat", "bat"]], [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]],
  [[["a"]], [["a"]]],
  [[[""]], [[""]]],
  [[["ab", "ba", "ab"]], [["ab", "ab", "ba"]]],
  [[[]], []],
];

describe("Group Anagrams", () => {
  for (const [args, expected] of cases) {
    const shown = args.map((a) => JSON.stringify(a)).join(", ");
    it(`groupAnagrams(${shown}) → ${JSON.stringify(expected)}`, () => {
      expect(sortDeep(solve(...args))).toEqual(sortDeep(expected));
    });
  }
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
