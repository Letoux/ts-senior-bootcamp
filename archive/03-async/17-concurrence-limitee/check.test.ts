import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { createLimiter, mapConcurrent } from "./exercise.js";

/** Tâche instrumentée : mesure la concurrence maximale observée. */
function tracker() {
  const stats = { active: 0, max: 0, started: [] as number[] };
  const task = async (ms: number, id: number, failWith?: string) => {
    stats.started.push(id);
    stats.active++;
    stats.max = Math.max(stats.max, stats.active);
    await new Promise((r) => setTimeout(r, ms));
    stats.active--;
    if (failWith) throw new Error(failWith);
    return id * 10;
  };
  return { stats, task };
}

describe("mapConcurrent", () => {
  it("respecte la limite et garde l'ordre des résultats", async () => {
    const { stats, task } = tracker();
    const durations = [30, 5, 20, 1, 15, 8, 3, 25];
    const res = await mapConcurrent(durations, 3, (ms, i) => task(ms, i));
    expect(res).toEqual([0, 10, 20, 30, 40, 50, 60, 70]);
    expect(stats.max).toBe(3);
  });
  it("utilise réellement la concurrence disponible", async () => {
    const { stats, task } = tracker();
    await mapConcurrent([10, 10, 10, 10], 10, (ms, i) => task(ms, i));
    expect(stats.max).toBe(4);
  });
  it("limit 1 = séquentiel", async () => {
    const { stats, task } = tracker();
    await mapConcurrent([3, 1, 2], 1, (ms, i) => task(ms, i));
    expect(stats.max).toBe(1);
  });
  it("rejette à la première erreur et ne lance plus de tâche", async () => {
    const { stats, task } = tracker();
    const p = mapConcurrent([5, 5, 5, 5, 5, 5], 2, (ms, i) => task(ms, i, i === 1 ? "boom" : undefined));
    await expect(p).rejects.toThrow("boom");
    await new Promise((r) => setTimeout(r, 30));
    expect(stats.started.length).toBeLessThanOrEqual(3);
  });
  it("entrée vide → []", async () => expect(await mapConcurrent([], 3, async (x) => x)).toEqual([]));
  it.each([0, -1, 1.5])("limit %s invalide → RangeError", async (limit) => {
    await expect(mapConcurrent([1], limit, async (x) => x)).rejects.toThrow(RangeError);
  });
});

describe("createLimiter", () => {
  it("limite et expose activeCount / pendingCount", async () => {
    const { stats, task } = tracker();
    const limit = createLimiter(2);
    const all = [10, 10, 10, 10, 10].map((ms, i) => limit(() => task(ms, i)));
    expect(limit.activeCount).toBe(2);
    expect(limit.pendingCount).toBe(3);
    expect(await Promise.all(all)).toEqual([0, 10, 20, 30, 40]);
    expect(stats.max).toBe(2);
    expect(limit.activeCount).toBe(0);
    expect(limit.pendingCount).toBe(0);
  });
  it("démarre les tâches en FIFO", async () => {
    const { stats, task } = tracker();
    const limit = createLimiter(1);
    await Promise.all([5, 1, 3, 2].map((ms, i) => limit(() => task(ms, i))));
    expect(stats.started).toEqual([0, 1, 2, 3]);
  });
  it("une tâche en échec libère sa place et rejette seulement sa promesse", async () => {
    const limit = createLimiter(1);
    const a = limit(async () => {
      throw new Error("a");
    });
    const b = limit(async () => "b");
    await expect(a).rejects.toThrow("a");
    expect(await b).toBe("b");
  });
  it("une tâche qui lève de façon synchrone est convertie en rejet", async () => {
    const limit = createLimiter(1);
    const bad = (): Promise<never> => {
      throw new Error("sync");
    };
    await expect(limit(bad)).rejects.toThrow("sync");
    expect(await limit(async () => 1)).toBe(1);
  });
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
