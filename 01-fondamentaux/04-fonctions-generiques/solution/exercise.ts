// 04 — Fonctions génériques : solution type.

export function groupBy<T, K>(items: readonly T[], keyFn: (item: T) => K): Map<K, T[]> {
  const groups = new Map<K, T[]>();
  for (const item of items) {
    const key = keyFn(item);
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  }
  return groups;
}

export function partition<T, S extends T>(items: readonly T[], pred: (x: T) => x is S): [S[], Exclude<T, S>[]];
export function partition<T>(items: readonly T[], pred: (x: T) => boolean): [T[], T[]];
export function partition<T>(items: readonly T[], pred: (x: T) => boolean): [T[], T[]] {
  const pass: T[] = [];
  const fail: T[] = [];
  for (const item of items) (pred(item) ? pass : fail).push(item);
  return [pass, fail];
}

export function zip<A, B>(a: readonly A[], b: readonly B[]): [A, B][] {
  // On parcourt `b` avec un itérateur : pas d'accès indexé `b[i]` (qui serait `B | undefined`
  // avec noUncheckedIndexedAccess), donc ni `!` ni cast.
  const out: [A, B][] = [];
  const itB = b[Symbol.iterator]();
  for (const x of a) {
    const next = itB.next();
    if (next.done) break;
    out.push([x, next.value]);
  }
  return out;
}

export function chunk<T>(items: readonly T[], size: number): T[][] {
  if (!Number.isInteger(size) || size < 1) throw new RangeError(`Taille de paquet invalide : ${size}`);
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

export function uniqBy<T, K>(items: readonly T[], keyFn: (item: T) => K): T[] {
  const seen = new Set<K>();
  return items.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function maxBy<T>(items: readonly T[], score: (item: T) => number): T | undefined {
  let best: T | undefined;
  let bestScore = Number.NEGATIVE_INFINITY;
  let found = false;
  for (const item of items) {
    const s = score(item);
    if (!found || s > bestScore) {
      best = item;
      bestScore = s;
      found = true;
    }
  }
  return best;
}
