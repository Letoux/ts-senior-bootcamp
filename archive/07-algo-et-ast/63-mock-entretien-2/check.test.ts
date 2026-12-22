import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { applyPatch, diff, type Json } from "./exercise.js";

describe("diff", () => {
  it("valeurs égales → aucun changement", () => {
    expect(diff({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })).toEqual([]);
  });
  it("objets : modifiés, supprimés puis ajoutés", () => {
    expect(diff({ a: 1, b: 2, c: 3 }, { a: 1, c: 30, d: 4, b2: true })).toEqual([
      { op: "remove", path: ["b"], oldValue: 2 },
      { op: "replace", path: ["c"], value: 30, oldValue: 3 },
      { op: "add", path: ["d"], value: 4 },
      { op: "add", path: ["b2"], value: true },
    ]);
  });
  it("imbrication", () => {
    expect(diff({ db: { pool: { max: 10 } } }, { db: { pool: { max: 20 } } })).toEqual([
      { op: "replace", path: ["db", "pool", "max"], value: 20, oldValue: 10 },
    ]);
  });
  it("tableaux : index communs, ajouts croissants, suppressions décroissantes", () => {
    expect(diff([1, 2, 3, 4], [1, 9])).toEqual([
      { op: "replace", path: [1], value: 9, oldValue: 2 },
      { op: "remove", path: [3], oldValue: 4 },
      { op: "remove", path: [2], oldValue: 3 },
    ]);
    expect(diff(["a"], ["a", "b", "c"])).toEqual([
      { op: "add", path: [1], value: "b" },
      { op: "add", path: [2], value: "c" },
    ]);
  });
  it("types différents → replace", () => {
    expect(diff({ a: [1] }, { a: { 0: 1 } })).toEqual([{ op: "replace", path: ["a"], value: { 0: 1 }, oldValue: [1] }]);
    expect(diff(1, "1")).toEqual([{ op: "replace", path: [], value: "1", oldValue: 1 }]);
    expect(diff(null, {})).toEqual([{ op: "replace", path: [], value: {}, oldValue: null }]);
  });
});

describe("applyPatch", () => {
  it("applique sans muter l'entrée", () => {
    const a: Json = { users: [{ name: "Ada" }], v: 1 };
    const b: Json = { users: [{ name: "Ada", admin: true }, { name: "Bob" }], v: 2 };
    const copy = structuredClone(a);
    expect(applyPatch(a, diff(a, b))).toEqual(b);
    expect(a).toEqual(copy);
  });
  it("lève sur un chemin invalide", () => {
    expect(() => applyPatch({ a: 1 }, [{ op: "remove", path: ["b"], oldValue: 1 }])).toThrow();
    expect(() => applyPatch({ a: 1 }, [{ op: "add", path: ["a"], value: 2 }])).toThrow();
    expect(() => applyPatch({ a: 1 }, [{ op: "replace", path: ["x", "y"], value: 2, oldValue: 1 }])).toThrow();
    expect(() => applyPatch([1], [{ op: "remove", path: [5], oldValue: 1 }])).toThrow();
  });
  it("aller-retour pour des JSON quelconques (propriété)", () => {
    const json = fc.jsonValue({ maxDepth: 3 }) as fc.Arbitrary<Json>;
    fc.assert(
      fc.property(json, json, (a, b) => {
        expect(applyPatch(a, diff(a, b))).toEqual(b);
      }),
      { numRuns: 300 },
    );
  });
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
