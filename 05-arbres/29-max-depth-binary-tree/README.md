# 29 — Maximum Depth of Binary Tree
★ Prioritaire · Facile · ⏱ ~10 min

## Énoncé
Renvoie la profondeur maximale d'un arbre binaire : le nombre de nœuds sur le plus long chemin de la racine à une feuille. Un arbre vide a une profondeur de `0`.

## Exemples
```ts
maxDepth([3, 9, 20, null, null, 15, 7]);   // 3
maxDepth([1, null, 2]);   // 2
```

Un arbre est écrit niveau par niveau, avec `null` pour un enfant absent. Ta fonction reçoit de vrais nœuds `TreeNode`, définis dans `scripts/structures.ts`.

## Syntaxe TS utile
```ts
root.val; root.left; root.right;   // TreeNode | null pour left et right
```

## Indices
<details><summary>Indice 1</summary>

Si tu connais la profondeur des deux sous-arbres, quelle est celle de l'arbre ?
</details>

## Vérifier
```bash
pnpm check 29
```
