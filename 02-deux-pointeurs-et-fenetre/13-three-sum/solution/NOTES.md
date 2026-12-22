# Notes — 13 3Sum

- **Complexité** : O(n²) : pour chaque nombre, un passage à deux pointeurs.
- **Pourquoi trier** : si la somme est trop petite, avance à gauche ; trop grande, recule à droite. Et les doublons deviennent voisins.
- **Piège** : `sort()` sans comparateur trie comme du texte et casse les nombres négatifs.
