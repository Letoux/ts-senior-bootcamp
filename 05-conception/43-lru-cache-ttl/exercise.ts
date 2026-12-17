// 43 — Cache LRU avec TTL. Lance : npm run check -- 43

export type EvictionReason = "capacity" | "expired" | "deleted";

export interface LRUOptions<K, V> {
  maxSize: number;
  ttlMs?: number;
  now?: () => number;
  onEvict?: (key: K, value: V, reason: EvictionReason) => void;
}

export class LRUCache<K, V> {
  constructor(options: LRUOptions<K, V>) {
    throw new Error("TODO");
  }
  get size(): number {
    throw new Error("TODO");
  }
  get(key: K): V | undefined {
    throw new Error("TODO");
  }
  set(key: K, value: V): this {
    throw new Error("TODO");
  }
  has(key: K): boolean {
    throw new Error("TODO");
  }
  delete(key: K): boolean {
    throw new Error("TODO");
  }
  clear(): void {
    throw new Error("TODO");
  }
  stats(): { hits: number; misses: number; evictions: number } {
    throw new Error("TODO");
  }
}
