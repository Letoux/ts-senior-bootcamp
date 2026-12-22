# Notes — 09 Longest Consecutive Sequence

- **Complexité** : O(n) malgré le `while` : chaque nombre n'est visité que dans la suite qui le contient.
- **Piège** : sans le test `n - 1`, une longue suite donne O(n²).
- **Piège** : parcours le `Set` et non `nums`, sinon les doublons du début de suite refont tout le travail.
