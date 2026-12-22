# Sommes cumulées

**À reconnaître :** « somme d'un sous-tableau », « total entre i et j », surtout si la question est posée plusieurs fois ou s'il y a des nombres négatifs.

## L'idée
Comme un compteur kilométrique : pour connaître la distance d'un trajet, tu ne remesures pas la route, tu fais **compteur à l'arrivée − compteur au départ**.

## Exemple concret
Les ventes de 5 jours : `[3, 1, 4, 2, 5]`. Combien de ventes du jour 1 au jour 3 inclus (en comptant à partir de 0) ?

```ts
function buildTotals(sales: number[]): number[] {
  const totals = [0]; // totals[i] = somme des i premiers jours
  for (const n of sales) totals.push(totals[totals.length - 1] + n);
  return totals;
}

function salesBetween(totals: number[], from: number, to: number): number {
  return totals[to + 1] - totals[from];
}

const totals = buildTotals([3, 1, 4, 2, 5]);
totals; // → [0, 3, 4, 8, 10, 15]
salesBetween(totals, 1, 3); // → 7
```

`totals[4] − totals[1]` = `10 − 3` = `7`, soit bien `1 + 4 + 2`. Une fois le tableau construit, chaque question coûte O(1).

## Code type
```ts
// Avec une Map : y a-t-il un sous-tableau dont la somme vaut target ?
function hasSubarraySum(nums: number[], target: number): boolean {
  const seen = new Set([0]); // le 0 permet de partir du tout début
  let sum = 0;
  for (const n of nums) {
    sum += n;
    if (seen.has(sum - target)) return true; // sum - ancienne somme = target
    seen.add(sum);
  }
  return false;
}
```

## Complexité
O(n) pour construire, O(1) par question, O(n) en mémoire.

## Pièges
- Oublier le `0` de départ : tu rates les sous-tableaux qui commencent à l'indice 0.
- Le décalage d'un : `totals` a une case de plus que le tableau d'origine.

## S'entraîner
08 Product Except Self (même idée, avec des produits) · 10 Subarray Sum Equals K
