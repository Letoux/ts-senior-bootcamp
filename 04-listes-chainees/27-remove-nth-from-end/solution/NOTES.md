# Notes — 27 Remove Nth Node From End of List

- **Complexité** : O(n) en temps, un seul passage, O(1) en mémoire.
- **Piège** : retirer la tête (`[1, 2], 2`). Le nœud `dummy` règle ce cas sans `if`.
