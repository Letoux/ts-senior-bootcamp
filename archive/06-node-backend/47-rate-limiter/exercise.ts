// 47 — Rate limiting. Lance : npm run check -- 47

export class TokenBucket {
  constructor(options: { capacity: number; refillPerSecond: number; now: () => number }) {
    throw new Error("TODO");
  }
  tryRemove(n = 1): boolean {
    throw new Error("TODO");
  }
  available(): number {
    throw new Error("TODO");
  }
  msUntilAvailable(n = 1): number {
    throw new Error("TODO");
  }
}

export interface HitResult {
  allowed: boolean;
  remaining: number;
  retryAfterMs: number;
}

export class SlidingWindowLimiter {
  constructor(options: { limit: number; windowMs: number; now: () => number }) {
    throw new Error("TODO");
  }
  get size(): number {
    throw new Error("TODO");
  }
  hit(key: string): HitResult {
    throw new Error("TODO");
  }
  prune(): void {
    throw new Error("TODO");
  }
}

export interface Ctx {
  ip: string;
  status: number;
  body: unknown;
  headers: Record<string, string>;
}
export type Middleware<C> = (ctx: C, next: () => Promise<void>) => Promise<void>;

export function rateLimit(options: { limiter: SlidingWindowLimiter; keyOf: (ctx: Ctx) => string }): Middleware<Ctx> {
  throw new Error("TODO");
}
