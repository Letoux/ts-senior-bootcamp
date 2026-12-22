import { describe, expect, it, vi } from "vitest";
import { expectNoCheats, expectNotUsed, source } from "../../../scripts/test-helpers.js";
import { type Ctx, rateLimit, SlidingWindowLimiter, TokenBucket } from "./exercise.js";

describe("TokenBucket", () => {
  it("démarre plein et refuse quand c'est vide", () => {
    const t = 0;
    const b = new TokenBucket({ capacity: 3, refillPerSecond: 1, now: () => t });
    expect([b.tryRemove(), b.tryRemove(), b.tryRemove(), b.tryRemove()]).toEqual([true, true, true, false]);
  });
  it("se remplit continûment et plafonne", () => {
    let t = 0;
    const b = new TokenBucket({ capacity: 10, refillPerSecond: 2, now: () => t });
    b.tryRemove(10);
    t = 250;
    expect(b.available()).toBeCloseTo(0.5);
    t = 1000;
    expect(b.available()).toBeCloseTo(2);
    t = 60_000;
    expect(b.available()).toBe(10);
  });
  it("tryRemove(n) est atomique", () => {
    const t = 0;
    const b = new TokenBucket({ capacity: 5, refillPerSecond: 1, now: () => t });
    b.tryRemove(4);
    expect(b.tryRemove(2)).toBe(false);
    expect(b.available()).toBe(1);
  });
  it("msUntilAvailable", () => {
    let t = 0;
    const b = new TokenBucket({ capacity: 5, refillPerSecond: 2, now: () => t });
    expect(b.msUntilAvailable()).toBe(0);
    b.tryRemove(5);
    expect(b.msUntilAvailable(1)).toBe(500);
    expect(b.msUntilAvailable(3)).toBe(1500);
    expect(b.msUntilAvailable(6)).toBe(Number.POSITIVE_INFINITY);
    t = 500;
    expect(b.tryRemove()).toBe(true);
  });
});

describe("SlidingWindowLimiter", () => {
  it("limite par clé sur une fenêtre glissante", () => {
    let t = 0;
    const l = new SlidingWindowLimiter({ limit: 3, windowMs: 1000, now: () => t });
    expect(l.hit("a")).toEqual({ allowed: true, remaining: 2, retryAfterMs: 0 });
    t = 100;
    l.hit("a");
    t = 200;
    expect(l.hit("a")).toEqual({ allowed: true, remaining: 0, retryAfterMs: 0 });
    t = 300;
    expect(l.hit("a")).toEqual({ allowed: false, remaining: 0, retryAfterMs: 700 });
    expect(l.hit("b").allowed).toBe(true);
  });
  it("une place se libère exactement quand la plus ancienne sort de la fenêtre", () => {
    let t = 0;
    const l = new SlidingWindowLimiter({ limit: 2, windowMs: 1000, now: () => t });
    l.hit("k");
    t = 500;
    l.hit("k");
    t = 999;
    expect(l.hit("k").allowed).toBe(false);
    t = 1000;
    expect(l.hit("k").allowed).toBe(true);
  });
  it("les refus ne comptent pas", () => {
    let t = 0;
    const l = new SlidingWindowLimiter({ limit: 1, windowMs: 1000, now: () => t });
    l.hit("k");
    for (let i = 0; i < 10; i++) {
      t += 50;
      l.hit("k");
    }
    t = 1000;
    expect(l.hit("k").allowed).toBe(true);
  });
  it("prune nettoie les clés inactives", () => {
    let t = 0;
    const l = new SlidingWindowLimiter({ limit: 5, windowMs: 1000, now: () => t });
    for (let i = 0; i < 100; i++) l.hit(`ip-${i}`);
    expect(l.size).toBe(100);
    t = 5000;
    l.prune();
    expect(l.size).toBe(0);
  });
});

describe("rateLimit (middleware)", () => {
  const ctx = (ip: string): Ctx => ({ ip, status: 200, body: undefined, headers: {} });
  it("laisse passer puis répond 429 avec Retry-After en secondes", async () => {
    let t = 0;
    const mw = rateLimit({ limiter: new SlidingWindowLimiter({ limit: 1, windowMs: 1500, now: () => t }), keyOf: (c) => c.ip });
    const next = vi.fn(async () => {});
    const c1 = ctx("1.1.1.1");
    await mw(c1, next);
    expect(next).toHaveBeenCalledTimes(1);
    expect(c1.headers["x-ratelimit-remaining"]).toBe("0");
    t = 100;
    const c2 = ctx("1.1.1.1");
    await mw(c2, next);
    expect(next).toHaveBeenCalledTimes(1);
    expect(c2.status).toBe(429);
    expect(c2.body).toEqual({ error: "Trop de requêtes" });
    expect(c2.headers["retry-after"]).toBe("2");
  });
});

describe("contraintes", () => {
  const src = source(import.meta.dirname);
  it("pas de triche de typage", () => expectNoCheats(src));
  it("pas de timers", () => expectNotUsed(src, /setInterval|setTimeout|Date\.now/, "les timers et Date.now (utilise now())"));
});
