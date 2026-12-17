// 19 — Annulation, debounce, throttle. Lance : npm run check -- 19

export class TimeoutError extends Error {
  // TODO
}

export function runWithTimeout<T>(
  task: (signal: AbortSignal) => Promise<T>,
  ms: number,
  parentSignal?: AbortSignal,
): Promise<T> {
  throw new Error("TODO");
}

export interface Debounced<A extends unknown[]> {
  (...args: A): void;
  cancel(): void;
  flush(): void;
  pending(): boolean;
}

export function debounce<A extends unknown[]>(
  fn: (...args: A) => void,
  wait: number,
  options: { leading?: boolean; trailing?: boolean } = {},
): Debounced<A> {
  throw new Error("TODO");
}

export function throttle<A extends unknown[]>(fn: (...args: A) => void, wait: number): (...args: A) => void {
  throw new Error("TODO");
}
