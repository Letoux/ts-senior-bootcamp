# 32 — Binary Tree Level Order Traversal
★ Prioritaire · Moyen · ⏱ ~20 min

## Énoncé
Renvoie les valeurs de l'arbre niveau par niveau, de gauche à droite : un tableau par niveau.

## Exemples
```ts
levelOrder([3, 9, 20, null, null, 15, 7]);   // [[3], [9, 20], [15, 7]]
levelOrder([1]);   // [[1]]
```

Un arbre est écrit niveau par niveau, avec `null` pour un enfant absent. Ta fonction reçoit de vrais nœuds `TreeNode`, définis dans `scripts/structures.ts`.

## Syntaxe TS utile
```ts
let level: TreeNode[] = [root];
const values = level.map((node) => node.val);
```

## Indices
<details><summary>Indice 1</summary>

Garde tous les nœuds du niveau courant, et construis à partir d'eux le niveau suivant.
</details>

## Vérifier
```bash
pnpm check 32
```
