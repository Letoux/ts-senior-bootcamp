# 31 — Same Tree
★ Prioritaire · Facile · ⏱ ~10 min

## Énoncé
Renvoie `true` si les deux arbres ont la même structure **et** les mêmes valeurs.

## Exemples
```ts
isSameTree([1, 2, 3], [1, 2, 3]);   // true
isSameTree([1, 2], [1, null, 2]);   // false
```

Un arbre est écrit niveau par niveau, avec `null` pour un enfant absent. Ta fonction reçoit de vrais nœuds `TreeNode`, définis dans `scripts/structures.ts`.

## Syntaxe TS utile
```ts
if (p === null || q === null) return p === q;   // true seulement si les deux sont null
```

## Indices
<details><summary>Indice 1</summary>

Traite d'abord les cas où l'un des deux nœuds, ou les deux, sont `null`.
</details>
<details><summary>Indice 2</summary>

Ensuite : mêmes valeurs, et mêmes sous-arbres gauches, et mêmes sous-arbres droits.
</details>

## Vérifier
```bash
pnpm check 31
```
