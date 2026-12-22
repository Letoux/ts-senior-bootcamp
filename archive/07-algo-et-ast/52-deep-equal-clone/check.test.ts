import { describe, expect, it } from "vitest";
import { expectNoCheats, expectNotUsed, source } from "../../../scripts/test-helpers.js";
import { deepClone, deepEqual } from "./exercise.js";

class Point {
  constructor(
    public x: number,
    public y: number,
  ) {}
  norm() {
    return Math.hypot(this.x, this.y);
  }
}

describe("deepEqual", () => {
  it.each([
    [1, 1, true],
    [0, -0, true],
    [Number.NaN, Number.NaN, true],
    ["a", "a", true],
    [null, undefined, false],
    [1, "1", false],
    [{ a: 1, b: [1, 2] }, { b: [1, 2], a: 1 }, true],
    [{ a: 1 }, { a: 1, b: undefined }, false],
    [[1, 2], [1, 2, 3], false],
    [[1, [2, [3]]], [1, [2, [3]]], true],
    [[], {}, false],
    [new Date(5), new Date(5), true],
    [new Date(5), new Date(6), false],
    [/a/gi, /a/gi, true],
    [/a/g, /a/i, false],
  ])("deepEqual(%j, %j) → %s", (a, b, expected) => expect(deepEqual(a, b)).toBe(expected));

  it("Map et Set", () => {
    expect(deepEqual(new Map([["a", { x: 1 }]]), new Map([["a", { x: 1 }]]))).toBe(true);
    expect(deepEqual(new Map([["a", 1]]), new Map([["b", 1]]))).toBe(false);
    expect(deepEqual(new Set([1, 2, 3]), new Set([3, 2, 1]))).toBe(true);
    expect(deepEqual(new Set([1, 2]), new Set([1, 3]))).toBe(false);
    expect(deepEqual(new Map(), {})).toBe(false);
  });
  it("tient compte du prototype", () => {
    expect(deepEqual(new Point(1, 2), new Point(1, 2))).toBe(true);
    expect(deepEqual(new Point(1, 2), { x: 1, y: 2 })).toBe(false);
  });
  it("gère les cycles", () => {
    const a: Record<string, unknown> = { v: 1 };
    a.self = a;
    const b: Record<string, unknown> = { v: 1 };
    b.self = b;
    expect(deepEqual(a, b)).toBe(true);
    const c: Record<string, unknown> = { v: 2 };
    c.self = c;
    expect(deepEqual(a, c)).toBe(false);
  });
});

describe("deepClone", () => {
  it("copie en profondeur", () => {
    const src = { a: [1, { b: 2 }], d: new Date(10), m: new Map([["k", { v: 1 }]]), s: new Set([1, 2]), r: /x/g };
    const c = deepClone(src);
    expect(deepEqual(c, src)).toBe(true);
    expect(c).not.toBe(src);
    expect(c.a[1]).not.toBe(src.a[1]);
    expect(c.d).not.toBe(src.d);
    expect(c.m.get("k")).not.toBe(src.m.get("k"));
    expect(c.s).not.toBe(src.s);
    expect(c.r).not.toBe(src.r);
    expect(c.r.flags).toBe("g");
  });
  it("conserve les cycles et les références partagées", () => {
    const shared = { n: 1 };
    const src: Record<string, unknown> = { x: shared, y: shared };
    src.self = src;
    const c = deepClone(src);
    expect(c.self).toBe(c);
    expect(c.x).toBe(c.y);
    expect(c.x).not.toBe(shared);
  });
  it("conserve le prototype et les fonctions", () => {
    const fn = () => 42;
    const c = deepClone({ p: new Point(3, 4), fn });
    expect(c.p).toBeInstanceOf(Point);
    expect(c.p.norm()).toBe(5);
    expect(c.fn).toBe(fn);
  });
  it("primitives et null", () => {
    expect(deepClone(5)).toBe(5);
    expect(deepClone(null)).toBe(null);
    expect(deepClone(undefined)).toBe(undefined);
  });
});

describe("contraintes", () => {
  const src = source(import.meta.dirname);
  it("pas de triche de typage", () => expectNoCheats(src));
  it("pas de raccourci", () => expectNotUsed(src, /structuredClone|JSON\.(parse|stringify)|lodash/, "structuredClone / JSON / lodash"));
});
