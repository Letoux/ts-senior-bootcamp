import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { commonFreeSlots, firstSlot, freeSlots, type Interval, merge, overlaps } from "./exercise.js";

const h = (hh: number, mm = 0) => hh * 60 + mm;
const DAY: Interval = [h(9), h(18)];

describe("merge", () => {
  it("fusionne chevauchements et contacts, trie", () => {
    expect(merge([[h(13), h(14)], [h(9), h(10)], [h(9, 30), h(11)], [h(11), h(12)]])).toEqual([[h(9), h(12)], [h(13), h(14)]]);
  });
  it("intervalle inclus dans un autre", () => expect(merge([[1, 10], [2, 3]])).toEqual([[1, 10]]));
  it("ignore les vides et ne mute pas l'entrée", () => {
    const input: Interval[] = [[5, 5], [3, 1], [1, 2]];
    const copy = structuredClone(input);
    expect(merge(input)).toEqual([[1, 2]]);
    expect(input).toEqual(copy);
  });
  it("vide → []", () => expect(merge([])).toEqual([]));
});

describe("freeSlots", () => {
  it("trous entre les occupations, dans la journée", () => {
    expect(freeSlots([[h(10), h(11)], [h(12), h(13)]], DAY, 30)).toEqual([
      [h(9), h(10)],
      [h(11), h(12)],
      [h(13), h(18)],
    ]);
  });
  it("filtre par durée minimale (bornes incluses)", () => {
    expect(freeSlots([[h(9, 30), h(17, 30)]], DAY, 30)).toEqual([[h(9), h(9, 30)], [h(17, 30), h(18)]]);
    expect(freeSlots([[h(9, 30), h(17, 30)]], DAY, 31)).toEqual([]);
  });
  it("occupations qui débordent de la journée", () => {
    expect(freeSlots([[h(7), h(10)], [h(17), h(20)]], DAY, 1)).toEqual([[h(10), h(17)]]);
    expect(freeSlots([[h(0), h(24)]], DAY, 1)).toEqual([]);
  });
  it("journée libre", () => expect(freeSlots([], DAY, 60)).toEqual([[h(9), h(18)]]));
});

describe("plusieurs agendas", () => {
  const alice: Interval[] = [[h(9), h(10, 30)], [h(14), h(15)]];
  const bob: Interval[] = [[h(10), h(12)], [h(16), h(18)]];
  it("commonFreeSlots", () => {
    expect(commonFreeSlots([alice, bob], DAY, 30)).toEqual([[h(12), h(14)], [h(15), h(16)]]);
  });
  it("firstSlot", () => {
    expect(firstSlot([alice, bob], DAY, 90)).toEqual([h(12), h(13, 30)]);
    expect(firstSlot([alice, bob], DAY, 150)).toBeNull();
    expect(firstSlot([], DAY, 30)).toEqual([h(9), h(9, 30)]);
  });
});

describe("overlaps", () => {
  it.each([
    [[1, 5], [4, 8], true],
    [[1, 5], [5, 8], false],
    [[1, 10], [2, 3], true],
    [[6, 8], [1, 5], false],
  ] as const)("%j / %j → %s", (a, b, expected) => expect(overlaps(a, b)).toBe(expected));
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
