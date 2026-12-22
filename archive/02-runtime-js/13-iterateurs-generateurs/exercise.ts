// 13 — Itérateurs et générateurs. Lance : npm run check -- 13

export function* range(start: number, end: number, step = 1): Generator<number> {
  throw new Error("TODO");
}

export function* naturals(): Generator<number> {
  throw new Error("TODO");
}

export function* take<T>(iterable: Iterable<T>, n: number): Generator<T> {
  throw new Error("TODO");
}

export function* zipIter<A, B>(a: Iterable<A>, b: Iterable<B>): Generator<[A, B]> {
  throw new Error("TODO");
}

export class Lazy<T> implements Iterable<T> {
  static of<T>(iterable: Iterable<T>): Lazy<T> {
    throw new Error("TODO");
  }
  [Symbol.iterator](): Iterator<T> {
    throw new Error("TODO");
  }
  map<U>(fn: (x: T) => U): Lazy<U> {
    throw new Error("TODO");
  }
  filter<S extends T>(pred: (x: T) => x is S): Lazy<S>;
  filter(pred: (x: T) => boolean): Lazy<T>;
  filter(pred: (x: T) => boolean): Lazy<T> {
    throw new Error("TODO");
  }
  flatMap<U>(fn: (x: T) => Iterable<U>): Lazy<U> {
    throw new Error("TODO");
  }
  take(n: number): Lazy<T> {
    throw new Error("TODO");
  }
  toArray(): T[] {
    throw new Error("TODO");
  }
  first(): T | undefined {
    throw new Error("TODO");
  }
  reduce<A>(fn: (acc: A, x: T) => A, initial: A): A {
    throw new Error("TODO");
  }
}
