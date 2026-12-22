# Notes — 03 Valid Anagram

- **Complexité** : O(n) en temps, O(k) en mémoire, avec k le nombre de lettres distinctes.
- **Alternative** : trier les deux chaînes et comparer. Plus court, mais O(n log n).
- **Le geste à retenir** : `map.set(k, (map.get(k) ?? 0) + 1)`. Il revient dans un problème sur trois.
