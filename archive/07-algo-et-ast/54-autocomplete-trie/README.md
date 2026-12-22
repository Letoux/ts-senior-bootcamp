# 54 — Autocomplétion avec un Trie
★ Prioritaire · ⏱ ~45 min · Niveau : intermédiaire

## Objectif
Implémenter un **trie** (arbre de préfixes) pour une autocomplétion : insertion avec fréquence, recherche, suggestions des `k` mots les plus fréquents pour un préfixe. Classique de live coding.

## Le pont depuis Java
Rien de spécifique au langage : c'est de l'algorithmique. L'intérêt est d'écrire une structure de données propre en TS (classes, `Map`, types).

## Énoncé
Dans `exercise.ts`, la classe `Trie` :
1. `insert(word, weight = 1)` : ajoute le mot (insensible à la casse : stocké en minuscules) ; réinsérer un mot **additionne** les poids. Mot vide ignoré.
2. `has(word)` : le mot exact a-t-il été inséré ?
3. `count` : nombre de mots distincts.
4. `suggest(prefix, k)` : jusqu'à `k` mots commençant par `prefix`, triés par poids décroissant puis ordre alphabétique. `prefix` vide = tous les mots.
5. `delete(word)` : retire le mot (renvoie un booléen) et **élague** les nœuds devenus inutiles.
6. `nodeCount` : nombre de nœuds (racine comprise), pour vérifier l'élagage.

## Contraintes
- `has` et la descente vers le préfixe en O(longueur du mot). Pas de `any`.

## Lancer la moulinette
```bash
npm run check -- 54
```

## Indices
<details><summary>Indice 1</summary>

`class Node { children = new Map<string, Node>(); weight = 0; /* > 0 : fin de mot */ }`
</details>
<details><summary>Indice 2 — suggest</summary>

Descends jusqu'au nœud du préfixe, puis parcours son sous-arbre (DFS) en collectant `[mot, poids]`, trie, coupe à `k`. (Optimisation possible : garder dans chaque nœud un top-k précalculé.)
</details>

## Questions d'entretien liées
- Complexité de `suggest` ? Comment la rendre indépendante de la taille du sous-arbre ?
- Trie vs index full-text (Elasticsearch, Postgres `pg_trgm`) en production ?
