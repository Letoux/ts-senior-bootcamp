import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { CancelledError, createJobQueue } from "./exercise.js";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Tâche qui dure `ms` et respecte l'annulation. */
const work = <T>(ms: number, value: T) => (signal: AbortSignal) =>
  new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => resolve(value), ms);
    signal.addEventListener("abort", () => {
      clearTimeout(t);
      reject(signal.reason);
    });
  });

describe("bases", () => {
  it("exécute un job et renvoie son résultat", async () => {
    const q = createJobQueue({ concurrency: 1 });
    const job = q.add(work(5, 42));
    expect(job.id).toBeTypeOf("string");
    expect(await job.result).toBe(42);
    expect(q.stats()).toEqual({ pending: 0, running: 0, completed: 1, failed: 0, cancelled: 0 });
  });
  it("ids uniques", () => {
    const q = createJobQueue({ concurrency: 1 });
    const ids = new Set(Array.from({ length: 5 }, () => q.add(work(1, 1)).id));
    expect(ids.size).toBe(5);
  });
});

describe("concurrence et priorités", () => {
  it("respecte la limite de concurrence", async () => {
    const q = createJobQueue({ concurrency: 2 });
    let active = 0;
    let max = 0;
    const jobs = Array.from({ length: 6 }, () =>
      q.add(async () => {
        active++;
        max = Math.max(max, active);
        await sleep(10);
        active--;
      }),
    );
    await Promise.all(jobs.map((j) => j.result));
    expect(max).toBe(2);
  });
  it("priorité décroissante, puis FIFO", async () => {
    const q = createJobQueue({ concurrency: 1 });
    const order: string[] = [];
    const mk = (name: string) => async () => {
      order.push(name);
      await sleep(2);
    };
    const jobs = [q.add(mk("bas-1")), q.add(mk("haut"), { priority: 10 }), q.add(mk("bas-2")), q.add(mk("moyen"), { priority: 5 })];
    await Promise.all(jobs.map((j) => j.result));
    expect(order).toEqual(["haut", "moyen", "bas-1", "bas-2"]);
  });
});

describe("nouvelles tentatives", () => {
  it("relance jusqu'à maxRetries puis rejette avec la dernière erreur", async () => {
    const q = createJobQueue({ concurrency: 1, maxRetries: 2 });
    const attempts: number[] = [];
    const job = q.add(async (_s, attempt) => {
      attempts.push(attempt);
      throw new Error(`essai ${attempt}`);
    });
    await expect(job.result).rejects.toThrow("essai 3");
    expect(attempts).toEqual([1, 2, 3]);
    expect(q.stats().failed).toBe(1);
  });
  it("réussit après des échecs", async () => {
    const q = createJobQueue({ concurrency: 1, maxRetries: 3 });
    const job = q.add(async (_s, attempt) => {
      if (attempt < 3) throw new Error("pas encore");
      return "ok";
    });
    expect(await job.result).toBe("ok");
  });
  it("pendant l'attente avant nouvelle tentative, le job ne bloque pas la concurrence", async () => {
    const q = createJobQueue({ concurrency: 1, maxRetries: 1, retryDelayMs: 50 });
    const order: string[] = [];
    const a = q.add(async (_s, attempt) => {
      order.push(`a${attempt}`);
      if (attempt === 1) throw new Error("x");
    });
    const b = q.add(async () => {
      order.push("b");
    });
    await Promise.all([a.result, b.result]);
    expect(order).toEqual(["a1", "b", "a2"]);
  });
});

describe("annulation", () => {
  it("annule un job en attente", async () => {
    const q = createJobQueue({ concurrency: 1 });
    q.add(work(20, 1));
    let ran = false;
    const b = q.add(async () => {
      ran = true;
    });
    expect(b.cancel()).toBe(true);
    await expect(b.result).rejects.toBeInstanceOf(CancelledError);
    await q.onIdle();
    expect(ran).toBe(false);
    expect(q.stats().cancelled).toBe(1);
  });
  it("annule un job en cours via son AbortSignal, sans le relancer", async () => {
    const q = createJobQueue({ concurrency: 1, maxRetries: 5 });
    let attempts = 0;
    const job = q.add((signal) => {
      attempts++;
      return work(1000, "trop tard")(signal);
    });
    await sleep(10);
    expect(job.cancel()).toBe(true);
    await expect(job.result).rejects.toBeInstanceOf(CancelledError);
    await q.onIdle();
    expect(attempts).toBe(1);
  });
  it("cancel renvoie false pour un job terminé", async () => {
    const q = createJobQueue({ concurrency: 1 });
    const job = q.add(work(1, 1));
    await job.result;
    expect(job.cancel()).toBe(false);
  });
  it("annuler pendant l'attente d'une nouvelle tentative", async () => {
    const q = createJobQueue({ concurrency: 1, maxRetries: 3, retryDelayMs: 1000 });
    let attempts = 0;
    const job = q.add(async () => {
      attempts++;
      throw new Error("x");
    });
    await sleep(10);
    expect(q.stats().pending).toBe(1);
    job.cancel();
    await expect(job.result).rejects.toBeInstanceOf(CancelledError);
    await q.onIdle();
    expect(attempts).toBe(1);
  });
});

describe("onIdle et stats", () => {
  it("onIdle se résout quand tout est fini (et immédiatement si vide)", async () => {
    const q = createJobQueue({ concurrency: 2 });
    await q.onIdle();
    const jobs = [q.add(work(10, 1)), q.add(work(20, 2)), q.add(work(5, 3))];
    expect(q.stats().pending + q.stats().running).toBe(3);
    await q.onIdle();
    expect(q.stats()).toEqual({ pending: 0, running: 0, completed: 3, failed: 0, cancelled: 0 });
    expect(await Promise.all(jobs.map((j) => j.result))).toEqual([1, 2, 3]);
  });
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
