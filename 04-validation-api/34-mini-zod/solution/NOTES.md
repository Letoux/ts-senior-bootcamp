# Notes — 34 Mini-Zod

## L'architecture
- **Une classe abstraite, une méthode abstraite** (`_parse(input, path)`) ; tout le reste (`parse`, `safeParse`, `optional`, `refine`) est écrit une seule fois dans la base. Chaque combinateur (`OptionalSchema`, `RefinedSchema`, `ArraySchema`…) **enveloppe** un autre schéma : patron Composite / Décorateur. C'est exactement l'architecture de Zod.
- **Résultat interne sans exception** (`ParseResult`) : permet de collecter toutes les erreurs ; on ne lève qu'à la frontière (`parse`).
- **Chemin** passé en paramètre et prolongé à chaque niveau (`[...path, key]`, `[...path, i]`).
- **Clé absente** : on valide `undefined` ; si le schéma l'accepte, la clé reste absente du résultat ; sinon « Requis ». Cela marche quel que soit l'empilement (`optional().refine(...)`), contrairement à un test `instanceof OptionalSchema`.

## Le typage
- `Schema<T>` porte le type de **sortie**. `Infer<S> = S extends Schema<infer T> ? T : never`.
- **Clés optionnelles** : `undefined extends Infer<S[K]>` détecte les champs optionnels ; on reconstruit l'objet en deux parties (obligatoires et `?:`), puis `Simplify` aplatit l'intersection pour des infobulles lisibles.
- **Union** : `const O extends readonly Schema<unknown>[]` puis `Infer<O[number]>` (distribué sur chaque option).
- Deux casts subsistent, commentés : l'objet construit dynamiquement et le tableau d'options. C'est le prix d'une API ergonomique ; Zod en a aussi.
- `Schema<string>` est assignable à `Schema<unknown>` car `refine` est déclarée en syntaxe méthode (bivariance des méthodes). Sans cela, il faudrait marquer `T` comme covariant (`out T`).

## Pièges
- Valider ne suffit pas : il faut utiliser le **résultat** de `parse` (nettoyé des clés inconnues), pas l'entrée brute.
- `refine` sur une valeur invalide ne doit pas s'exécuter (sinon `s.includes` plante sur un nombre).

## Questions d'entretien
- *« Pourquoi valider au runtime ? »* — Les types disparaissent à la compilation ; tout ce qui vient de l'extérieur (HTTP, fichiers, env, files de messages, et même la base si plusieurs services l'écrivent) est `unknown` tant qu'il n'est pas validé.
- *« Zod, Valibot, ArkType ? »* — Même idée ; Valibot est modulaire (petit bundle), ArkType compile les schémas pour la vitesse, Zod est le standard de fait.
