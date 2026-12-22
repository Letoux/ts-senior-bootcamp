# Notes — 28 LRU Cache

- **Complexité** : O(1) par opération.
- **Relance quasi certaine** : et sans l'ordre de `Map` ? Une table de hachage (clé → nœud) plus une liste **doublement** chaînée : on détache un nœud et on le replace en tête en O(1).
- **Piège** : `if (!value)` traite la valeur `0` comme absente.
