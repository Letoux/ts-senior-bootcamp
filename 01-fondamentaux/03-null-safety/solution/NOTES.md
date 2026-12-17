# Notes — 03 null-safety

## Pourquoi cette solution
- `getDisplayName` utilise `||` **volontairement** : on veut que `""` soit considéré comme absent. La bonne question n'est pas « `??` ou `||` ? » mais « est-ce que `0`/`""`/`false` sont des valeurs valides ici ? ».
- `getCity` : `?.` court-circuite dès qu'un maillon vaut `null`/`undefined` et renvoie alors `undefined`. Le `?? undefined` final convertit un éventuel `null` (ville explicitement nulle) en `undefined`, pour respecter le type de retour.
- `mergeSettings` : le spread `{ ...DEFAULT_SETTINGS, ...p.settings }` a un bug subtil : `{ volume: undefined }` **écrase** le défaut par `undefined`, et TS ne le voit pas (sauf avec `exactOptionalPropertyTypes`). Le `??` champ par champ est robuste.
- `p.age == null` : la comparaison lâche avec `null` attrape `null` **et** `undefined`. C'est l'idiome accepté (le reste du temps, toujours `===`).

## Pièges
- `if (p.age)` serait faux pour `age = 0`.
- `!` (non-null assertion) fait taire le compilateur sans rien vérifier : c'est un `NullPointerException` en attente.

## null ou undefined dans tes API ?
Une convention courante : `undefined` pour « absent / non fourni » (propriétés optionnelles, paramètres), `null` pour « explicitement vide » (une valeur JSON, une colonne SQL NULL). JSON ne connaît pas `undefined` : `JSON.stringify({ a: undefined })` donne `"{}"`.

## Questions d'entretien
- *« Que vaut `null ?? "x"`, `0 ?? "x"`, `0 || "x"`, `"" ?? "x"` ? »* — `"x"`, `0`, `"x"`, `""`.
- *« Qu'est-ce que `NonNullable<T>` ? »* — `T & {}` : retire `null` et `undefined` d'un type.
