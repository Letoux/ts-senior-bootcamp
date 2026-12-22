# Notes — 10 Subarray Sum Equals K

- **Complexité** : O(n) en temps et en mémoire.
- **Pourquoi `0 → 1` au départ** : pour compter les sous-tableaux qui commencent à l'indice 0.
- **Pourquoi pas une fenêtre glissante** : avec des nombres négatifs, agrandir la fenêtre ne fait pas forcément grandir la somme.
