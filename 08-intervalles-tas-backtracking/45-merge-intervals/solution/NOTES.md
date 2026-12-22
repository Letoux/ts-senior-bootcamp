# Notes — 45 Merge Intervals

- **Complexité** : O(n log n) à cause du tri.
- **Piège** : un intervalle contenu dans un autre (`[1, 10]` et `[2, 3]`). Il faut garder le **maximum** des deux fins.
