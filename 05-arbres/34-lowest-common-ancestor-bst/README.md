# 34 — Lowest Common Ancestor of a BST
Moyen · ⏱ ~15 min

## Énoncé
Dans un arbre binaire de **recherche**, renvoie la valeur du plus bas ancêtre commun des valeurs `p` et `q`. Les deux sont présentes dans l'arbre, et un nœud est considéré comme son propre ancêtre.

## Exemples
```ts
lowestCommonAncestor([6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 2, 8);   // 6
lowestCommonAncestor([6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 2, 4);   // 2
```

Un arbre est écrit niveau par niveau, avec `null` pour un enfant absent. Ta fonction reçoit de vrais nœuds `TreeNode`, définis dans `scripts/structures.ts`.

## Syntaxe TS utile
```ts
let node = root;
while (node) { node = node.left; }
```

## Indices
<details><summary>Indice 1</summary>

Si `p` et `q` sont tous les deux plus petits que le nœud, de quel côté est la réponse ?
</details>
<details><summary>Indice 2</summary>

Dès qu'ils ne sont plus du même côté, tu as trouvé.
</details>

## Vérifier
```bash
pnpm check 34
```
