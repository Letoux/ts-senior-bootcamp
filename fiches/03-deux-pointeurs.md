# Deux pointeurs

**À reconnaître :** un tableau **trié**, une paire à trouver, une comparaison début / fin, ou une modification sur place.

## L'idée
Un indice à chaque bout. À chaque étape, la comparaison te dit **lequel bouger**, et tu élimines un élément pour de bon.

## Exemple concret
Des articles triés par prix : `[5, 12, 20, 35, 50]`. Tu as un bon de 55 € : existe-t-il deux articles qui le dépensent exactement ?

```ts
function spendExactly(prices: number[], budget: number): [number, number] | null {
  let left = 0;
  let right = prices.length - 1;
  while (left < right) {
    const sum = prices[left] + prices[right];
    if (sum === budget) return [prices[left], prices[right]];
    if (sum < budget) left++; // trop peu : il faut plus cher
    else right--; // trop : il faut moins cher
  }
  return null;
}

spendExactly([5, 12, 20, 35, 50], 55); // → [5, 50]
spendExactly([5, 12, 20, 35, 50], 47); // → [12, 35]
```

Déroulé pour 47 :

| left | right | Somme | Décision |
|---|---|---|---|
| 5 | 50 | 55 | trop : `right--` |
| 5 | 35 | 40 | trop peu : `left++` |
| 12 | 35 | **47** | trouvé |

Pourquoi éliminer le 50 sans risque ? Même avec l'article le moins cher, il dépasse le budget. Il ne peut aller avec aucun autre.

## Code type
```ts
// Variante « lecture / écriture » : garder certains éléments sur place
function keepInPlace(nums: number[], keep: (n: number) => boolean): number {
  let write = 0; // prochaine case à remplir
  for (let read = 0; read < nums.length; read++) {
    if (keep(nums[read])) {
      nums[write] = nums[read];
      write++;
    }
  }
  return write; // nombre d'éléments gardés
}
```
Pour la variante « deux bouts », reprends la boucle de l'exemple : seule la comparaison change.

## Complexité
O(n) en temps, O(1) en mémoire. Ajoute O(n log n) s'il faut d'abord trier.

## Pièges
- Sans tri, la somme ne te dit pas quel pointeur bouger. Pense alors à la `Map`.
- `left < right` et non `<=` : sinon tu utilises deux fois le même élément.

## S'entraîner
11 Valid Palindrome · 12 Move Zeroes · 13 3Sum · 14 Container With Most Water
