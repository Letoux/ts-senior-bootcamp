import { describe, expect, it } from "vitest";
import { expectFast, expectNoCheats, source } from "../../scripts/test-helpers.js";
import { LRUCache } from "./exercise.js";

describe("LRU Cache", () => {
  it("retire la clé la moins récemment utilisée", () => {
    const cache = new LRUCache(2);
    cache.put(1, 10);
    cache.put(2, 20);
    expect(cache.get(1)).toBe(10);
    cache.put(3, 30);
    expect(cache.get(2)).toBe(-1);
    expect(cache.get(1)).toBe(10);
    expect(cache.get(3)).toBe(30);
  });
  it("mettre à jour une clé la rend récente et n'évince rien", () => {
    const cache = new LRUCache(2);
    cache.put(1, 1);
    cache.put(2, 2);
    cache.put(1, 100);
    expect(cache.get(2)).toBe(2);
    cache.put(1, 101);
    cache.put(3, 3);
    expect(cache.get(2)).toBe(-1);
    expect(cache.get(1)).toBe(101);
  });
  it("garde la valeur 0 et la clé 0", () => {
    const cache = new LRUCache(1);
    cache.put(0, 0);
    expect(cache.get(0)).toBe(0);
    cache.put(5, 5);
    expect(cache.get(0)).toBe(-1);
  });
  it("reste rapide avec beaucoup de clés", () => {
    expectFast(() => {
      const cache = new LRUCache(50_000);
      for (let i = 0; i < 100_000; i++) cache.put(i, i);
      for (let i = 0; i < 100_000; i++) cache.get(i);
    });
  });
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
