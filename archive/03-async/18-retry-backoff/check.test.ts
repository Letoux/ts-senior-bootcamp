import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { retry } from "./exercise.js";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

/** fn qui échoue `failures` fois puis renvoie "ok". */
const flaky = (failures: number) => vi.fn(async (attempt: number) => {
  if (attempt <= failures) throw new Error(`échec ${attempt}`);
  return "ok";
});

describe("retry", () => {
  it("renvoie directement en cas de succès", async () => {
    const fn = flaky(0);
    expect(await retry(fn)).toBe("ok");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("réessaie avec backoff exponentiel 100, 200, 400", async () => {
    const fn = flaky(3);
    const delays: number[] = [];
    const p = retry(fn, { onRetry: (_e, _a, d) => delays.push(d) });
    await vi.advanceTimersByTimeAsync(100);
    expect(fn).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(199);
    expect(fn).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(1);
    expect(fn).toHaveBeenCalledTimes(3);
    await vi.advanceTimersByTimeAsync(400);
    expect(await p).toBe("ok");
    expect(delays).toEqual([100, 200, 400]);
    expect(fn.mock.calls.map((c) => c[0])).toEqual([1, 2, 3, 4]);
  });

  it("rejette avec la dernière erreur après les essais", async () => {
    const fn = flaky(10);
    const p = retry(fn, { retries: 2, baseMs: 10 });
    const assertion = expect(p).rejects.toThrow("échec 3");
    await vi.advanceTimersByTimeAsync(1000);
    await assertion;
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it("retries: 0 → une seule tentative", async () => {
    const fn = flaky(1);
    await expect(retry(fn, { retries: 0 })).rejects.toThrow("échec 1");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("plafonne le délai à maxMs et applique factor", async () => {
    const delays: number[] = [];
    const p = retry(flaky(4), { baseMs: 100, factor: 3, maxMs: 500, retries: 5, onRetry: (_e, _a, d) => delays.push(d) });
    await vi.advanceTimersByTimeAsync(5000);
    await p;
    expect(delays).toEqual([100, 300, 500, 500]);
  });

  it("jitter full utilise random injecté", async () => {
    const delays: number[] = [];
    const p = retry(flaky(2), { jitter: "full", random: () => 0.5, onRetry: (_e, _a, d) => delays.push(d) });
    await vi.advanceTimersByTimeAsync(1000);
    await p;
    expect(delays).toEqual([50, 100]);
  });

  it("n'insiste pas si shouldRetry renvoie false", async () => {
    const fn = flaky(5);
    const shouldRetry = vi.fn((_e: unknown, attempt: number) => attempt < 2);
    const p = retry(fn, { shouldRetry, baseMs: 1 });
    const assertion = expect(p).rejects.toThrow("échec 2");
    await vi.advanceTimersByTimeAsync(100);
    await assertion;
    expect(fn).toHaveBeenCalledTimes(2);
    expect(shouldRetry.mock.calls[0]?.[0]).toBeInstanceOf(Error);
  });

  it("signal déjà annulé → n'appelle pas fn", async () => {
    const fn = flaky(0);
    const c = new AbortController();
    c.abort(new Error("annulé"));
    await expect(retry(fn, { signal: c.signal })).rejects.toThrow("annulé");
    expect(fn).not.toHaveBeenCalled();
  });

  it("annulation pendant l'attente → rejet immédiat et timer nettoyé", async () => {
    const fn = flaky(5);
    const c = new AbortController();
    const p = retry(fn, { signal: c.signal, baseMs: 10_000 });
    const assertion = expect(p).rejects.toThrow("stop");
    await vi.advanceTimersByTimeAsync(10);
    c.abort(new Error("stop"));
    await assertion;
    expect(vi.getTimerCount()).toBe(0);
    expect(fn).toHaveBeenCalledTimes(1);
  });
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
