# 35 — Kth Smallest Element in a BST
Moyen · ⏱ ~20 min

## Énoncé
Renvoie la `k`-ième plus petite valeur d'un arbre binaire de recherche (`k = 1` désigne la plus petite). `k` est toujours valide.

## Exemples
```ts
kthSmallest([3, 1, 4, null, 2], 1);   // 1
kthSmallest([5, 3, 6, 2, 4, null, null, 1], 3);   // 3
```

Un arbre est écrit niveau par niveau, avec `null` pour un enfant absent. Ta fonction reçoit de vrais nœuds `TreeNode`, définis dans `scripts/structures.ts`.

## Syntaxe TS utile
```ts
const stack: TreeNode[] = [];
let node: TreeNode | null = root;
```

## Indices
<details><summary>Indice 1</summary>

Dans quel ordre parcourir l'arbre pour obtenir des valeurs triées ?
</details>
<details><summary>Indice 2</summary>

Gauche, nœud, droite. Arrête-toi au k-ième.
</details>

## Vérifier
```bash
pnpm check 35
```
