# Notes — 17 Longest Repeating Character Replacement

- **Complexité** : O(26 · n), donc O(n) : il n'y a jamais plus de 26 compteurs.
- **Le schéma à retenir** : agrandir à droite, réduire à gauche **tant que** la fenêtre est invalide, puis mettre à jour le maximum.
