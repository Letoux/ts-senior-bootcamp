# Notes — 31 Same Tree

- **Complexité** : O(n) en temps, O(h) en mémoire.
- **Piège** : deux arbres vides sont identiques.
- **Récursif ou niveau par niveau ?** Ici la récursion est bien plus simple : en largeur, il faut aussi comparer les positions des `null`.
