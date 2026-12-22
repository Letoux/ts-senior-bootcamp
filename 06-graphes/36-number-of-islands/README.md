# 36 — Number of Islands
★ Prioritaire · Moyen · ⏱ ~25 min

## Énoncé
`grid` est une carte : `"1"` pour la terre, `"0"` pour l'eau. Renvoie le nombre d'îles. Une île est un groupe de cases de terre reliées horizontalement ou verticalement (pas en diagonale).

## Exemples
```ts
numIslands([["1", "1", "0"], ["1", "0", "0"], ["0", "0", "1"]]);   // 2
numIslands([["1", "0"], ["0", "1"]]);   // 2
```

## Syntaxe TS utile
```ts
grid.length; grid[0].length;           // lignes, colonnes
grid[r]?.[c];                          // undefined si hors de la grille, sans planter
const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
```

## Indices
<details><summary>Indice 1</summary>

Quand tu trouves une case de terre, compte une île puis marque toutes les cases qui y sont reliées.
</details>
<details><summary>Indice 2</summary>

Pour marquer, remplace `"1"` par `"0"`, ou garde un `Set` de cases visitées.
</details>

## Vérifier
```bash
pnpm check 36
```
