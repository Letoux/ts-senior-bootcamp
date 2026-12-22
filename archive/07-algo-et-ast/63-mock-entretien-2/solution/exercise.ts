// 63 — Entretien blanc : diff / patch JSON. Solution type.

export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
export type Path = (string | number)[];
export type Change =
  | { op: "add"; path: Path; value: Json }
  | { op: "remove"; path: Path; oldValue: Json }
  | { op: "replace"; path: Path; value: Json; oldValue: Json };

type JsonObject = { [key: string]: Json };
const isObject = (v: Json): v is JsonObject => typeof v === "object" && v !== null && !Array.isArray(v);

function equal(a: Json, b: Json): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => equal(x, b[i] ?? null));
  if (isObject(a) && isObject(b)) {
    const ka = Object.keys(a);
    return ka.length === Object.keys(b).length && ka.every((k) => Object.hasOwn(b, k) && equal(a[k] ?? null, b[k] ?? null));
  }
  return false;
}

export function diff(before: Json, after: Json, path: Path = []): Change[] {
  if (equal(before, after)) return [];
  if (Array.isArray(before) && Array.isArray(after)) {
    const changes: Change[] = [];
    const common = Math.min(before.length, after.length);
    for (let i = 0; i < common; i++) changes.push(...diff(before[i] ?? null, after[i] ?? null, [...path, i]));
    for (let i = common; i < after.length; i++) changes.push({ op: "add", path: [...path, i], value: after[i] ?? null });
    for (let i = before.length - 1; i >= common; i--) changes.push({ op: "remove", path: [...path, i], oldValue: before[i] ?? null });
    return changes;
  }
  if (isObject(before) && isObject(after)) {
    const changes: Change[] = [];
    for (const [k, v] of Object.entries(before)) {
      if (Object.hasOwn(after, k)) changes.push(...diff(v, after[k] ?? null, [...path, k]));
      else changes.push({ op: "remove", path: [...path, k], oldValue: v });
    }
    for (const [k, v] of Object.entries(after)) {
      if (!Object.hasOwn(before, k)) changes.push({ op: "add", path: [...path, k], value: v });
    }
    return changes;
  }
  return [{ op: "replace", path, value: after, oldValue: before }];
}

const clone = (v: Json): Json => structuredClone(v);

function fail(change: Change, why: string): never {
  throw new Error(`Patch invalide (${change.op} ${JSON.stringify(change.path)}) : ${why}`);
}

function applyOne(doc: Json, change: Change): Json {
  if (change.path.length === 0) {
    if (change.op !== "replace") fail(change, "seul replace est possible à la racine");
    return clone(change.value);
  }
  const parentPath = change.path.slice(0, -1);
  const key = change.path.at(-1);
  let parent: Json = doc;
  for (const seg of parentPath) {
    const next: Json | undefined = Array.isArray(parent) && typeof seg === "number" ? parent[seg] : isObject(parent) && typeof seg === "string" ? parent[seg] : undefined;
    if (next === undefined) fail(change, `chemin introuvable à « ${seg} »`);
    parent = next;
  }

  if (Array.isArray(parent)) {
    if (typeof key !== "number") fail(change, "index de tableau attendu");
    if (change.op === "add") {
      if (key > parent.length) fail(change, "index hors limites");
      parent.splice(key, 0, clone(change.value));
    } else {
      if (key >= parent.length) fail(change, "index hors limites");
      if (change.op === "remove") parent.splice(key, 1);
      else parent[key] = clone(change.value);
    }
    return doc;
  }
  if (isObject(parent)) {
    if (typeof key !== "string") fail(change, "clé d'objet attendue");
    const exists = Object.hasOwn(parent, key);
    if (change.op === "add" && exists) fail(change, "la clé existe déjà");
    if (change.op !== "add" && !exists) fail(change, "la clé n'existe pas");
    if (change.op === "remove") delete parent[key];
    else parent[key] = clone(change.value);
    return doc;
  }
  return fail(change, "le parent n'est ni un objet ni un tableau");
}

export function applyPatch(doc: Json, changes: readonly Change[]): Json {
  // On travaille sur une copie : `doc` n'est jamais modifié.
  return changes.reduce(applyOne, clone(doc));
}
