# 07 — Intersection of Two Arrays II
Facile · ⏱ ~10 min

## Énoncé
Renvoie les éléments communs à `a` et `b`. Un élément présent deux fois **dans les deux** tableaux doit apparaître deux fois. L'ordre est libre.

## Exemples
```ts
intersect([1, 2, 2, 1], [2, 2]);   // [2, 2]
intersect([4, 9, 5], [9, 4, 9, 8, 4]);   // [4, 9]
```

## Syntaxe TS utile
```ts
const out: number[] = [];
out.push(3);
```

## Indices
<details><summary>Indice 1</summary>

Un `Set` perd le nombre d'occurrences : il te faut un compteur.
</details>

## Vérifier
```bash
pnpm check 07
```
