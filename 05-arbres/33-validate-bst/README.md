# 33 — Validate Binary Search Tree
★ Prioritaire · Moyen · ⏱ ~25 min

## Énoncé
Renvoie `true` si l'arbre est un arbre binaire de recherche valide : pour **chaque** nœud, toutes les valeurs du sous-arbre gauche sont strictement plus petites, et toutes celles du sous-arbre droit strictement plus grandes.

## Exemples
```ts
isValidBST([2, 1, 3]);   // true
isValidBST([5, 1, 4, null, null, 3, 6]);   // false
```

Un arbre est écrit niveau par niveau, avec `null` pour un enfant absent. Ta fonction reçoit de vrais nœuds `TreeNode`, définis dans `scripts/structures.ts`.

## Syntaxe TS utile
```ts
function f(node: TreeNode | null, min = -Infinity, max = Infinity) { }   // valeurs par défaut
```

## Indices
<details><summary>Indice 1</summary>

Comparer un nœud à ses enfants directs ne suffit pas.
</details>
<details><summary>Indice 2</summary>

Chaque nœud a un intervalle autorisé, qui se resserre en descendant.
</details>

## Vérifier
```bash
pnpm check 33
```
