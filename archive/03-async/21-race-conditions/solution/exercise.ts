// 21 — Conditions de course : solution type.
import { type InMemoryStockRepo, OutOfStockError } from "./inventory.js";

export class Mutex {
  #tail: Promise<void> = Promise.resolve();
  #pending = 0;

  get isLocked(): boolean {
    return this.#pending > 0;
  }

  runExclusive<T>(fn: () => Promise<T>): Promise<T> {
    this.#pending++;
    // La tâche démarre quand la précédente est terminée (succès ou échec) : FIFO.
    const run = this.#tail.then(fn).finally(() => {
      this.#pending--;
    });
    // La queue ne doit jamais être rejetée, sinon toutes les tâches suivantes échoueraient.
    this.#tail = run.then(
      () => undefined,
      () => undefined,
    );
    return run;
  }
}

export class KeyedMutex {
  readonly #locks = new Map<string, { mutex: Mutex; count: number }>();

  get size(): number {
    return this.#locks.size;
  }

  async runExclusive<T>(key: string, fn: () => Promise<T>): Promise<T> {
    let entry = this.#locks.get(key);
    if (!entry) {
      entry = { mutex: new Mutex(), count: 0 };
      this.#locks.set(key, entry);
    }
    entry.count++;
    const e = entry;
    try {
      return await e.mutex.runExclusive(fn);
    } finally {
      if (--e.count === 0) this.#locks.delete(key); // pas de fuite mémoire avec des millions de clés
    }
  }
}

export function singleFlight<K, V>(fn: (key: K) => Promise<V>): (key: K) => Promise<V> {
  const inFlight = new Map<K, Promise<V>>();
  return (key: K) => {
    const existing = inFlight.get(key);
    if (existing) return existing;
    const p = Promise.resolve()
      .then(() => fn(key))
      .finally(() => {
        if (inFlight.get(key) === p) inFlight.delete(key);
      });
    inFlight.set(key, p);
    return p;
  };
}

export class SafeInventoryService {
  readonly #locks = new KeyedMutex();
  constructor(private readonly repo: InMemoryStockRepo) {}

  reserve(sku: string, qty: number): Promise<number> {
    // Le check-then-act est désormais atomique pour ce SKU.
    return this.#locks.runExclusive(sku, async () => {
      const current = await this.repo.get(sku);
      if (current < qty) throw new OutOfStockError(`Stock insuffisant pour ${sku}`);
      await this.repo.set(sku, current - qty);
      return current - qty;
    });
  }
}
