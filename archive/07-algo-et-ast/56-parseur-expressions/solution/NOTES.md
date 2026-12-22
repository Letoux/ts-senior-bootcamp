# Notes — 56 Parseur d'expressions

## Pourquoi cette solution
- **Trois étapes séparées** (tokens → AST → valeur) : chacune est simple et testable seule. Ajouter une étape (repliement de constantes, compilation vers une fonction, vérification des variables) ne touche pas au reste.
- **Une méthode par règle de grammaire** : le code se lit comme la grammaire. La priorité est encodée par l'imbrication (`expr` appelle `term` qui appelle `unary`…).
- **Associativité** : boucle `while` pour la gauche, récursion pour la droite (`^`).
- **`-2 ^ 2 = -4`** : `unary` est au-dessus de `power`, comme en mathématiques (et en Python). L'exposant accepte un `unary` à droite (`2 ^ -1`).
- **Union discriminée + `switch`** : l'évaluateur et l'affichage sont exhaustifs ; ajouter un nœud fait apparaître les endroits à compléter (c'est le « visitor » gratuit).
- **Erreurs positionnées** : indispensables pour un utilisateur (formules de tableur, règles métier saisies par des non-développeurs).
- Regex « collante » (`y`) pour le tokenizer : elle n'accepte une correspondance qu'à la position `lastIndex`.

## Pièges
- Boucle infinie dans le tokenizer si une regex peut correspondre à une chaîne vide.
- Oublier de vérifier `eof` à la fin : `"1 2"` serait accepté silencieusement comme `1`.
- `eval` : exécution de code arbitraire. Un interpréteur dédié n'a accès qu'à ce que tu lui donnes (`env`).

## Questions d'entretien
- *« Et pour une grammaire plus grosse ? »* — Pratt parsing (priorités en table, très élégant pour les opérateurs), ou générateurs de parseurs (Peggy, Chevrotain, ANTLR).
