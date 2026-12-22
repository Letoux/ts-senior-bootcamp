# Notes — 46 Kth Largest Element in an Array

- **Complexité** : O(n log k) en temps, O(k) en mémoire. Avec un tri : O(n log n).
- **Version courte** : `nums.toSorted((a, b) => b - a)[k - 1]`. Donne-la d'abord, puis propose le tas.
- **À savoir réécrire de mémoire** : `push` (remonter) et `pop` (descendre). Ce tas sert aussi pour Dijkstra ou la fusion de k listes.
