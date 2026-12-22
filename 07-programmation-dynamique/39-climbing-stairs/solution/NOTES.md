# Notes — 39 Climbing Stairs

- **Complexité** : O(n) en temps, O(1) en mémoire.
- **Piège** : la récursion directe recalcule sans cesse les mêmes valeurs, en O(2ⁿ) : `climbStairs(45)` prend plusieurs secondes.
- **La méthode à retenir** : écris d'abord la relation de récurrence, puis calcule-la depuis les petits cas.
