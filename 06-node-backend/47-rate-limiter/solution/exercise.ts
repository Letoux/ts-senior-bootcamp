// 47 — Rate limiting : solution type.

export class TokenBucket {
  readonly #capacity: number;
  readonly #refillPerMs: number;
  readonly #now: () => number;
  #tokens: number;
  #lastRefill: number;

  constructor({ capacity, refillPerSecond, now }: { capacity: number; refillPerSecond: number; now: () => number }) {
    if (!(capacity > 0) || !(refillPerSecond > 0)) throw new RangeError("capacity et refillPerSecond doivent être > 0");
    this.#capacity = capacity;
    this.#refillPerMs = refillPerSecond / 1000;
    this.#now = now;
    this.#tokens = capacity;
    this.#lastRefill = now();
  }

  /** Remplissage paresseux : calculé au moment où l'on en a besoin, pas avec un timer. */
  #refill(): void {
    const now = this.#now();
    this.#tokens = Math.min(this.#capacity, this.#tokens + (now - this.#lastRefill) * this.#refillPerMs);
    this.#lastRefill = now;
  }

  tryRemove(n = 1): boolean {
    this.#refill();
    if (this.#tokens < n) return false;
    this.#tokens -= n;
    return true;
  }

  available(): number {
    this.#refill();
    return this.#tokens;
  }

  msUntilAvailable(n = 1): number {
    if (n > this.#capacity) return Number.POSITIVE_INFINITY;
    this.#refill();
    return this.#tokens >= n ? 0 : Math.ceil((n - this.#tokens) / this.#refillPerMs);
  }
}

export interface HitResult {
  allowed: boolean;
  remaining: number;
  retryAfterMs: number;
}

export class SlidingWindowLimiter {
  readonly #limit: number;
  readonly #windowMs: number;
  readonly #now: () => number;
  readonly #log = new Map<string, number[]>(); // horodatages acceptés, triés

  constructor({ limit, windowMs, now }: { limit: number; windowMs: number; now: () => number }) {
    if (!Number.isInteger(limit) || limit < 1 || !(windowMs > 0)) throw new RangeError("limit ≥ 1 et windowMs > 0");
    this.#limit = limit;
    this.#windowMs = windowMs;
    this.#now = now;
  }

  get size(): number {
    return this.#log.size;
  }

  #recent(key: string, now: number): number[] {
    const cutoff = now - this.#windowMs;
    const stamps = (this.#log.get(key) ?? []).filter((t) => t > cutoff);
    if (stamps.length === 0) this.#log.delete(key);
    else this.#log.set(key, stamps);
    return stamps;
  }

  hit(key: string): HitResult {
    const now = this.#now();
    const stamps = this.#recent(key, now);
    if (stamps.length >= this.#limit) {
      const oldest = stamps[0] ?? now;
      return { allowed: false, remaining: 0, retryAfterMs: oldest + this.#windowMs - now };
    }
    stamps.push(now);
    this.#log.set(key, stamps);
    return { allowed: true, remaining: this.#limit - stamps.length, retryAfterMs: 0 };
  }

  prune(): void {
    const now = this.#now();
    for (const key of [...this.#log.keys()]) this.#recent(key, now);
  }
}

export interface Ctx {
  ip: string;
  status: number;
  body: unknown;
  headers: Record<string, string>;
}
export type Middleware<C> = (ctx: C, next: () => Promise<void>) => Promise<void>;

export function rateLimit({ limiter, keyOf }: { limiter: SlidingWindowLimiter; keyOf: (ctx: Ctx) => string }): Middleware<Ctx> {
  return async (ctx, next) => {
    const r = limiter.hit(keyOf(ctx));
    ctx.headers["x-ratelimit-remaining"] = String(r.remaining);
    if (!r.allowed) {
      ctx.status = 429;
      ctx.body = { error: "Trop de requêtes" };
      ctx.headers["retry-after"] = String(Math.ceil(r.retryAfterMs / 1000));
      return;
    }
    await next();
  };
}
