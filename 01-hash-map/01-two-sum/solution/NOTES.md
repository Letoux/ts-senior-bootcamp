# Notes — 01 Two Sum

- **Complexité** : O(n) en temps, O(n) en mémoire. La version à deux boucles est en O(n²).
- **Piège** : `if (j)` est faux quand l'indice vaut `0`. Teste `j !== undefined`.
- **Piège** : cherche le complément *avant* d'ajouter `n`, sinon `[3, 2, 4]` avec `6` renvoie deux fois l'indice 0.
- **Relance fréquente** : et si le tableau est trié ? Deux pointeurs, O(1) en mémoire.
