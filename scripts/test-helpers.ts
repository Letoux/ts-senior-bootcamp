// Aides partagées par les moulinettes (contrôles statiques du code de l'apprenant).
import fs from "node:fs";
import path from "node:path";
import { expect } from "vitest";

/** Lit un fichier de l'exercice et retire les commentaires (les TODO ne comptent pas). */
export function source(dir: string, file = "exercise.ts"): string {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  return raw.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`])\/\/.*$/gm, "$1");
}

/** Interdit `any`, `@ts-ignore`, `@ts-nocheck` et la double assertion `as unknown as`. */
export function expectNoCheats(src: string): void {
  expect(src, "`any` est interdit").not.toMatch(/(:\s*any\b|<any>|\bas any\b|any\[\])/);
  expect(src, "@ts-ignore / @ts-nocheck sont interdits").not.toMatch(/@ts-(ignore|nocheck)/);
  expect(src, "`as unknown as` est interdit").not.toMatch(/as\s+unknown\s+as/);
}

/** Vérifie qu'un motif n'apparaît pas, avec un message lisible. */
export function expectNotUsed(src: string, pattern: RegExp, what: string): void {
  expect(src, `Interdit dans cet exercice : ${what}`).not.toMatch(pattern);
}

/** Échoue si `fn` est trop lente : signe d'une complexité trop élevée (souvent deux boucles imbriquées). */
export function expectFast(fn: () => unknown, maxMs = 1000): void {
  const start = performance.now();
  fn();
  const elapsed = Math.round(performance.now() - start);
  expect(elapsed, `Trop lent (${elapsed} ms) : cherche une meilleure complexité`).toBeLessThan(maxMs);
}

const byJson = (a: unknown, b: unknown): number => {
  const [x, y] = [JSON.stringify(a), JSON.stringify(b)];
  return x < y ? -1 : x > y ? 1 : 0;
};

/** Pour comparer des résultats dont l'ordre externe est libre. */
export const sortOuter = (v: unknown): unknown => (Array.isArray(v) ? [...v].sort(byJson) : v);

/** Pour comparer des résultats dont aucun ordre ne compte (ni externe, ni interne). */
export const sortDeep = (v: unknown): unknown => (Array.isArray(v) ? v.map(sortDeep).sort(byJson) : v);

/** Remplace -0 par 0 : `toEqual` les distingue, pas l'énoncé. */
export const noNegativeZero = (v: unknown): unknown => (Array.isArray(v) ? v.map(noNegativeZero) : v === 0 ? 0 : v);
