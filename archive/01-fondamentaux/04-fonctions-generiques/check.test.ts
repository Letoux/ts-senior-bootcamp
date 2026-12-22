import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { chunk, groupBy, maxBy, partition, uniqBy, zip } from "./exercise.js";

describe("groupBy", () => {
  it("regroupe par clé en conservant l'ordre", () => {
    const g = groupBy(["a", "bb", "c", "dd", "eee"], (s) => s.length);
    expect([...g.entries()]).toEqual([
      [1, ["a", "c"]],
      [2, ["bb", "dd"]],
      [3, ["eee"]],
    ]);
  });
  it("renvoie une Map vide pour une entrée vide", () => expect(groupBy([], (x) => x).size).toBe(0));
  it("accepte des clés non string (objets)", () => {
    const k1 = { id: 1 };
    const g = groupBy([{ k: k1, v: 1 }, { k: k1, v: 2 }], (x) => x.k);
    expect(g.get(k1)?.length).toBe(2);
  });
});

describe("partition", () => {
  it("sépare selon le prédicat", () => {
    expect(partition([1, 2, 3, 4, 5], (n) => n % 2 === 0)).toEqual([[2, 4], [1, 3, 5]]);
  });
  it("fonctionne avec un type guard", () => {
    const [nums, strs] = partition([1, "a", 2, "b"], (x): x is number => typeof x === "number");
    expect(nums).toEqual([1, 2]);
    expect(strs).toEqual(["a", "b"]);
  });
  it("ne mute pas l'entrée", () => {
    const input = Object.freeze([3, 1, 2]);
    partition(input, (n) => n > 1);
    expect(input).toEqual([3, 1, 2]);
  });
});

describe("zip", () => {
  it("associe deux tableaux", () => expect(zip([1, 2], ["a", "b"])).toEqual([[1, "a"], [2, "b"]]));
  it("s'arrête au plus court", () => {
    expect(zip([1, 2, 3], ["a"])).toEqual([[1, "a"]]);
    expect(zip([1], ["a", "b", "c"])).toEqual([[1, "a"]]);
  });
  it("conserve les valeurs undefined présentes dans les tableaux", () => {
    expect(zip([undefined, 2], ["a", undefined])).toEqual([[undefined, "a"], [2, undefined]]);
  });
  it("gère les tableaux vides", () => expect(zip([], [1])).toEqual([]));
});

describe("chunk", () => {
  it("découpe en paquets", () => expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]));
  it("taille plus grande que le tableau", () => expect(chunk([1, 2], 10)).toEqual([[1, 2]]));
  it("tableau vide → []", () => expect(chunk([], 3)).toEqual([]));
  it.each([0, -1, 1.5, Number.NaN])("refuse la taille %s", (size) => {
    expect(() => chunk([1, 2], size)).toThrow(RangeError);
  });
});

describe("uniqBy", () => {
  it("garde le premier de chaque clé", () => {
    const users = [
      { id: 1, v: "a" },
      { id: 2, v: "b" },
      { id: 1, v: "c" },
    ];
    expect(uniqBy(users, (u) => u.id)).toEqual([
      { id: 1, v: "a" },
      { id: 2, v: "b" },
    ]);
  });
  it("traite NaN comme une clé unique (SameValueZero)", () => {
    expect(uniqBy([Number.NaN, Number.NaN, 1], (x) => x)).toHaveLength(2);
  });
});

describe("maxBy", () => {
  it("renvoie l'élément au score maximal", () => {
    expect(maxBy([{ n: "a", s: 1 }, { n: "b", s: 3 }, { n: "c", s: 2 }], (x) => x.s)?.n).toBe("b");
  });
  it("renvoie le premier en cas d'égalité", () => {
    expect(maxBy([{ n: "a", s: 3 }, { n: "b", s: 3 }], (x) => x.s)?.n).toBe("a");
  });
  it("gère les scores négatifs", () => expect(maxBy([-5, -2, -9], (x) => x)).toBe(-2));
  it("gère un score -Infinity", () => expect(maxBy([Number.NEGATIVE_INFINITY], (x) => x)).toBe(Number.NEGATIVE_INFINITY));
  it("renvoie undefined pour un tableau vide", () => expect(maxBy([], (x: number) => x)).toBeUndefined());
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
