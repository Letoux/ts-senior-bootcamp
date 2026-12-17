# 16 — Réimplémenter les combinateurs de promesses
★ Prioritaire · ⏱ ~60 min · Niveau : intermédiaire

## Objectif
Réécrire `Promise.all`, `allSettled`, `race` et `any` pour comprendre **exactement** leur comportement (ordre, erreurs, cas vides) et leur typage. Exercice de live coding très fréquent.

## Le pont depuis Java
| JS | Java |
|---|---|
| `Promise.all` | `CompletableFuture.allOf` + récupération des résultats (mais `all` échoue **dès la première** erreur) |
| `Promise.allSettled` | attendre tout, succès ou échec |
| `Promise.race` | `CompletableFuture.anyOf` (premier réglé, succès **ou** échec) |
| `Promise.any` | premier **succès** ; si tout échoue : `AggregateError` |

## Énoncé
Dans `exercise.ts`, sans utiliser `Promise.all`, `Promise.allSettled`, `Promise.race`, `Promise.any` :
1. `all(values)` : résultats **dans l'ordre d'entrée** (pas dans l'ordre de résolution) ; rejette avec la première erreur ; tableau vide → `[]`. Les valeurs non-promesses sont acceptées.
2. `allSettled(values)` : `{ status: "fulfilled", value }` ou `{ status: "rejected", reason }`, dans l'ordre d'entrée.
3. `race(values)` : se règle comme la première promesse réglée.
4. `any(values)` : premier succès ; si tous échouent, rejette avec un `AggregateError` dont `errors` respecte l'ordre d'entrée. Tableau vide → rejet immédiat.
5. **Typage** : avec un tuple en entrée, `all` renvoie un tuple typé : `all([1, Promise.resolve("a")])` → `Promise<[number, string]>`.

## Contraintes
- Pas de `any` (le type !) ni de `as unknown as`.

## Lancer la moulinette
```bash
npm run check -- 16
```

## Indices
<details><summary>Indice 1 — structure</summary>

```ts
return new Promise((resolve, reject) => {
  const results = new Array(values.length);
  let remaining = values.length;
  if (remaining === 0) return resolve([]);
  values.forEach((v, i) => {
    Promise.resolve(v).then((x) => { results[i] = x; if (--remaining === 0) resolve(results); }, reject);
  });
});
```
`Promise.resolve(v)` transforme une valeur quelconque en promesse.
</details>
<details><summary>Indice 2 — typage du tuple</summary>

```ts
export function all<T extends readonly unknown[] | []>(values: T): Promise<{ -readonly [K in keyof T]: Awaited<T[K]> }>
```
Le `| []` aide TS à inférer un tuple plutôt qu'un tableau. Le type mappé sur un tuple produit un tuple.
</details>

## Questions d'entretien liées
- `Promise.all` rejette dès la première erreur : que deviennent les autres promesses ?
- Différence entre `race` et `any` ? Cas d'usage de chacun ?
