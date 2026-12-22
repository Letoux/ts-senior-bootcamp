# Notes — 34 Lowest Common Ancestor of a BST

- **Complexité** : O(h) en temps, O(1) en mémoire.
- **Différence avec LeetCode** : là-bas, `p`, `q` et le résultat sont des nœuds. Le raisonnement est le même.
- **Relance fréquente** : et si l'arbre n'est pas un arbre de recherche ? Chercher récursivement des deux côtés ; le nœud où les deux côtés répondent est l'ancêtre.
