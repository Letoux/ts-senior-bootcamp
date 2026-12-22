import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { batch, collect, mapAsync, type Page, paginate, takeAsync } from "./exercise.js";

/** Fausse API : 25 utilisateurs, pages de 10. */
function fakeApi(total = 25, pageSize = 10) {
  const calls: (string | undefined)[] = [];
  const fetchPage = async (cursor?: string): Promise<Page<number>> => {
    calls.push(cursor);
    await new Promise((r) => setTimeout(r, 1));
    const start = cursor ? Number(cursor) : 0;
    const items = Array.from({ length: Math.min(pageSize, total - start) }, (_, i) => start + i);
    const next = start + pageSize;
    return { items, nextCursor: next < total ? String(next) : null };
  };
  return { fetchPage, calls };
}

async function* fromArray<T>(xs: T[]): AsyncGenerator<T> {
  for (const x of xs) yield x;
}

describe("paginate", () => {
  it("parcourt toutes les pages", async () => {
    const { fetchPage, calls } = fakeApi();
    expect(await collect(paginate(fetchPage))).toEqual(Array.from({ length: 25 }, (_, i) => i));
    expect(calls).toEqual([undefined, "10", "20"]);
  });
  it("une page vide finale fonctionne", async () => {
    const pages: Page<number>[] = [{ items: [1], nextCursor: "x" }, { items: [], nextCursor: null }];
    expect(await collect(paginate(async () => pages.shift() ?? { items: [], nextCursor: null }))).toEqual([1]);
  });
  it("ne demande une page que quand c'est nécessaire", async () => {
    const { fetchPage, calls } = fakeApi();
    const it = paginate(fetchPage);
    await it.next();
    expect(calls).toHaveLength(1);
    for (let i = 0; i < 9; i++) await it.next();
    expect(calls).toHaveLength(1);
    await it.next();
    expect(calls).toHaveLength(2);
  });
});

describe("takeAsync", () => {
  it("s'arrête sans charger de page en trop", async () => {
    const { fetchPage, calls } = fakeApi();
    expect(await collect(takeAsync(paginate(fetchPage), 12))).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    expect(calls).toHaveLength(2);
  });
  it("n = 10 pile → une seule page", async () => {
    const { fetchPage, calls } = fakeApi();
    await collect(takeAsync(paginate(fetchPage), 10));
    expect(calls).toHaveLength(1);
  });
  it("n = 0 → rien, aucun appel", async () => {
    const { fetchPage, calls } = fakeApi();
    expect(await collect(takeAsync(paginate(fetchPage), 0))).toEqual([]);
    expect(calls).toHaveLength(0);
  });
});

describe("batch", () => {
  it("regroupe par taille", async () => {
    expect(await collect(batch(fromArray([1, 2, 3, 4, 5]), 2))).toEqual([[1, 2], [3, 4], [5]]);
  });
  it("source vide → aucun lot", async () => expect(await collect(batch(fromArray([]), 3))).toEqual([]));
  it("taille invalide → erreur", async () => await expect(collect(batch(fromArray([1]), 0))).rejects.toThrow(RangeError));
});

describe("mapAsync", () => {
  it("garde l'ordre malgré des durées variables", async () => {
    const durations = [30, 5, 20, 1, 10];
    const res = await collect(mapAsync(fromArray(durations), async (ms) => {
      await new Promise((r) => setTimeout(r, ms));
      return ms;
    }, 3));
    expect(res).toEqual(durations);
  });
  it("respecte la concurrence", async () => {
    let active = 0;
    let max = 0;
    await collect(mapAsync(fromArray([1, 2, 3, 4, 5, 6, 7]), async (x) => {
      active++;
      max = Math.max(max, active);
      await new Promise((r) => setTimeout(r, 5));
      active--;
      return x;
    }, 3));
    expect(max).toBe(3);
  });
  it("produit des résultats avant la fin de la source", async () => {
    let read = 0;
    async function* slowSource() {
      for (let i = 0; i < 100; i++) {
        read++;
        yield i;
      }
    }
    const it = mapAsync(slowSource(), async (x) => x * 2, 2);
    expect((await it.next()).value).toBe(0);
    expect(read).toBeLessThan(10);
    await it.return(undefined);
  });
  it("propage les erreurs", async () => {
    await expect(collect(mapAsync(fromArray([1, 2]), async (x) => {
      if (x === 2) throw new Error("boum");
      return x;
    }, 2))).rejects.toThrow("boum");
  });
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
