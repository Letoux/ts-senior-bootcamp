// 16 — Combinateurs. Lance : npm run check -- 16
// Interdits : Promise.all, Promise.allSettled, Promise.race, Promise.any.

export type Settled<T> = { status: "fulfilled"; value: T } | { status: "rejected"; reason: unknown };

// TODO : signatures à rendre génériques (voir indice 2).
export function all(values: readonly unknown[]): Promise<unknown[]> {
  throw new Error("TODO");
}

export function allSettled(values: readonly unknown[]): Promise<Settled<unknown>[]> {
  throw new Error("TODO");
}

export function race(values: readonly unknown[]): Promise<unknown> {
  throw new Error("TODO");
}

export function any(values: readonly unknown[]): Promise<unknown> {
  throw new Error("TODO");
}
