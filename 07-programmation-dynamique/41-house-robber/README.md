# 41 — House Robber
★ Prioritaire · Moyen · ⏱ ~20 min

## Énoncé
`nums[i]` est la somme d'argent dans la maison `i`. Tu ne peux pas cambrioler deux maisons voisines. Renvoie le butin maximal.

## Exemples
```ts
rob([1, 2, 3, 1]);   // 4
rob([2, 7, 9, 3, 1]);   // 12
```

## Syntaxe TS utile
```ts
for (const money of nums) { }
```

## Indices
<details><summary>Indice 1</summary>

Devant chaque maison, tu as deux choix : la prendre ou la sauter.
</details>
<details><summary>Indice 2</summary>

butin(i) = max(butin(i − 1), butin(i − 2) + nums[i])
</details>

## Vérifier
```bash
pnpm check 41
```
