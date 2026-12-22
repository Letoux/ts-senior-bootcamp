import { describe, expect, it } from "vitest";
import { expectNoCheats, expectNotUsed, source } from "../../../scripts/test-helpers.js";
import { all, allSettled, any, race } from "./exercise.js";

const delay = <T>(ms: number, value: T) => new Promise<T>((r) => setTimeout(() => r(value), ms));
const fail = (ms: number, msg: string) => new Promise<never>((_, rej) => setTimeout(() => rej(new Error(msg)), ms));

describe("all", () => {
  it("garde l'ordre d'entrée, pas l'ordre de résolution", async () => {
    expect(await all([delay(30, "lent"), delay(5, "rapide"), "immédiat"])).toEqual(["lent", "rapide", "immédiat"]);
  });
  it("tableau vide → []", async () => expect(await all([])).toEqual([]));
  it("rejette avec la première erreur (dans le temps)", async () => {
    await expect(all([delay(50, 1), fail(20, "deuxième"), fail(5, "première")])).rejects.toThrow("première");
  });
  it("rejette sans attendre les promesses lentes", async () => {
    const start = Date.now();
    await all([delay(200, 1), fail(5, "vite")]).catch(() => undefined);
    expect(Date.now() - start).toBeLessThan(150);
  });
  it("gère des trous et undefined", async () => expect(await all([undefined, Promise.resolve(null)])).toEqual([undefined, null]));
});

describe("allSettled", () => {
  it("rapporte chaque résultat dans l'ordre", async () => {
    const err = new Error("x");
    expect(await allSettled([delay(10, 1), Promise.reject(err), 3])).toEqual([
      { status: "fulfilled", value: 1 },
      { status: "rejected", reason: err },
      { status: "fulfilled", value: 3 },
    ]);
  });
  it("tableau vide → []", async () => expect(await allSettled([])).toEqual([]));
});

describe("race", () => {
  it("prend la première réglée (succès)", async () => expect(await race([delay(30, "a"), delay(5, "b")])).toBe("b"));
  it("prend la première réglée (échec)", async () => {
    await expect(race([delay(30, "a"), fail(5, "perdu")])).rejects.toThrow("perdu");
  });
  it("une valeur immédiate gagne", async () => expect(await race([delay(5, "a"), "direct"])).toBe("direct"));
});

describe("any", () => {
  it("prend le premier succès en ignorant les échecs", async () => {
    expect(await any([fail(1, "x"), delay(20, "lent"), delay(10, "ok")])).toBe("ok");
  });
  it("AggregateError avec les erreurs dans l'ordre d'entrée", async () => {
    try {
      await any([fail(20, "e1"), fail(5, "e2")]);
      expect.unreachable();
    } catch (e) {
      expect(e).toBeInstanceOf(AggregateError);
      if (!(e instanceof AggregateError)) throw e;
      expect(e.errors.map((x: Error) => x.message)).toEqual(["e1", "e2"]);
    }
  });
  it("tableau vide → AggregateError", async () => await expect(any([])).rejects.toBeInstanceOf(AggregateError));
});

describe("contraintes", () => {
  const src = source(import.meta.dirname);
  it("pas de triche de typage", () => expectNoCheats(src));
  it("pas de combinateurs natifs", () => expectNotUsed(src, /Promise\.(all|allSettled|race|any)\b/, "Promise.all / allSettled / race / any"));
});
