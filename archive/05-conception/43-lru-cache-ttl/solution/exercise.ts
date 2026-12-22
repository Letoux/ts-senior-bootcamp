// 43 — Cache LRU avec TTL : solution type.

export type EvictionReason = "capacity" | "expired" | "deleted";

export interface LRUOptions<K, V> {
  maxSize: number;
  ttlMs?: number;
  now?: () => number;
  onEvict?: (key: K, value: V, reason: EvictionReason) => void;
}

interface Entry<V> {
  value: V;
  expiresAt: number; // Infinity si pas de TTL
}

export class LRUCache<K, V> {
  // La Map conserve l'ordre d'insertion : la première clé est la moins récemment utilisée.
  readonly #map = new Map<K, Entry<V>>();
  readonly #maxSize: number;
  readonly #ttlMs: number;
  readonly #now: () => number;
  readonly #onEvict: ((key: K, value: V, reason: EvictionReason) => void) | undefined;
  #hits = 0;
  #misses = 0;
  #evictions = 0;

  constructor({ maxSize, ttlMs, now = Date.now, onEvict }: LRUOptions<K, V>) {
    if (!Number.isInteger(maxSize) || maxSize < 1) throw new RangeError(`maxSize invalide : ${maxSize}`);
    if (ttlMs !== undefined && !(ttlMs > 0)) throw new RangeError(`ttlMs invalide : ${ttlMs}`);
    this.#maxSize = maxSize;
    this.#ttlMs = ttlMs ?? Number.POSITIVE_INFINITY;
    this.#now = now;
    this.#onEvict = onEvict;
  }

  get size(): number {
    return this.#map.size;
  }

  /** Renvoie l'entrée vivante, en purgeant une entrée expirée. Ne touche pas l'ordre. */
  #live(key: K): Entry<V> | undefined {
    const entry = this.#map.get(key);
    if (!entry) return undefined;
    if (entry.expiresAt <= this.#now()) {
      this.#map.delete(key);
      this.#evictions++;
      this.#onEvict?.(key, entry.value, "expired");
      return undefined;
    }
    return entry;
  }

  get(key: K): V | undefined {
    const entry = this.#live(key);
    if (!entry) {
      this.#misses++;
      return undefined;
    }
    this.#hits++;
    this.#map.delete(key); // « toucher » : réinsérer en dernière position (O(1))
    this.#map.set(key, entry);
    return entry.value;
  }

  set(key: K, value: V): this {
    this.#map.delete(key);
    this.#map.set(key, { value, expiresAt: this.#now() + this.#ttlMs });
    if (this.#map.size > this.#maxSize) {
      const oldest = this.#map.entries().next();
      if (!oldest.done) {
        const [oldKey, oldEntry] = oldest.value;
        this.#map.delete(oldKey);
        this.#evictions++;
        this.#onEvict?.(oldKey, oldEntry.value, "capacity");
      }
    }
    return this;
  }

  has(key: K): boolean {
    return this.#live(key) !== undefined;
  }

  delete(key: K): boolean {
    const entry = this.#map.get(key);
    if (!entry) return false;
    this.#map.delete(key);
    this.#onEvict?.(key, entry.value, "deleted");
    return true;
  }

  clear(): void {
    this.#map.clear();
  }

  stats(): { hits: number; misses: number; evictions: number } {
    return { hits: this.#hits, misses: this.#misses, evictions: this.#evictions };
  }
}
