# Notes — 13 Itérateurs et générateurs

## Pourquoi cette solution
- **Itérable ≠ itérateur** : un itérateur se consomme une fois ; un itérable en fabrique à la demande. `Lazy` stocke un *itérable*, et chaque opération crée un nouvel itérable dont `[Symbol.iterator]` lance un générateur neuf. D'où la ré-itérabilité (si la source elle-même l'est : un générateur ne l'est pas, un tableau oui).
- **Sortie anticipée** : `return` dans un `for...of` (ou `break`) appelle `iterator.return()` sur la source, ce qui permet de libérer des ressources (fermer un fichier, une connexion). C'est ce que vérifie le test `closed`.
- `take` vérifie `n <= 0` **avant** la boucle : sinon on lirait un élément pour rien.
- `yield*` délègue à un autre itérable : c'est le `flatMap` paresseux.

## Pièges
- Spread ou `Array.from` sur un itérable infini = boucle infinie.
- Un générateur est à usage unique : `const g = gen(); [...g]; [...g]` → le second est vide.
- `function*` ne peut pas être une fléchée.

## Usage côté back
- Pagination d'API ou de base de données (version asynchrone : `async function*`, exo 20).
- Lecture de gros fichiers ligne à ligne sans tout charger (exo 46).
- Génération de données de test.

## Questions d'entretien
- *« Différence avec les Streams Java ? »* — Même modèle paresseux (pull), mais pas de parallélisme et pas de « collectors » : la terminaison est un `for...of` ou un spread.
