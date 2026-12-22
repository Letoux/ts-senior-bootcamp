# Fenêtre glissante

**À reconnaître :** « la plus longue / la plus courte **sous-chaîne** ou **sous-tableau** qui… ». Les éléments doivent être contigus.

## L'idée
Une fenêtre `[left, right]` avance sur le tableau. `right` l'agrandit ; `left` la réduit quand elle ne respecte plus la règle. Tu ne recalcules jamais la fenêtre entière : tu ajoutes ce qui entre et retires ce qui sort.

## Exemple concret
Des chansons durent `[3, 4, 2, 5, 1]` minutes. Combien de chansons **à la suite** peux-tu écouter en 8 minutes au maximum ?

```ts
function maxSongs(durations: number[], limit: number): number {
  let left = 0;
  let total = 0;
  let best = 0;
  for (let right = 0; right < durations.length; right++) {
    total += durations[right]; // entre dans la fenêtre
    while (total > limit) {
      total -= durations[left]; // sort de la fenêtre
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

maxSongs([3, 4, 2, 5, 1], 8); // → 3
```

| Entre | Total | On réduit ? | Fenêtre | `best` |
|---|---|---|---|---|
| 3 | 3 | non | `[3]` | 1 |
| 4 | 7 | non | `[3, 4]` | 2 |
| 2 | 9 | oui, retire 3 → 6 | `[4, 2]` | 2 |
| 5 | 11 | oui, retire 4 → 7 | `[2, 5]` | 2 |
| 1 | 8 | non | `[2, 5, 1]` | **3** |

## Code type
```ts
// La plus longue sous-chaîne avec au plus k caractères différents
function longestWithK(s: string, k: number): number {
  const counts = new Map<string, number>(); // état de la fenêtre
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    // 1. Ajouter s[right]
    counts.set(s[right], (counts.get(s[right]) ?? 0) + 1);
    // 2. Réduire tant que la fenêtre est invalide
    while (counts.size > k) {
      const count = counts.get(s[left])! - 1;
      if (count === 0) counts.delete(s[left]);
      else counts.set(s[left], count);
      left++;
    }
    // 3. La fenêtre est valide : mettre à jour la réponse
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```
Pour « la plus **courte** », inverse : réduis tant que la fenêtre est **valide**, et mets à jour la réponse dans le `while`.

## Complexité
O(n) malgré le `while` : `left` et `right` n'avancent chacun que de n cases au total.

## Pièges
- La longueur est `right - left + 1`, pas `right - left`.
- Pour une limite sur la somme, les nombres doivent être positifs. Avec des négatifs, utilise les sommes cumulées.

## S'entraîner
15 Best Time to Buy and Sell Stock (variante) · 16 Longest Substring · 17 Character Replacement
