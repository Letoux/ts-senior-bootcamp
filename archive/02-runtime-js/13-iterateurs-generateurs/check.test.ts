import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { Lazy, naturals, range, take, zipIter } from "./exercise.js";

/** Source infinie qui compte combien d'éléments ont été lus. */
function counting() {
  const stats = { pulled: 0, closed: false };
  const iterable: Iterable<number> = {
    [Symbol.iterator]() {
      let n = 0;
      return {
        next: () => {
          stats.pulled++;
          return { value: n++, done: false };
        },
        return: () => {
          stats.closed = true;
          return { value: undefined, done: true };
        },
      };
    },
  };
  return { iterable, stats };
}

describe("range / naturals", () => {
  it("range croissant, décroissant, vide", () => {
    expect([...range(0, 5)]).toEqual([0, 1, 2, 3, 4]);
    expect([...range(0, 10, 3)]).toEqual([0, 3, 6, 9]);
    expect([...range(5, 0, -2)]).toEqual([5, 3, 1]);
    expect([...range(3, 3)]).toEqual([]);
    expect([...range(5, 0)]).toEqual([]);
  });
  it("step 0 → RangeError", () => expect(() => [...range(0, 5, 0)]).toThrow(RangeError));
  it("naturals est infini mais paresseux", () => {
    const it = naturals();
    expect([it.next().value, it.next().value, it.next().value]).toEqual([0, 1, 2]);
  });
});

describe("take", () => {
  it("prend les n premiers", () => expect([...take([1, 2, 3, 4], 2)]).toEqual([1, 2]));
  it("n > longueur", () => expect([...take([1, 2], 5)]).toEqual([1, 2]));
  it("n <= 0 ne lit rien", () => {
    const { iterable, stats } = counting();
    expect([...take(iterable, 0)]).toEqual([]);
    expect(stats.pulled).toBe(0);
  });
  it("ne lit pas au-delà du n-ième et ferme la source", () => {
    const { iterable, stats } = counting();
    expect([...take(iterable, 3)]).toEqual([0, 1, 2]);
    expect(stats.pulled).toBe(3);
    expect(stats.closed).toBe(true);
  });
});

describe("zipIter", () => {
  it("s'arrête au plus court", () => {
    expect([...zipIter([1, 2, 3], "ab")]).toEqual([[1, "a"], [2, "b"]]);
    expect([...zipIter(naturals(), ["x", "y"])]).toEqual([[0, "x"], [1, "y"]]);
  });
});

describe("Lazy", () => {
  it("pipeline sur une source infinie", () => {
    expect(Lazy.of(naturals()).map((n) => n * n).filter((n) => n % 2 === 1).take(3).toArray()).toEqual([1, 9, 25]);
  });
  it("ne calcule rien avant l'opération terminale", () => {
    let calls = 0;
    const l = Lazy.of([1, 2, 3]).map((x) => {
      calls++;
      return x;
    });
    expect(calls).toBe(0);
    l.toArray();
    expect(calls).toBe(3);
  });
  it("ne calcule que le nécessaire", () => {
    let calls = 0;
    const first = Lazy.of(naturals())
      .map((x) => {
        calls++;
        return x * 10;
      })
      .filter((x) => x > 25)
      .first();
    expect(first).toBe(30);
    expect(calls).toBe(4);
  });
  it("est ré-itérable si la source l'est", () => {
    const l = Lazy.of([1, 2, 3]).map((x) => x * 2);
    expect(l.toArray()).toEqual([2, 4, 6]);
    expect(l.toArray()).toEqual([2, 4, 6]);
    expect([...l]).toEqual([2, 4, 6]);
  });
  it("flatMap, reduce, first sur vide", () => {
    expect(Lazy.of(["ab", "c"]).flatMap((s) => s).toArray()).toEqual(["a", "b", "c"]);
    expect(Lazy.of(range(1, 5)).reduce((a, b) => a + b, 0)).toBe(10);
    expect(Lazy.of([]).first()).toBeUndefined();
  });
  it("chaque opération renvoie un nouveau Lazy (immuable)", () => {
    const base = Lazy.of([1, 2, 3]);
    base.map((x) => x * 100);
    expect(base.toArray()).toEqual([1, 2, 3]);
  });
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
