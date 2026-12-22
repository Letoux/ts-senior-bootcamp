# Notes — 44 Word Break

- **Complexité** : O(n × nombre de mots × longueur des mots).
- **Piège** : prendre le premier mot qui convient échoue sur `"cars"` : `car` laisse `s`, alors que `ca` + `rs` marche.
- **Piège** : une récursion sans mémoire explose sur le dernier cas.
