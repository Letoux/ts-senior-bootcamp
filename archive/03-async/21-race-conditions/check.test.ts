import { describe, expect, it, vi } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { KeyedMutex, Mutex, SafeInventoryService, singleFlight } from "./exercise.js";
import { BuggyInventoryService, InMemoryStockRepo, OutOfStockError } from "./inventory.js";

const tick = (ms = 2) => new Promise((r) => setTimeout(r, ms));

describe("le bug (démonstration)", () => {
  it("BuggyInventoryService survend", async () => {
    const repo = new InMemoryStockRepo({ BOOK: 5 });
    const svc = new BuggyInventoryService(repo);
    const results = await Promise.allSettled(Array.from({ length: 10 }, () => svc.reserve("BOOK", 1)));
    expect(results.filter((r) => r.status === "fulfilled").length).toBeGreaterThan(5);
  });
});

describe("Mutex", () => {
  it("exécute une tâche à la fois, en FIFO", async () => {
    const m = new Mutex();
    const log: string[] = [];
    let active = 0;
    await Promise.all(
      [3, 1, 2].map((ms, i) =>
        m.runExclusive(async () => {
          active++;
          expect(active).toBe(1);
          log.push(`start${i}`);
          await tick(ms);
          log.push(`end${i}`);
          active--;
        }),
      ),
    );
    expect(log).toEqual(["start0", "end0", "start1", "end1", "start2", "end2"]);
  });
  it("libère le verrou si la tâche échoue et propage l'erreur", async () => {
    const m = new Mutex();
    const a = m.runExclusive(async () => {
      throw new Error("a");
    });
    const b = m.runExclusive(async () => "b");
    await expect(a).rejects.toThrow("a");
    expect(await b).toBe("b");
  });
  it("renvoie la valeur et expose isLocked", async () => {
    const m = new Mutex();
    expect(m.isLocked).toBe(false);
    const p = m.runExclusive(async () => {
      await tick();
      return 42;
    });
    expect(m.isLocked).toBe(true);
    expect(await p).toBe(42);
    expect(m.isLocked).toBe(false);
  });
});

describe("KeyedMutex", () => {
  it("sérialise par clé mais parallélise entre clés", async () => {
    const km = new KeyedMutex();
    const active = new Map<string, number>();
    let maxGlobal = 0;
    let global = 0;
    const task = (key: string) =>
      km.runExclusive(key, async () => {
        active.set(key, (active.get(key) ?? 0) + 1);
        global++;
        maxGlobal = Math.max(maxGlobal, global);
        expect(active.get(key)).toBe(1);
        await tick(3);
        active.set(key, (active.get(key) ?? 0) - 1);
        global--;
      });
    await Promise.all([task("a"), task("a"), task("b"), task("b"), task("c")]);
    expect(maxGlobal).toBe(3);
  });
  it("nettoie les clés inutilisées", async () => {
    const km = new KeyedMutex();
    const p = Promise.all([km.runExclusive("x", () => tick()), km.runExclusive("y", () => tick())]);
    expect(km.size).toBe(2);
    await p;
    expect(km.size).toBe(0);
    await km.runExclusive("z", async () => {
      throw new Error("e");
    }).catch(() => undefined);
    expect(km.size).toBe(0);
  });
});

describe("singleFlight", () => {
  it("fusionne les appels simultanés pour la même clé", async () => {
    const fn = vi.fn(async (k: string) => {
      await tick(5);
      return k.toUpperCase();
    });
    const get = singleFlight(fn);
    const [a, b, c] = await Promise.all([get("x"), get("x"), get("y")]);
    expect([a, b, c]).toEqual(["X", "X", "Y"]);
    expect(fn).toHaveBeenCalledTimes(2);
  });
  it("relance après règlement, y compris après une erreur", async () => {
    let n = 0;
    const get = singleFlight(async (_k: string) => {
      n++;
      await tick();
      if (n === 1) throw new Error("première");
      return n;
    });
    const [r1, r2] = await Promise.allSettled([get("k"), get("k")]);
    expect(r1.status).toBe("rejected");
    expect(r2.status).toBe("rejected");
    expect(await get("k")).toBe(2);
  });
});

describe("SafeInventoryService", () => {
  it("ne survend jamais sous forte concurrence", async () => {
    const repo = new InMemoryStockRepo({ BOOK: 5, PEN: 3 });
    const svc = new SafeInventoryService(repo);
    const results = await Promise.allSettled([
      ...Array.from({ length: 10 }, () => svc.reserve("BOOK", 1)),
      ...Array.from({ length: 5 }, () => svc.reserve("PEN", 1)),
    ]);
    const ok = results.filter((r) => r.status === "fulfilled").length;
    expect(ok).toBe(8);
    expect(await repo.get("BOOK")).toBe(0);
    expect(await repo.get("PEN")).toBe(0);
    const failures = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
    expect(failures.every((f) => f.reason instanceof OutOfStockError)).toBe(true);
  });
  it("renvoie le stock restant", async () => {
    const svc = new SafeInventoryService(new InMemoryStockRepo({ A: 10 }));
    expect(await svc.reserve("A", 3)).toBe(7);
    await expect(svc.reserve("A", 8)).rejects.toBeInstanceOf(OutOfStockError);
  });
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
