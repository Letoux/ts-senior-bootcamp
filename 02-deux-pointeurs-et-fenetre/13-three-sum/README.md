# 13 — 3Sum
★ Prioritaire · Moyen · ⏱ ~35 min

## Énoncé
Renvoie tous les triplets de valeurs `[a, b, c]` pris à trois indices différents de `nums` et dont la somme vaut `0`. Pas de triplet en double. L'ordre est libre.

## Exemples
```ts
threeSum([-1, 0, 1, 2, -1, -4]);   // [[-1, -1, 2], [-1, 0, 1]]
threeSum([0, 1, 1]);   // []
```

## Syntaxe TS utile
```ts
nums.sort((a, b) => a - b);   // tri croissant, modifie le tableau
nums.toSorted((a, b) => a - b);   // pareil, sans modifier
```

## Indices
<details><summary>Indice 1</summary>

Trie d'abord le tableau.
</details>
<details><summary>Indice 2</summary>

Fixe le premier nombre, puis cherche les deux autres avec deux pointeurs.
</details>
<details><summary>Indice 3</summary>

Pour éviter les doublons, saute les valeurs identiques à la précédente.
</details>

## Vérifier
```bash
pnpm check 13
```
