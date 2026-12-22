# Notes — 35 Kth Smallest Element in a BST

- **Complexité** : O(h + k) en temps, O(h) en mémoire.
- **Version simple** : remplir un tableau par un parcours infixe récursif et renvoyer `values[k - 1]`. Correct, mais visite tout l'arbre.
