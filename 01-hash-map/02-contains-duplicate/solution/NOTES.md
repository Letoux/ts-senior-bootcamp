# Notes — 02 Contains Duplicate

- **Complexité** : O(n) en temps et en mémoire.
- **Version courte** : `new Set(nums).size !== nums.length`. Elle parcourt toujours tout le tableau, alors que la boucle s'arrête au premier doublon.
- **Relance fréquente** : sans mémoire supplémentaire ? Trier d'abord, puis comparer les voisins : O(n log n).
