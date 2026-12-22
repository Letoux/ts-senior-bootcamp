# 47 — Subsets
★ Prioritaire · Moyen · ⏱ ~20 min

## Énoncé
Renvoie tous les sous-ensembles de `nums`, y compris l'ensemble vide. Les éléments sont tous différents, et l'ordre est libre.

## Exemples
```ts
subsets([1, 2]);   // [[], [1], [2], [1, 2]]
subsets([1, 2, 3]);   // [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]
```

## Syntaxe TS utile
```ts
out.push([...path]);   // copie : path va encore changer
path.push(x);
path.pop();
```

## Indices
<details><summary>Indice 1</summary>

Pour chaque élément, deux choix : le prendre ou non.
</details>
<details><summary>Indice 2</summary>

Backtracking : ajoute un élément, explore la suite, puis retire-le.
</details>

## Vérifier
```bash
pnpm check 47
```
