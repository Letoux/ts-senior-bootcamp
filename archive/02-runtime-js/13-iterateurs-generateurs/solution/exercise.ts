// 13 — Itérateurs et générateurs : solution type.

export function* range(start: number, end: number, step = 1): Generator<number> {
  if (step === 0 || !Number.isFinite(step)) throw new RangeError("step doit être un nombre fini non nul");
  if (step > 0) for (let i = start; i < end; i += step) yield i;
  else for (let i = start; i > end; i += step) yield i;
}

export function* naturals(): Generator<number> {
  for (let n = 0; ; n++) yield n;
}

export function* take<T>(iterable: Iterable<T>, n: number): Generator<T> {
  if (n <= 0) return;
  let count = 0;
  for (const x of iterable) {
    yield x;
    if (++count >= n) return; // sortie anticipée → iterator.return() ferme la source
  }
}

export function* zipIter<A, B>(a: Iterable<A>, b: Iterable<B>): Generator<[A, B]> {
  const itB = b[Symbol.iterator]();
  for (const x of a) {
    const r = itB.next();
    if (r.done) return;
    yield [x, r.value];
  }
}

export class Lazy<T> implements Iterable<T> {
  // On stocke un Iterable (ré-itérable si la source l'est), jamais un Iterator consommé.
  private constructor(private readonly source: Iterable<T>) {}

  static of<T>(iterable: Iterable<T>): Lazy<T> {
    return new Lazy(iterable);
  }

  /** Construit un Lazy à partir d'une fabrique de générateur : chaque itération repart de zéro. */
  private static from<U>(gen: () => Iterator<U>): Lazy<U> {
    return new Lazy({ [Symbol.iterator]: gen });
  }

  [Symbol.iterator](): Iterator<T> {
    return this.source[Symbol.iterator]();
  }

  map<U>(fn: (x: T) => U): Lazy<U> {
    const src = this.source;
    return Lazy.from(function* () {
      for (const x of src) yield fn(x);
    });
  }

  filter<S extends T>(pred: (x: T) => x is S): Lazy<S>;
  filter(pred: (x: T) => boolean): Lazy<T>;
  filter(pred: (x: T) => boolean): Lazy<T> {
    const src = this.source;
    return Lazy.from(function* () {
      for (const x of src) if (pred(x)) yield x;
    });
  }

  flatMap<U>(fn: (x: T) => Iterable<U>): Lazy<U> {
    const src = this.source;
    return Lazy.from(function* () {
      for (const x of src) yield* fn(x);
    });
  }

  take(n: number): Lazy<T> {
    const src = this.source;
    return Lazy.from(() => take(src, n));
  }

  toArray(): T[] {
    return [...this.source];
  }

  first(): T | undefined {
    for (const x of this.source) return x;
    return undefined;
  }

  reduce<A>(fn: (acc: A, x: T) => A, initial: A): A {
    let acc = initial;
    for (const x of this.source) acc = fn(acc, x);
    return acc;
  }
}
