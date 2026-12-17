// 63 — Entretien blanc : diff / patch JSON. ⏱ 45 min. Lance : npm run check -- 63

export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
export type Path = (string | number)[];
export type Change =
  | { op: "add"; path: Path; value: Json }
  | { op: "remove"; path: Path; oldValue: Json }
  | { op: "replace"; path: Path; value: Json; oldValue: Json };

export function diff(before: Json, after: Json): Change[] {
  throw new Error("TODO");
}

export function applyPatch(doc: Json, changes: readonly Change[]): Json {
  throw new Error("TODO");
}
