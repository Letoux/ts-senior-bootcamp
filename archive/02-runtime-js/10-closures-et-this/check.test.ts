import { describe, expect, it, vi } from "vitest";
import { expectNoCheats, expectNotUsed, source } from "../../../scripts/test-helpers.js";
import { createCounter, createHandlers, memoize, once, Ticker } from "./exercise.js";

describe("once", () => {
  it("n'appelle fn qu'une fois et renvoie toujours le premier résultat", () => {
    const fn = vi.fn((x: number) => x * 2);
    const f = once(fn);
    expect(f(2)).toBe(4);
    expect(f(10)).toBe(4);
    expect(fn).toHaveBeenCalledTimes(1);
  });
  it("transmet les arguments du premier appel", () => {
    const fn = vi.fn((a: string, b: string) => a + b);
    once(fn)("a", "b");
    expect(fn).toHaveBeenCalledWith("a", "b");
  });
  it("réessaie si le premier appel a levé une exception", () => {
    let calls = 0;
    const f = once(() => {
      calls++;
      if (calls === 1) throw new Error("boom");
      return "ok";
    });
    expect(() => f()).toThrow("boom");
    expect(f()).toBe("ok");
    expect(f()).toBe("ok");
    expect(calls).toBe(2);
  });
  it("mémorise aussi un résultat undefined", () => {
    const fn = vi.fn(() => undefined);
    const f = once(fn);
    f();
    f();
    expect(fn).toHaveBeenCalledTimes(1);
  });
});

describe("memoize", () => {
  it("met en cache par arguments", () => {
    const fn = vi.fn((a: number, b: number) => a + b);
    const m = memoize(fn);
    expect(m(1, 2)).toBe(3);
    expect(m(1, 2)).toBe(3);
    expect(m(2, 1)).toBe(3);
    expect(fn).toHaveBeenCalledTimes(2);
    expect(m.cache.size).toBe(2);
  });
  it("accepte une fonction de clé personnalisée", () => {
    const fn = vi.fn((u: { id: number; name: string }) => u.name.toUpperCase());
    const m = memoize(fn, (u) => String(u.id));
    m({ id: 1, name: "a" });
    expect(m({ id: 1, name: "autre" })).toBe("A");
    expect(fn).toHaveBeenCalledTimes(1);
  });
  it("met en cache les résultats falsy (0, undefined)", () => {
    const fn = vi.fn((_x: number) => undefined);
    const m = memoize(fn);
    m(1);
    m(1);
    expect(fn).toHaveBeenCalledTimes(1);
  });
  it("clear vide le cache", () => {
    const fn = vi.fn((x: number) => x);
    const m = memoize(fn);
    m(1);
    m.clear();
    m(1);
    expect(fn).toHaveBeenCalledTimes(2);
  });
});

describe("createCounter", () => {
  it("incrémente, décrémente, reset", () => {
    const c = createCounter(10);
    expect(c.increment()).toBe(11);
    expect(c.increment()).toBe(12);
    expect(c.decrement()).toBe(11);
    c.reset();
    expect(c.value()).toBe(10);
  });
  it("fonctionne avec des méthodes détachées", () => {
    const { increment, value } = createCounter();
    increment();
    increment();
    expect(value()).toBe(2);
  });
  it("les compteurs sont indépendants et l'état est privé", () => {
    const a = createCounter();
    const b = createCounter();
    a.increment();
    expect(b.value()).toBe(0);
    expect(Object.values(a).every((v) => typeof v === "function")).toBe(true);
  });
});

describe("createHandlers", () => {
  it("chaque fonction renvoie son propre index", () => {
    expect(createHandlers(4).map((h) => h())).toEqual([0, 1, 2, 3]);
  });
  it("n=0 → []", () => expect(createHandlers(0)).toEqual([]));
});

describe("Ticker", () => {
  it("le callback garde son this", () => {
    const t = new Ticker();
    const callbacks: (() => void)[] = [];
    t.start((cb) => callbacks.push(cb));
    callbacks.forEach((cb) => cb());
    callbacks.forEach((cb) => cb());
    expect(t.count).toBe(2);
  });
  it("fonctionne avec setTimeout", async () => {
    const t = new Ticker();
    t.start((cb) => setTimeout(cb, 0));
    await new Promise((r) => setTimeout(r, 5));
    expect(t.count).toBe(1);
  });
  it("start() n'a pas été modifié", () => {
    expect(source(import.meta.dirname)).toMatch(/start\(scheduler: \(cb: \(\) => void\) => void\): void \{\s*scheduler\(this\.tick\);\s*\}/);
  });
});

describe("contraintes", () => {
  const src = source(import.meta.dirname);
  it("pas de triche de typage", () => expectNoCheats(src));
  it("pas de var", () => expectNotUsed(src, /\bvar\s/, "`var`"));
});
