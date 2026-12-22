# Notes — 54 Trie

## Pourquoi cette solution
- Un nœud = une `Map<caractère, nœud>` + un poids (> 0 si un mot se termine ici). Itérer avec `for (const ch of word)` parcourt les **points de code** (les caractères accentués et emojis restent entiers).
- `has` / descente : O(L). `suggest` : O(L + taille du sous-arbre + m log m) pour m mots trouvés.
- `delete` garde le chemin et élague en remontant tant que les nœuds n'ont ni mot ni enfant : pas de fuite de nœuds morts.
- Tri par poids puis comparaison simple de chaînes (pas `localeCompare` : on veut un ordre stable et indépendant de la locale pour des identifiants).

## Pour aller plus loin
- **Top-k précalculé par nœud** : `suggest` en O(L + k), au prix de mises à jour plus coûteuses.
- **Radix tree** (compression des chaînes de nœuds à un seul enfant) : beaucoup moins de nœuds.

## Questions d'entretien
- *« Et en production ? »* — Pour quelques milliers de termes en mémoire, un trie suffit. Au-delà, ou avec tolérance aux fautes de frappe : moteur de recherche (Elasticsearch, Meilisearch, Typesense) ou index trigrammes (`pg_trgm`).
