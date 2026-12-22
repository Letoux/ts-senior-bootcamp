# Programmation dynamique

**À reconnaître :** « combien de façons », « le minimum / maximum », avec une suite de **choix**, et des sous-problèmes qui se répètent.

## L'idée
Résous les petits cas, **note les résultats**, et sers-t'en pour les plus grands. Toute la difficulté est d'écrire une phrase : « la meilleure réponse pour i, c'est… ».

## Exemple concret
Un passe de train coûte 2 € pour 1 jour ou 5 € pour 3 jours. Quel est le coût minimal pour voyager 5 jours de suite ?

**La phrase :** pour couvrir `d` jours, mon dernier achat est soit un passe 1 jour, soit un passe 3 jours.

`coût(d) = min(coût(d − 1) + 2, coût(d − 3) + 5)`

```ts
function cheapestPasses(days: number): number {
  const cost = [0]; // cost[d] = prix minimal pour d jours
  for (let d = 1; d <= days; d++) {
    const oneDay = cost[d - 1] + 2;
    const threeDays = cost[Math.max(0, d - 3)] + 5;
    cost.push(Math.min(oneDay, threeDays));
  }
  return cost[days];
}

cheapestPasses(5); // → 9
```

| Jours | Dernier passe : 1 jour | Dernier passe : 3 jours | `cost` |
|---|---|---|---|
| 1 | 0 + 2 = 2 | 0 + 5 = 5 | 2 |
| 2 | 2 + 2 = 4 | 0 + 5 = 5 | 4 |
| 3 | 4 + 2 = 6 | 0 + 5 = 5 | 5 |
| 4 | 5 + 2 = 7 | 2 + 5 = 7 | 7 |
| 5 | 7 + 2 = 9 | 4 + 5 = 9 | **9** |

## La méthode
1. **Définis** la case : « `dp[i]` = … ». Une phrase complète.
2. **Récurrence** : quel était le dernier choix ?
3. **Cas de base** : souvent `dp[0]`.
4. **Ordre** : des petits cas vers les grands.
5. **Réponse** : `dp[n]`, ou parfois le maximum de toutes les cases.

## Code type
```ts
// Version récursive avec mémoire : souvent la plus facile à trouver
function cheapestMemo(days: number, memo = new Map<number, number>()): number {
  if (days <= 0) return 0; // cas de base
  const known = memo.get(days);
  if (known !== undefined) return known; // déjà calculé
  const result = Math.min(
    cheapestMemo(days - 1, memo) + 2, // choix 1
    cheapestMemo(days - 3, memo) + 5, // choix 2
  );
  memo.set(days, result);
  return result;
}
```

## Complexité
(Nombre de cases) × (travail par case). Ici O(n). Sans mémoire, la récursion est exponentielle.

## Pièges
- Coder avant d'avoir écrit la phrase de l'étape 1.
- Le choix glouton : prendre ce qui semble le mieux tout de suite est souvent faux.
- Chercher un minimum en partant de `0` au lieu de `Infinity`.

## S'entraîner
39 Climbing Stairs · 40 Min Cost · 41 House Robber · 42 Coin Change · 43 Longest Increasing Subsequence · 44 Word Break
