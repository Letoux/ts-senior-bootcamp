// 16 — Combinateurs : solution type.

export type Settled<T> = { status: "fulfilled"; value: T } | { status: "rejected"; reason: unknown };

type AwaitedTuple<T extends readonly unknown[]> = { -readonly [K in keyof T]: Awaited<T[K]> };
type SettledTuple<T extends readonly unknown[]> = { -readonly [K in keyof T]: Settled<Awaited<T[K]>> };

export function all<T extends readonly unknown[] | []>(values: T): Promise<AwaitedTuple<T>> {
  return new Promise((resolve, reject) => {
    const results: unknown[] = new Array(values.length);
    let remaining = values.length;
    if (remaining === 0) {
      resolve(results as AwaitedTuple<T>);
      return;
    }
    values.forEach((v, i) => {
      Promise.resolve(v).then((value) => {
        results[i] = value; // index d'origine : l'ordre de sortie = ordre d'entrée
        if (--remaining === 0) resolve(results as AwaitedTuple<T>);
      }, reject); // le premier rejet gagne ; les appels suivants à reject sont ignorés
    });
  });
}

export function allSettled<T extends readonly unknown[] | []>(values: T): Promise<SettledTuple<T>> {
  return new Promise((resolve) => {
    const results: Settled<unknown>[] = new Array(values.length);
    let remaining = values.length;
    if (remaining === 0) {
      resolve(results as SettledTuple<T>);
      return;
    }
    const settle = (i: number, s: Settled<unknown>) => {
      results[i] = s;
      if (--remaining === 0) resolve(results as SettledTuple<T>);
    };
    values.forEach((v, i) => {
      Promise.resolve(v).then(
        (value) => settle(i, { status: "fulfilled", value }),
        (reason: unknown) => settle(i, { status: "rejected", reason }),
      );
    });
  });
}

export function race<T extends readonly unknown[] | []>(values: T): Promise<Awaited<T[number]>> {
  return new Promise((resolve, reject) => {
    // Une promesse ne se règle qu'une fois : le premier appel gagne.
    for (const v of values) Promise.resolve(v as T[number]).then(resolve, reject);
  });
}

export function any<T extends readonly unknown[] | []>(values: T): Promise<Awaited<T[number]>> {
  return new Promise((resolve, reject) => {
    const errors: unknown[] = new Array(values.length);
    let remaining = values.length;
    if (remaining === 0) {
      reject(new AggregateError([], "Toutes les promesses ont été rejetées"));
      return;
    }
    values.forEach((v, i) => {
      Promise.resolve(v as T[number]).then(resolve, (reason: unknown) => {
        errors[i] = reason;
        if (--remaining === 0) reject(new AggregateError(errors, "Toutes les promesses ont été rejetées"));
      });
    });
  });
}
