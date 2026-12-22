# Notes — 36 Number of Islands

- **Complexité** : O(lignes × colonnes) en temps et en mémoire.
- **À dire en entretien** : cette version modifie `grid`. Si c'est interdit, utilise un `Set` avec la clé `r * colonnes + c`.
- **Piège** : une très grande île peut faire déborder la pile d'appels. Remplace alors la récursion par une pile explicite.
