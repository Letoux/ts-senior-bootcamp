// 21 — Conditions de course. Lance : npm run check -- 21
import { type InMemoryStockRepo, OutOfStockError } from "./inventory.js";

export class Mutex {
  get isLocked(): boolean {
    throw new Error("TODO");
  }
  runExclusive<T>(fn: () => Promise<T>): Promise<T> {
    throw new Error("TODO");
  }
}

export class KeyedMutex {
  get size(): number {
    throw new Error("TODO");
  }
  runExclusive<T>(key: string, fn: () => Promise<T>): Promise<T> {
    throw new Error("TODO");
  }
}

export function singleFlight<K, V>(fn: (key: K) => Promise<V>): (key: K) => Promise<V> {
  throw new Error("TODO");
}

export class SafeInventoryService {
  constructor(private readonly repo: InMemoryStockRepo) {}
  async reserve(sku: string, qty: number): Promise<number> {
    throw new OutOfStockError("TODO");
  }
}
