// 10 — Closures et this : solution type.

export function once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  let done = false;
  let result: R;
  return (...args: A): R => {
    if (!done) {
      result = fn(...args); // si fn lève, `done` reste false : on réessaiera
      done = true;
    }
    return result;
  };
}

export type Memoized<A extends unknown[], R> = ((...args: A) => R) & {
  readonly cache: Map<string, R>;
  clear(): void;
};

export function memoize<A extends unknown[], R>(
  fn: (...args: A) => R,
  keyFn: (...args: A) => string = (...args) => JSON.stringify(args),
): Memoized<A, R> {
  const cache = new Map<string, R>();
  const memo = (...args: A): R => {
    const key = keyFn(...args);
    if (cache.has(key)) return cache.get(key) as R; // has() garantit la présence, même si R inclut undefined
    const value = fn(...args);
    cache.set(key, value);
    return value;
  };
  return Object.assign(memo, { cache, clear: () => cache.clear() });
}

export interface Counter {
  increment(): number;
  decrement(): number;
  reset(): void;
  value(): number;
}

export function createCounter(start = 0): Counter {
  let count = start; // privé : seule la closure y accède
  return {
    increment: () => ++count,
    decrement: () => --count,
    reset: () => {
      count = start;
    },
    value: () => count,
  };
}

export function createHandlers(n: number): (() => number)[] {
  // `let` dans un for crée une NOUVELLE liaison à chaque itération.
  const handlers: (() => number)[] = [];
  for (let i = 0; i < n; i++) handlers.push(() => i);
  return handlers;
}

export class Ticker {
  count = 0;

  // Champ fléché : `this` est capturé à la construction de l'instance.
  tick = (): void => {
    this.count++;
  };

  start(scheduler: (cb: () => void) => void): void {
    scheduler(this.tick);
  }
}
