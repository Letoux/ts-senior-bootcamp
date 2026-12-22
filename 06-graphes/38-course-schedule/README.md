# 38 — Course Schedule
★ Prioritaire · Moyen · ⏱ ~35 min

## Énoncé
Il y a `n` cours numérotés de `0` à `n - 1`. Une paire `[a, b]` dans `prerequisites` signifie qu'il faut suivre `b` avant `a`. Renvoie `true` s'il est possible de suivre tous les cours.

## Exemples
```ts
canFinish(2, [[1, 0]]);   // true
canFinish(2, [[1, 0], [0, 1]]);   // false
```

## Syntaxe TS utile
```ts
const next = Array.from({ length: n }, (): number[] => []);   // n tableaux distincts
const counts = new Array<number>(n).fill(0);
// Attention : new Array(n).fill([]) met LE MÊME tableau partout
```

## Indices
<details><summary>Indice 1</summary>

C'est impossible exactement quand les dépendances forment un cycle.
</details>
<details><summary>Indice 2</summary>

Compte les prérequis de chaque cours. Suis ceux qui n'en ont aucun, et décompte chez ceux qui en dépendent.
</details>

## Vérifier
```bash
pnpm check 38
```
