// 04 — Fonctions génériques. Lance : npm run check -- 04
// Les signatures sont volontairement trop faibles (`unknown`) : à toi de les rendre génériques.

export function groupBy(items: readonly unknown[], keyFn: (item: unknown) => unknown): Map<unknown, unknown[]> {
  throw new Error("TODO");
}

// TODO : ajoute les deux surcharges (type guard / booléen) décrites dans le README.
export function partition(items: readonly unknown[], pred: (x: unknown) => boolean): [unknown[], unknown[]] {
  throw new Error("TODO");
}

export function zip(a: readonly unknown[], b: readonly unknown[]): [unknown, unknown][] {
  throw new Error("TODO");
}

export function chunk(items: readonly unknown[], size: number): unknown[][] {
  throw new Error("TODO");
}

export function uniqBy(items: readonly unknown[], keyFn: (item: unknown) => unknown): unknown[] {
  throw new Error("TODO");
}

export function maxBy(items: readonly unknown[], score: (item: unknown) => number): unknown {
  throw new Error("TODO");
}
