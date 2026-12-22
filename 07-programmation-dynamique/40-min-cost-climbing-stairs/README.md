# 40 — Min Cost Climbing Stairs
Facile · ⏱ ~15 min

## Énoncé
`cost[i]` est le prix à payer pour quitter la marche `i`, en montant d'une ou deux marches. Tu pars de la marche `0` ou `1`, au choix. Renvoie le coût minimal pour arriver **au-delà** de la dernière marche. Il y a au moins deux marches.

## Exemples
```ts
minCostClimbingStairs([10, 15, 20]);   // 15
minCostClimbingStairs([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]);   // 6
```

## Syntaxe TS utile
```ts
Math.min(a, b);
```

## Indices
<details><summary>Indice 1</summary>

Quel est le coût minimal pour se trouver sur la marche `i` ? Il ne dépend que des deux précédentes.
</details>

## Vérifier
```bash
pnpm check 40
```
