# 20 — Daily Temperatures
★ Prioritaire · Moyen · ⏱ ~25 min

## Énoncé
Pour chaque jour, renvoie combien de jours il faut attendre avant une température **strictement** plus chaude, ou `0` s'il n'y en aura pas.

## Contraintes
- Jusqu'à 100 000 jours.

## Exemples
```ts
dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]);   // [1, 1, 4, 2, 1, 1, 0, 0]
dailyTemperatures([30, 40, 50]);   // [1, 1, 0]
```

## Syntaxe TS utile
```ts
const out = new Array<number>(n).fill(0);
const stack: number[] = [];
```

## Indices
<details><summary>Indice 1</summary>

Garde une pile des jours qui attendent encore une température plus chaude.
</details>
<details><summary>Indice 2</summary>

Empile les **indices** : ils donnent à la fois la température et la distance.
</details>

## Vérifier
```bash
pnpm check 20
```
