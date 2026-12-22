# 29 — Type guards et fonctions d'assertion
★ Prioritaire · ⏱ ~45 min · Niveau : intermédiaire

## Objectif
Passer de `unknown` (données JSON, réponses d'API, messages de file) à des types précis **sans cast**, grâce aux prédicats de type (`x is T`) et aux fonctions d'assertion (`asserts x is T`).

## Le pont depuis Java
En Java : `if (obj instanceof User u) { ... }` (pattern matching) ou un cast qui peut lever `ClassCastException`. En TS, les données externes n'ont pas de classe : on écrit des fonctions qui **vérifient la forme** et informent le compilateur du résultat.

## Énoncé
Dans `exercise.ts` :
1. `isString`, `isNumber` (fini, pas `NaN`), `isRecord` (objet non nul, pas un tableau).
2. `hasKey(obj, key)` : `obj is Record<K, unknown>` (permet ensuite `obj[key]`).
3. `isNonEmptyArray(arr)` : `arr is [T, ...T[]]` (le premier élément devient non-`undefined`).
4. `assert(condition, message)` : `asserts condition`. `assertIsDefined(value, name)` : `asserts value is NonNullable<T>`. Toutes deux lèvent une `Error` avec le message.
5. `isApiUser(x)` : vérifie un utilisateur d'API `{ id: number; email: string; roles: ("admin" | "user")[]; manager?: { id: number } }`.
6. `parseUsers(payload: unknown)` : `payload` doit être `{ users: unknown[] }` (sinon `Error` « Format invalide »). Renvoie les utilisateurs valides et le nombre d'éléments rejetés : `{ users: ApiUser[]; rejected: number }`. Utilise `filter` avec ton prédicat.
7. `firstAdmin(users)` : le premier admin ou `undefined` (utilise un prédicat inféré : depuis TS 5.5, `users.filter((u) => u.manager !== undefined)` rétrécit tout seul).

## Contraintes
- Pas de `any`, pas de `as` (sauf `as const`). Tout passe par des vérifications.

## Lancer la moulinette
```bash
npm run check -- 29
```

## Indices
<details><summary>Indice 1</summary>

`isRecord(x): x is Record<string, unknown>` est la brique de base : ensuite `x.id` est `unknown` et peut être vérifié.
</details>
<details><summary>Indice 2</summary>

Pour les rôles : `Array.isArray(x.roles) && x.roles.every((r) => r === "admin" || r === "user")`.
</details>

## Questions d'entretien liées
- Différence entre `x is T` et `asserts x is T` ?
- Pourquoi un type guard mal écrit est-il dangereux ? (TS lui fait confiance aveuglément.)
- Écrire ses guards à la main ou utiliser Zod ? (→ exo 34)
