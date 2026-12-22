# 15 — Best Time to Buy and Sell Stock
★ Prioritaire · Facile · ⏱ ~15 min

## Énoncé
`prices[i]` est le prix d'une action le jour `i`. Tu achètes un jour et tu revends un jour **suivant**. Renvoie le profit maximal, ou `0` si aucun profit n'est possible.

## Contraintes
- Jusqu'à 100 000 jours.

## Exemples
```ts
maxProfit([7, 1, 5, 3, 6, 4]);   // 5
maxProfit([7, 6, 4, 3, 1]);   // 0
```

## Syntaxe TS utile
```ts
let min = Infinity;   // valeur de départ pour chercher un minimum
```

## Indices
<details><summary>Indice 1</summary>

Si tu vends aujourd'hui, quel était le meilleur jour pour acheter ? Le moins cher jusqu'ici.
</details>

## Vérifier
```bash
pnpm check 15
```
