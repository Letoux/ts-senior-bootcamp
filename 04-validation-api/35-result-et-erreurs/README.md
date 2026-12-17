# 35 — Gestion d'erreurs : `Result`, hiérarchie d'erreurs, `unknown`
★ Prioritaire · ⏱ ~60 min · Niveau : intermédiaire

## Objectif
Distinguer les **erreurs attendues** (métier : fonds insuffisants, compte introuvable), qu'on modélise dans les types avec un `Result`, des **erreurs inattendues** (bug, panne), qu'on laisse remonter en exceptions jusqu'à un gestionnaire central. Savoir écrire un `catch` correct quand l'erreur est `unknown`.

## Le pont depuis Java
Java a les *checked exceptions* : le compilateur force à les gérer. TS n'a **que** des exceptions non vérifiées : rien dans la signature de `f()` ne dit qu'elle peut lever. Deux réponses courantes :
- un type `Result<T, E>` (inspiré de Rust, d'`Either` en Scala/Vavr) pour les erreurs métier : l'appelant **voit** et **doit traiter** les erreurs ;
- des classes d'erreurs (`extends Error`) avec un `code` et une `cause` (ES2022) pour les exceptions, comme ta hiérarchie d'exceptions Java.

Autre différence : en JS on peut lancer **n'importe quoi** (`throw "oops"`, `throw 42`), d'où `catch (e: unknown)`.

## Énoncé
Dans `exercise.ts` :
1. **Result** : `ok(value)`, `err(error)`, `map`, `mapErr`, `flatMap`, `match(r, { ok, err })`, `unwrapOr(r, fallback)`, `combine(results)` (tous les `ok` → `ok` du tableau des valeurs ; sinon la **première** erreur).
2. `tryCatch(fn, onError)` et `fromPromise(promise, onError)` : convertissent une exception (synchrone ou rejet) en `Err`.
3. `toError(e: unknown): Error` : renvoie `e` si c'est une `Error` ; une chaîne devient `new Error(chaîne)` ; toute autre valeur devient `new Error("Erreur non standard", { cause: e })`.
4. **Hiérarchie** : `AppError` (abstraite, `code`, `cause` optionnelle, `name` = nom de la classe), `NotFoundError` (`code: "NOT_FOUND"`), `ValidationError` (`code: "VALIDATION"`, `fields: Record<string, string>`), `ConflictError` (`code: "CONFLICT"`). `httpStatusOf(e: unknown)` : 404, 400, 409, sinon 500.
5. **Cas d'usage** : `transfer(accounts, from, to, amount)` renvoie `Result<{ from: number; to: number }, TransferError>` (soldes après virement), avec `TransferError` une union discriminée :
   `{ type: "SameAccount" }`, `{ type: "InvalidAmount"; amount }`, `{ type: "AccountNotFound"; id }`, `{ type: "InsufficientFunds"; balance; requested }`.
   Ne mute pas `accounts` (une `ReadonlyMap<string, number>`). Vérifications dans cet ordre : même compte, montant (entier > 0), comptes existants (source puis destination), fonds.
6. `describeTransferError(e)` : message français, `switch` **exhaustif** (voir tests pour les textes exacts).

## Contraintes
- Pas de `any`. Dans `toError`, pas de cast.

## Lancer la moulinette
```bash
npm run check -- 35
```

## Indices
<details><summary>Indice 1</summary>

```ts
export type Result<T, E> = { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: E };
export const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
```
`never` en type d'erreur : un `ok` est compatible avec n'importe quel `Result<T, E>`.
</details>
<details><summary>Indice 2 — name automatique</summary>

Dans le constructeur d'`AppError` : `this.name = new.target.name;` (`new.target` est la classe réellement instanciée).
</details>

## Questions d'entretien liées
- Exceptions ou `Result` : comment choisis-tu ?
- Pourquoi `catch (e)` est-il typé `unknown` ? Comment le traiter ?
- À quoi sert `cause` ?
