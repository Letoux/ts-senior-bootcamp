import { afterEach, describe, expect, it, vi } from "vitest";
import { expectNoCheats, expectNotUsed, source } from "../../../scripts/test-helpers.js";
import { getInvoicesForUser, promisify, sleep, TimeoutError, withTimeout } from "./exercise.js";
import { calls, type NodeCallback } from "./legacy-api.js";

afterEach(() => vi.useRealTimers());

describe("sleep", () => {
  it("se résout après le délai, pas avant", async () => {
    vi.useFakeTimers();
    let done = false;
    const p = sleep(100).then(() => (done = true));
    await vi.advanceTimersByTimeAsync(99);
    expect(done).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    await p;
    expect(done).toBe(true);
  });
});

describe("promisify", () => {
  const add = (a: number, b: number, cb: NodeCallback<number>) => setTimeout(() => cb(null, a + b), 1);
  const fail = (cb: NodeCallback<string>) => setTimeout(() => cb(new Error("raté")), 1);
  it("résout avec le résultat", async () => expect(await promisify(add)(2, 3)).toBe(5));
  it("rejette avec l'erreur", async () => await expect(promisify(fail)()).rejects.toThrow("raté"));
  it("gère un callback appelé de façon synchrone", async () => {
    const sync = (x: string, cb: NodeCallback<string>) => cb(null, x.toUpperCase());
    expect(await promisify(sync)("ok")).toBe("OK");
  });
});

describe("withTimeout", () => {
  it("résout si la promesse est assez rapide", async () => {
    vi.useFakeTimers();
    const p = withTimeout(sleep(50).then(() => "ok"), 100);
    await vi.advanceTimersByTimeAsync(50);
    expect(await p).toBe("ok");
  });
  it("rejette avec TimeoutError sinon", async () => {
    vi.useFakeTimers();
    const p = withTimeout(sleep(500), 100);
    const assertion = expect(p).rejects.toBeInstanceOf(TimeoutError);
    await vi.advanceTimersByTimeAsync(100);
    await assertion;
  });
  it("TimeoutError a un name et est une Error", () => {
    const e = new TimeoutError(10);
    expect(e).toBeInstanceOf(Error);
    expect(e.name).toBe("TimeoutError");
  });
  it("propage le rejet de la promesse d'origine", async () => {
    await expect(withTimeout(Promise.reject(new Error("source")), 100)).rejects.toThrow("source");
  });
  it("nettoie le timer quand la promesse se règle", async () => {
    vi.useFakeTimers();
    const p = withTimeout(Promise.resolve(1), 10_000);
    await p;
    expect(vi.getTimerCount()).toBe(0);
    await withTimeout(Promise.reject(new Error("x")), 10_000).catch(() => undefined);
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe("getInvoicesForUser", () => {
  it("renvoie l'utilisateur et ses factures", async () => {
    expect(await getInvoicesForUser("u1")).toEqual({
      user: { id: "u1", name: "Ada" },
      invoices: [
        { orderId: "o1", amountCents: 2000 },
        { orderId: "o2", amountCents: 2000 },
      ],
    });
  });
  it("récupère les factures en parallèle", async () => {
    calls.maxInFlight = 0;
    await getInvoicesForUser("u1");
    expect(calls.maxInFlight, "les 2 factures doivent être demandées en même temps").toBe(2);
  });
  it("propage les erreurs (utilisateur inconnu, facture corrompue)", async () => {
    await expect(getInvoicesForUser("nope")).rejects.toThrow(/introuvable/);
    await expect(getInvoicesForUser("u2")).rejects.toThrow(/corrompue/);
  });
  it("utilise bien l'API legacy", async () => {
    const before = calls.getInvoice;
    await getInvoicesForUser("u1");
    expect(calls.getInvoice - before).toBe(2);
  });
});

describe("contraintes", () => {
  const src = source(import.meta.dirname);
  it("pas de triche de typage", () => expectNoCheats(src));
  it("pas de util.promisify", () => expectNotUsed(src, /node:util|from "util"/, "util.promisify"));
});
