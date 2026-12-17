# 15 — Promesses : les bases solides
★ Prioritaire · ⏱ ~50 min · Niveau : fondamental

## Objectif
Créer des promesses à la main, convertir une API à callbacks, gérer un timeout proprement, et réécrire un « callback hell » en `async/await` lisible.

## Le pont depuis Java
| Java | TS |
|---|---|
| `CompletableFuture<T>` | `Promise<T>` |
| `thenApply` / `thenCompose` | `.then` (les deux à la fois : si le callback renvoie une promesse, elle est « aplatie ») |
| `exceptionally` | `.catch` |
| `future.get()` (bloquant) | `await` (non bloquant, ne s'utilise que dans une fonction `async`) |
| `CompletableFuture.allOf` | `Promise.all` |
| `orTimeout` | rien de natif pour une promesse quelconque : à écrire (cet exo) |

Une promesse démarre **immédiatement** à sa création (contrairement à un `Supplier`) et ne peut pas être annulée (voir exo 19).

## Énoncé
Dans `exercise.ts` :
1. `sleep(ms)` : promesse résolue après `ms` millisecondes.
2. `promisify(fn)` : transforme une fonction dont le dernier argument est un callback `(err, result)` en fonction qui renvoie une promesse. Typage : les arguments (sans le callback) et le type du résultat doivent être inférés.
3. `TimeoutError` (classe, `name = "TimeoutError"`) et `withTimeout(promise, ms)` : rejette avec `TimeoutError` si la promesse n'est pas réglée à temps. **Le timer doit être nettoyé** dès que la promesse se règle (sinon il maintient le process en vie).
4. `getInvoicesForUser(userId)` : avec l'API de `legacy-api.ts`, récupère l'utilisateur, ses commandes, puis les factures de toutes ses commandes **en parallèle**. Renvoie `{ user, invoices }`. Toute erreur doit être propagée (promesse rejetée).

## Contraintes
- N'utilise pas `util.promisify` de Node. Pas de `any`.

## Exemples
```ts
const getUserP = promisify(getUser);    // (id: string) => Promise<User>
await withTimeout(sleep(1000), 10);     // rejette : TimeoutError
```

## Lancer la moulinette
```bash
npm run check -- 15
```

## Indices
<details><summary>Indice 1 — promisify</summary>

```ts
export function promisify<A extends unknown[], R>(
  fn: (...args: [...A, NodeCallback<R>]) => void,
): (...args: A) => Promise<R>
```
Dans l'implémentation : `new Promise((resolve, reject) => fn(...args, (err, result) => ...))`. Le résultat est `R | undefined` dans le type du callback : comment le gérer proprement ?
</details>
<details><summary>Indice 2 — withTimeout</summary>

`Promise.race([promise, timeoutPromise])` fonctionne mais oublie le timer. Utilise `new Promise` + `setTimeout` + `promise.then(..., ...)` + `clearTimeout`, ou `.finally(() => clearTimeout(t))`.
</details>
<details><summary>Indice 3 — parallèle</summary>

`await Promise.all(orders.map((o) => getInvoiceP(o.id)))`. Un `for...of` avec `await` dedans serait séquentiel : 3 commandes = 3 × 20 ms au lieu de 20 ms.
</details>

## Questions d'entretien liées
- Que se passe-t-il si une promesse est rejetée et que personne ne fait de `catch` ?
- `await` dans une boucle `for` : séquentiel ou parallèle ? Et dans `forEach` ?
- Différence entre `return promise` et `return await promise` dans un `try` ?
