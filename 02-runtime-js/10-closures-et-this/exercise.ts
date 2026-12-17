// 10 — Closures et this. Lance : npm run check -- 10

export function once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  throw new Error("TODO");
}

export type Memoized<A extends unknown[], R> = ((...args: A) => R) & {
  readonly cache: Map<string, R>;
  clear(): void;
};

export function memoize<A extends unknown[], R>(
  fn: (...args: A) => R,
  keyFn: (...args: A) => string = (...args) => JSON.stringify(args),
): Memoized<A, R> {
  throw new Error("TODO");
}

export interface Counter {
  increment(): number;
  decrement(): number;
  reset(): void;
  value(): number;
}

export function createCounter(start = 0): Counter {
  throw new Error("TODO");
}

export function createHandlers(n: number): (() => number)[] {
  throw new Error("TODO");
}

export class Ticker {
  count = 0;

  // TODO : ce callback perd `this` quand il est passé au scheduler. Corrige sa déclaration.
  tick(): void {
    this.count++;
  }

  // Ne pas modifier start().
  start(scheduler: (cb: () => void) => void): void {
    scheduler(this.tick);
  }
}
