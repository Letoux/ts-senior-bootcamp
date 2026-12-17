// 17 — Concurrence limitée. Lance : npm run check -- 17

export function mapConcurrent<T, R>(
  items: readonly T[],
  limit: number,
  fn: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  throw new Error("TODO");
}

export interface Limiter {
  <R>(task: () => Promise<R>): Promise<R>;
  readonly activeCount: number;
  readonly pendingCount: number;
}

export function createLimiter(concurrency: number): Limiter {
  throw new Error("TODO");
}
