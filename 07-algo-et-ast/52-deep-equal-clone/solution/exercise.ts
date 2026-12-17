// 52 — deepEqual et deepClone : solution type.

const isObject = (x: unknown): x is object => (typeof x === "object" && x !== null) || typeof x === "function";

export function deepEqual(a: unknown, b: unknown): boolean {
  return eq(a, b, new WeakMap());
}

function eq(a: unknown, b: unknown, seen: WeakMap<object, object>): boolean {
  if (a === b) return true; // couvre 0 === -0
  if (Number.isNaN(a) && Number.isNaN(b)) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;

  // Cycle : si cette paire est déjà en cours de comparaison, on la suppose égale.
  if (seen.get(a) === b) return true;
  seen.set(a, b);

  if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
  if (a instanceof RegExp && b instanceof RegExp) return a.source === b.source && a.flags === b.flags;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((x, i) => eq(x, b[i], seen));
  }
  if (a instanceof Map && b instanceof Map) {
    if (a.size !== b.size) return false;
    for (const [k, v] of a) if (!b.has(k) || !eq(v, b.get(k), seen)) return false;
    return true;
  }
  if (a instanceof Set && b instanceof Set) {
    if (a.size !== b.size) return false;
    for (const x of a) if (!b.has(x)) return false;
    return true;
  }
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  const ra = a as Record<string, unknown>;
  const rb = b as Record<string, unknown>;
  return ka.every((k) => Object.hasOwn(b, k) && eq(ra[k], rb[k], seen));
}

export function deepClone<T>(value: T): T {
  return clone(value, new WeakMap()) as T;
}

function clone(value: unknown, seen: WeakMap<object, unknown>): unknown {
  if (!isObject(value) || typeof value === "function") return value;
  const done = seen.get(value);
  if (done !== undefined) return done; // cycle ou référence partagée

  if (value instanceof Date) return remember(seen, value, new Date(value.getTime()));
  if (value instanceof RegExp) return remember(seen, value, new RegExp(value.source, value.flags));
  if (Array.isArray(value)) {
    const copy: unknown[] = remember(seen, value, []);
    for (const x of value) copy.push(clone(x, seen));
    return copy;
  }
  if (value instanceof Map) {
    const copy = remember(seen, value, new Map<unknown, unknown>());
    for (const [k, v] of value) copy.set(clone(k, seen), clone(v, seen));
    return copy;
  }
  if (value instanceof Set) {
    const copy = remember(seen, value, new Set<unknown>());
    for (const x of value) copy.add(clone(x, seen));
    return copy;
  }
  // Objet : même prototype, propriétés propres énumérables copiées.
  const copy: Record<string, unknown> = remember(seen, value, Object.create(Object.getPrototypeOf(value)));
  for (const [k, v] of Object.entries(value)) copy[k] = clone(v, seen);
  return copy;
}

/** Enregistre la copie AVANT de copier les enfants : indispensable pour les cycles. */
function remember<C>(seen: WeakMap<object, unknown>, original: object, copy: C): C {
  seen.set(original, copy);
  return copy;
}
