# Notes — 46 Streams

## Pourquoi cette solution
- **Le reste** (`rest`) : un morceau se termine rarement sur un `\n`. On garde la fin incomplète pour le morceau suivant, et `flush` émet la toute dernière ligne.
- **`StringDecoder`** : `chunk.toString()` sur un morceau qui coupe un caractère UTF-8 (é = 2 octets, 🚀 = 4) produit des caractères de remplacement `�`. Le décodeur garde les octets incomplets. Bug classique en production avec des données internationales.
- **Mémoire constante** : `analyzeLogs` ne garde que des compteurs et une entrée par route. Ce qu'on garde ne dépend jamais du nombre de lignes.
- **`pipeline`** (de `node:stream/promises`) : relie les étapes, propage les erreurs de **n'importe quelle** étape, détruit proprement tous les streams en cas d'échec, et respecte la contre-pression. Une étape peut être un générateur asynchrone.

## La contre-pression
Quand le consommateur est plus lent que le producteur, `write()` renvoie `false` : le producteur doit attendre l'événement `drain`. `pipeline` et `for await` le font pour toi. Avec `.pipe()` seul, les erreurs ne sont pas propagées et les streams ne sont pas détruits en cas d'échec (fuites de descripteurs de fichiers).

## Pour aller plus loin
- `readline.createInterface({ input })` découpe aussi en lignes (mais tu dois savoir l'écrire).
- Un p95 exact demande de garder toutes les durées ; en flux, on utilise des structures approximatives (histogrammes à seaux, t-digest, HDR histogram).

## Questions d'entretien
- *« Comment exposer un gros export CSV en HTTP ? »* — Stream de base (curseur) → Transform CSV → `res` (qui est un `Writable`), avec `pipeline` : le client télécharge pendant qu'on lit, mémoire constante.
