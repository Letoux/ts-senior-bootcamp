import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { debounce, runWithTimeout, throttle, TimeoutError } from "./exercise.js";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const after = <T>(ms: number, value: T) => new Promise<T>((r) => setTimeout(() => r(value), ms));

describe("runWithTimeout", () => {
  it("renvoie le résultat si la tâche est assez rapide", async () => {
    const p = runWithTimeout(() => after(50, "ok"), 100);
    await vi.advanceTimersByTimeAsync(50);
    expect(await p).toBe("ok");
    expect(vi.getTimerCount()).toBe(0);
  });
  it("annule le signal de la tâche avec une TimeoutError", async () => {
    let seen: AbortSignal | undefined;
    const p = runWithTimeout((signal) => {
      seen = signal;
      return after(1000, "trop tard");
    }, 100);
    const assertion = expect(p).rejects.toBeInstanceOf(TimeoutError);
    await vi.advanceTimersByTimeAsync(100);
    await assertion;
    expect(seen?.aborted).toBe(true);
    expect(seen?.reason).toBeInstanceOf(TimeoutError);
  });
  it("rejette à l'expiration même si la tâche ignore le signal", async () => {
    const p = runWithTimeout(() => new Promise<never>(() => {}), 100);
    const assertion = expect(p).rejects.toMatchObject({ name: "TimeoutError" });
    await vi.advanceTimersByTimeAsync(100);
    await assertion;
  });
  it("suit l'annulation du parent", async () => {
    const parent = new AbortController();
    const p = runWithTimeout(() => after(1000, 1), 5000, parent.signal);
    const assertion = expect(p).rejects.toThrow("utilisateur parti");
    await vi.advanceTimersByTimeAsync(10);
    parent.abort(new Error("utilisateur parti"));
    await assertion;
  });
  it("parent déjà annulé → la tâche n'est pas appelée", async () => {
    const parent = new AbortController();
    parent.abort(new Error("déjà"));
    const task = vi.fn(() => after(1, 1));
    await expect(runWithTimeout(task, 100, parent.signal)).rejects.toThrow("déjà");
    expect(task).not.toHaveBeenCalled();
  });
  it("propage l'erreur de la tâche et nettoie", async () => {
    const parent = new AbortController();
    const spy = vi.spyOn(parent.signal, "removeEventListener");
    await expect(runWithTimeout(async () => Promise.reject(new Error("tâche")), 100, parent.signal)).rejects.toThrow("tâche");
    expect(vi.getTimerCount()).toBe(0);
    expect(spy).toHaveBeenCalled();
  });
});

describe("debounce", () => {
  it("n'appelle qu'une fois après une rafale, avec les derniers arguments", () => {
    const fn = vi.fn();
    const d = debounce(fn, 100);
    d("a");
    vi.advanceTimersByTime(50);
    d("b");
    vi.advanceTimersByTime(50);
    d("c");
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("c");
  });
  it("leading : appelle immédiatement puis en fin de rafale", () => {
    const fn = vi.fn();
    const d = debounce(fn, 100, { leading: true });
    d(1);
    expect(fn).toHaveBeenCalledWith(1);
    d(2);
    d(3);
    vi.advanceTimersByTime(100);
    expect(fn.mock.calls).toEqual([[1], [3]]);
  });
  it("leading sans trailing", () => {
    const fn = vi.fn();
    const d = debounce(fn, 100, { leading: true, trailing: false });
    d(1);
    d(2);
    vi.advanceTimersByTime(100);
    d(3);
    expect(fn.mock.calls).toEqual([[1], [3]]);
  });
  it("leading + un seul appel → un seul déclenchement", () => {
    const fn = vi.fn();
    const d = debounce(fn, 100, { leading: true });
    d(1);
    vi.advanceTimersByTime(200);
    expect(fn).toHaveBeenCalledTimes(1);
  });
  it("cancel, flush, pending", () => {
    const fn = vi.fn();
    const d = debounce(fn, 100);
    d("x");
    expect(d.pending()).toBe(true);
    d.cancel();
    expect(d.pending()).toBe(false);
    vi.advanceTimersByTime(200);
    expect(fn).not.toHaveBeenCalled();
    d("y");
    d.flush();
    expect(fn).toHaveBeenCalledWith("y");
    vi.advanceTimersByTime(200);
    expect(fn).toHaveBeenCalledTimes(1);
  });
});

describe("throttle", () => {
  it("appel immédiat puis au plus un par fenêtre, avec les derniers arguments", () => {
    const fn = vi.fn();
    const t = throttle(fn, 100);
    t(1);
    t(2);
    t(3);
    expect(fn.mock.calls).toEqual([[1]]);
    vi.advanceTimersByTime(100);
    expect(fn.mock.calls).toEqual([[1], [3]]);
    t(4);
    expect(fn).toHaveBeenCalledTimes(2);
    vi.advanceTimersByTime(100);
    expect(fn.mock.calls).toEqual([[1], [3], [4]]);
    vi.advanceTimersByTime(500);
    expect(fn).toHaveBeenCalledTimes(3);
  });
  it("sans appel pendant la fenêtre : rien en fin de fenêtre, et le suivant est immédiat", () => {
    const fn = vi.fn();
    const t = throttle(fn, 100);
    t(1);
    vi.advanceTimersByTime(150);
    expect(fn).toHaveBeenCalledTimes(1);
    t(2);
    expect(fn).toHaveBeenCalledTimes(2);
  });
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
