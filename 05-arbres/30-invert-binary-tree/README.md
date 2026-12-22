# 30 — Invert Binary Tree
Facile · ⏱ ~10 min

## Énoncé
Inverse un arbre binaire comme dans un miroir : à chaque nœud, la gauche et la droite sont échangées. Renvoie la racine.

## Exemples
```ts
invertTree([4, 2, 7, 1, 3, 6, 9]);   // [4, 7, 2, 9, 6, 3, 1]
invertTree([2, 1, 3]);   // [2, 3, 1]
```

Un arbre est écrit niveau par niveau, avec `null` pour un enfant absent. Ta fonction reçoit de vrais nœuds `TreeNode`, définis dans `scripts/structures.ts`.

## Syntaxe TS utile
```ts
[node.left, node.right] = [node.right, node.left];   // échange
```

## Indices
<details><summary>Indice 1</summary>

Échange les enfants du nœud, puis fais la même chose dans chaque sous-arbre.
</details>

## Vérifier
```bash
pnpm check 30
```
