# Notes — 53 Tri topologique

## Pourquoi cette solution
- **Kahn** (degrés entrants + file des « prêts ») : naturel pour produire un ordre **et** des niveaux (chaque vague de nœuds à degré 0 est un niveau parallélisable). Détection de cycle gratuite : s'il reste des nœuds non placés, il y a un cycle.
- **DFS trois couleurs** pour **retrouver le chemin** du cycle (Kahn sait qu'il y en a un, pas où).
- **Graphe inversé** : on part des dépendances vers les dépendants ; indispensable pour Kahn et pour `affected`.
- **Déterminisme** : trier les prêts. Un build non déterministe est un cauchemar à déboguer.
- Paquets externes filtrés une fois pour toutes (`internalDeps`).

## Complexité
O(V + E) pour le parcours ; le `sort` des prêts ajoute un facteur logarithmique (une file de priorité ferait mieux pour des graphes énormes). En entretien, mentionne-le.

## Questions d'entretien
- *« Comment un outil de monorepo évite-t-il de tout reconstruire ? »* — Graphe de dépendances + `affected` depuis les fichiers modifiés (diff git) + cache des résultats indexé par le hash des entrées (sources, dépendances, configuration).
