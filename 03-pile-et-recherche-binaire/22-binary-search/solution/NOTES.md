# Notes — 22 Binary Search

- **Complexité** : O(log n) en temps, O(1) en mémoire.
- **Piège** : `left <= right` avec `<=`, sinon un tableau d'un seul élément n'est jamais examiné.
- **Piège** : `mid + 1` et `mid - 1`, sinon la boucle peut ne jamais finir.
