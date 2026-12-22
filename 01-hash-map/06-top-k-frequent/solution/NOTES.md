# Notes — 06 Top K Frequent Elements

- **Complexité** : O(n log n) à cause du tri.
- **Mieux, en O(n)** : le tri par paquets. Crée un tableau où `buckets[f]` contient les valeurs vues `f` fois, puis parcours-le depuis la fin. Une fréquence ne dépasse jamais `nums.length`.
- **Piège** : `sort()` sans comparateur trie comme du texte : `[10, 9]` reste `[10, 9]`.
