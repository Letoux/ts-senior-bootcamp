# Notes — 33 Validate Binary Search Tree

- **Complexité** : O(n) en temps, O(h) en mémoire.
- **Le piège classique** : `[5, 4, 6, null, null, 3, 7]`. Le `3` est bien à gauche de `6`, mais il est dans le sous-arbre droit de `5`.
- **Alternative** : un parcours infixe (gauche, nœud, droite) doit donner des valeurs strictement croissantes.
