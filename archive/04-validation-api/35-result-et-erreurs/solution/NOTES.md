# Notes — 35 Result et erreurs

## Quand utiliser quoi ?
| Situation | Outil |
|---|---|
| Échec **métier attendu**, que l'appelant doit traiter (solde insuffisant, compte inconnu, validation) | `Result<T, E>` avec `E` union discriminée |
| Échec **technique** ou bug (base indisponible, invariant violé) | exception, attrapée par un gestionnaire central (middleware HTTP, worker) |
| Traduire vers HTTP | une hiérarchie d'erreurs avec `code`, et une fonction de correspondance unique (`httpStatusOf`) |

## Pourquoi cette solution
- `Result` en union discriminée : le compilateur interdit d'accéder à `value` sans tester `ok`, et `TransferError` force un `switch` exhaustif.
- `ok` renvoie `Result<T, never>` : `never` étant assignable à tout, un `ok(1)` est compatible avec `Result<number, E>` pour n'importe quel `E`.
- `flatMap` accumule les types d'erreurs (`E | F`) : la signature documente tout ce qui peut échouer, comme un `throws` Java.
- `new.target.name` : chaque sous-classe a automatiquement le bon `name` (utile dans les logs).
- `cause` (ES2022) : on enveloppe sans perdre l'erreur d'origine, comme le constructeur `Exception(String, Throwable)` en Java.
- `toError` : sans aucun cast, on normalise tout ce qui peut être lancé.

## Pièges
- Mélanger les deux styles sans règle : une fonction qui renvoie un `Result` **et** peut lever. Règle simple : un `Result` pour le métier, une exception pour le reste.
- Ne pas sur-utiliser `Result` : envelopper chaque appel rend le code verbeux. Des bibliothèques (neverthrow, Effect) offrent des chaînages plus fluides.
- `catch (e) { throw new Error("échec") }` sans `cause` : on perd la pile d'origine.

## Questions d'entretien
- *« Comment gérer les erreurs dans une API Express/Fastify/Node ? »* — Erreurs typées levées ou renvoyées par le domaine, traduction centralisée en statut HTTP et corps d'erreur standard (RFC 9457 « Problem Details »), log de la cause côté serveur, jamais de stack trace au client.
