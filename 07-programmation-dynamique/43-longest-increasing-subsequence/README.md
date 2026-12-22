# 43 — Longest Increasing Subsequence
Moyen · ⏱ ~30 min

## Énoncé
Renvoie la longueur de la plus longue sous-suite **strictement** croissante de `nums`. Une sous-suite garde l'ordre, mais peut sauter des éléments.

## Exemples
```ts
lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]);   // 4
lengthOfLIS([0, 1, 0, 3, 2, 3]);   // 4
```

## Syntaxe TS utile
```ts
Math.max(0, ...values);   // maximum d'un tableau, 0 s'il est vide
```

## Indices
<details><summary>Indice 1</summary>

Pour chaque indice `i`, cherche la longueur de la plus longue suite qui **se termine** en `i`.
</details>
<details><summary>Indice 2</summary>

Elle prolonge une suite qui se termine en `j < i`, avec `nums[j] < nums[i]`.
</details>

## Vérifier
```bash
pnpm check 43
```
