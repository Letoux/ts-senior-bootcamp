# Notes — 05 Group Anagrams

- **Complexité** : O(n · k log k), avec k la longueur des mots.
- **Version native** : `[...Map.groupBy(words, (w) => [...w].sort().join("")).values()]`. Sache aussi écrire la version à la main.
- **Piège** : un tableau ne peut pas servir de clé de `Map`, il est comparé par référence. D'où le `join("")`.
- **Relance fréquente** : éviter le tri ? Utiliser comme clé le compte des 26 lettres : O(n · k).
