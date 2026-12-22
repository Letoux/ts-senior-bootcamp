import { describe, expect, it, vi } from "vitest";
import { expectNoCheats, expectNotUsed, source } from "../../../scripts/test-helpers.js";
import { LRUCache } from "./exercise.js";

describe("LRU", () => {
  it("évince la moins récemment utilisée", () => {
    const c = new LRUCache<string, number>({ maxSize: 2 });
    c.set("a", 1).set("b", 2);
    expect(c.get("a")).toBe(1);
    c.set("c", 3);
    expect(c.get("b")).toBeUndefined();
    expect(c.get("a")).toBe(1);
    expect(c.get("c")).toBe(3);
    expect(c.size).toBe(2);
  });
  it("set sur une clé existante la met à jour et la rafraîchit", () => {
    const c = new LRUCache<string, number>({ maxSize: 2 });
    c.set("a", 1).set("b", 2).set("a", 10).set("c", 3);
    expect(c.get("a")).toBe(10);
    expect(c.has("b")).toBe(false);
  });
  it("has ne change pas l'ordre", () => {
    const c = new LRUCache<string, number>({ maxSize: 2 });
    c.set("a", 1).set("b", 2);
    expect(c.has("a")).toBe(true);
    c.set("c", 3);
    expect(c.has("a")).toBe(false);
  });
  it("maxSize 1", () => {
    const c = new LRUCache<number, string>({ maxSize: 1 });
    c.set(1, "x").set(2, "y");
    expect(c.get(1)).toBeUndefined();
    expect(c.get(2)).toBe("y");
  });
  it.each([0, -1, 1.5])("maxSize %s invalide", (maxSize) => {
    expect(() => new LRUCache({ maxSize })).toThrow(RangeError);
  });
  it("stocke undefined, null et 0 comme des valeurs", () => {
    const c = new LRUCache<string, number | null>({ maxSize: 3 });
    c.set("zero", 0).set("null", null);
    expect(c.has("zero")).toBe(true);
    expect(c.get("zero")).toBe(0);
    expect(c.get("null")).toBeNull();
  });
  it("clés objets (par référence)", () => {
    const k1 = { id: 1 };
    const c = new LRUCache<object, string>({ maxSize: 2 });
    c.set(k1, "un");
    expect(c.get(k1)).toBe("un");
    expect(c.get({ id: 1 })).toBeUndefined();
  });
});

describe("TTL", () => {
  it("expire après ttlMs (bornes)", () => {
    let t = 1000;
    const c = new LRUCache<string, string>({ maxSize: 5, ttlMs: 100, now: () => t });
    c.set("k", "v");
    t = 1099;
    expect(c.get("k")).toBe("v");
    t = 1100;
    expect(c.get("k")).toBeUndefined();
    expect(c.size).toBe(0);
  });
  it("set relance le TTL ; get ne le relance pas", () => {
    let t = 0;
    const c = new LRUCache<string, string>({ maxSize: 5, ttlMs: 100, now: () => t });
    c.set("k", "v");
    t = 90;
    c.get("k");
    t = 100;
    expect(c.has("k")).toBe(false);
    c.set("k", "v2");
    t = 150;
    expect(c.get("k")).toBe("v2");
  });
});

describe("onEvict et stats", () => {
  it("raisons d'éviction", () => {
    let t = 0;
    const onEvict = vi.fn();
    const c = new LRUCache<string, number>({ maxSize: 2, ttlMs: 50, now: () => t, onEvict });
    c.set("a", 1).set("b", 2).set("c", 3);
    c.delete("b");
    t = 60;
    c.get("c");
    expect(onEvict.mock.calls).toEqual([
      ["a", 1, "capacity"],
      ["b", 2, "deleted"],
      ["c", 3, "expired"],
    ]);
  });
  it("delete renvoie un booléen, clear vide sans callback", () => {
    const onEvict = vi.fn();
    const c = new LRUCache<string, number>({ maxSize: 3, onEvict });
    c.set("a", 1);
    expect(c.delete("a")).toBe(true);
    expect(c.delete("a")).toBe(false);
    c.set("b", 2).clear();
    expect(c.size).toBe(0);
    expect(onEvict).toHaveBeenCalledTimes(1);
  });
  it("stats", () => {
    const c = new LRUCache<string, number>({ maxSize: 1 });
    c.get("x");
    c.set("a", 1);
    c.get("a");
    c.get("a");
    c.set("b", 2);
    expect(c.stats()).toEqual({ hits: 2, misses: 1, evictions: 1 });
  });
});

describe("performance", () => {
  it("reste rapide avec 100 000 opérations (O(1))", () => {
    const c = new LRUCache<number, number>({ maxSize: 1000 });
    const start = performance.now();
    for (let i = 0; i < 100_000; i++) {
      c.set(i, i);
      c.get(i - 500);
    }
    expect(performance.now() - start).toBeLessThan(1000);
  });
});

describe("contraintes", () => {
  const src = source(import.meta.dirname);
  it("pas de triche de typage", () => expectNoCheats(src));
  it("pas de parcours linéaire évident", () => expectNotUsed(src, /\[\.\.\.this\.#?\w+\.(keys|entries|values)\(\)\]|Array\.from\(this/, "la conversion de la Map en tableau (O(n))"));
});
