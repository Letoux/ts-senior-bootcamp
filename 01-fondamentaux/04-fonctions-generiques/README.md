# 04 — Fonctions génériques
★ Prioritaire · ⏱ ~60 min · Niveau : fondamental

## Objectif
Écrire une petite boîte à outils de fonctions génériques **bien typées** : l'appelant ne doit jamais avoir à annoter ou caster le résultat.

## Le pont depuis Java
La syntaxe ressemble (`<T>`), mais :
- Pas d'effacement « gênant » : les generics n'existent qu'à la compilation, il n'y a **rien** au runtime (pas de `T.class`, pas d'`instanceof T`).
- L'inférence est bien plus puissante : on écrit rarement `fn<string>(...)`.
- Les contraintes s'écrivent `<K extends PropertyKey>` (≈ `<K extends Comparable<K>>`).
- Un **prédicat de type** `(x: T) => x is S` permet de rétrécir le type : rien de tel en Java.

## Énoncé
Implémente dans `exercise.ts` (signatures à écrire ou compléter) :
1. `groupBy(items, keyFn)` → `Map<K, T[]>`, ordre d'apparition conservé.
2. `partition(items, predicate)` → `[pass, fail]`. Si le prédicat est un **type guard** (`x is S`), le résultat doit être typé `[S[], Exclude<T, S>[]]` ; sinon `[T[], T[]]`. Utilise deux surcharges.
3. `zip(a, b)` → tableau de paires `[A, B]`, de la longueur du plus court.
4. `chunk(items, size)` → découpe en paquets ; `RangeError` si `size` n'est pas un entier ≥ 1.
5. `uniqBy(items, keyFn)` → garde le **premier** élément de chaque clé.
6. `maxBy(items, score)` → l'élément au score maximal (le premier en cas d'égalité), `undefined` si vide.

Aucune fonction ne doit muter son entrée.

## Contraintes
- Pas de `any`, pas de `as unknown as`, pas de `@ts-ignore`.

## Exemples
```ts
groupBy(["a", "bb", "cc"], (s) => s.length);           // Map { 1 => ["a"], 2 => ["bb", "cc"] }
const [nums, strs] = partition([1, "a", 2], (x): x is number => typeof x === "number");
// nums: number[], strs: string[]
chunk([1, 2, 3, 4, 5], 2);                              // [[1, 2], [3, 4], [5]]
```

## Lancer la moulinette
```bash
npm run check -- 04
```

## Indices
<details><summary>Indice 1 — groupBy</summary>

`function groupBy<T, K>(items: readonly T[], keyFn: (item: T) => K): Map<K, T[]>`. Accepte `readonly T[]` en entrée : ta fonction est alors utilisable avec des tableaux readonly **et** mutables.
</details>
<details><summary>Indice 2 — surcharges de partition</summary>

```ts
export function partition<T, S extends T>(items: readonly T[], pred: (x: T) => x is S): [S[], Exclude<T, S>[]];
export function partition<T>(items: readonly T[], pred: (x: T) => boolean): [T[], T[]];
export function partition<T>(items: readonly T[], pred: (x: T) => boolean): [T[], T[]] { ... }
```
La dernière signature (l'implémentation) n'est pas visible de l'extérieur.
</details>
<details><summary>Indice 3 — zip</summary>

Avec `noUncheckedIndexedAccess`, `b[i]` est `B | undefined`. Plutôt que `b[i]!`, parcours `b` avec un itérateur (`b[Symbol.iterator]()`, puis `.next()`) en même temps que tu fais `for (const x of a)`.
</details>

## Pour aller plus loin
- Compare ton `groupBy` avec `Map.groupBy` / `Object.groupBy` (ES2024), disponibles nativement.

## Questions d'entretien liées
- Comment fonctionnent les generics TS au runtime ?
- À quoi servent les surcharges ? Comment les implémente-t-on ?
- Qu'est-ce qu'un type guard (prédicat de type) ?
