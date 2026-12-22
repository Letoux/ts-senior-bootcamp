import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { Trie } from "./exercise.js";

const make = () => {
  const t = new Trie();
  t.insert("car", 5);
  t.insert("cart", 3);
  t.insert("carbon", 3);
  t.insert("care", 8);
  t.insert("cat", 1);
  t.insert("dog", 10);
  return t;
};

describe("Trie", () => {
  it("insert / has / count", () => {
    const t = make();
    expect(t.count).toBe(6);
    expect(t.has("car")).toBe(true);
    expect(t.has("ca")).toBe(false);
    expect(t.has("CARE")).toBe(true);
    expect(t.has("cars")).toBe(false);
  });
  it("réinsérer additionne les poids sans compter deux fois", () => {
    const t = make();
    t.insert("Cat", 10);
    expect(t.count).toBe(6);
    expect(t.suggest("ca", 1)).toEqual(["cat"]);
  });
  it("ignore le mot vide", () => {
    const t = new Trie();
    t.insert("");
    expect(t.count).toBe(0);
  });
  it("suggest : poids décroissant puis alphabétique, limité à k", () => {
    const t = make();
    expect(t.suggest("car", 10)).toEqual(["care", "car", "carbon", "cart"]);
    expect(t.suggest("car", 2)).toEqual(["care", "car"]);
    expect(t.suggest("CA", 10)).toEqual(["care", "car", "carbon", "cart", "cat"]);
    expect(t.suggest("", 2)).toEqual(["dog", "care"]);
    expect(t.suggest("x", 3)).toEqual([]);
    expect(t.suggest("car", 0)).toEqual([]);
  });
  it("gère l'Unicode", () => {
    const t = new Trie();
    t.insert("élève");
    t.insert("élan", 2);
    expect(t.suggest("él", 5)).toEqual(["élan", "élève"]);
  });
  it("delete retire le mot et élague les nœuds inutiles", () => {
    const t = new Trie();
    t.insert("car");
    const afterCar = t.nodeCount;
    t.insert("carbon");
    expect(t.delete("carbon")).toBe(true);
    expect(t.nodeCount).toBe(afterCar);
    expect(t.has("car")).toBe(true);
    expect(t.delete("carbon")).toBe(false);
    expect(t.delete("ca")).toBe(false);
    expect(t.delete("car")).toBe(true);
    expect(t.nodeCount).toBe(1);
    expect(t.count).toBe(0);
  });
  it("delete d'un préfixe d'un autre mot ne casse pas l'autre", () => {
    const t = make();
    t.delete("car");
    expect(t.has("cart")).toBe(true);
    expect(t.suggest("car", 10)).toEqual(["care", "carbon", "cart"]);
  });
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
