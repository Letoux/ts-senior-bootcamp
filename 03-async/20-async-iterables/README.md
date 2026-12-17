# 20 — Itérables asynchrones : pagination et flux
⏱ ~60 min · Niveau : intermédiaire

## Objectif
Consommer une API paginée comme un simple flux d'éléments avec `async function*` et `for await`, puis le transformer (lots, `map` concurrent) sans jamais tout charger en mémoire.

## Le pont depuis Java
L'équivalent serait un `Flux` (Reactor) ou un `Stream` alimenté par un `Spliterator` qui fait des appels réseau. En JS, c'est natif : un **générateur asynchrone** `async function*` produit des valeurs avec `yield` et peut faire des `await` entre deux. Le consommateur tire les valeurs avec `for await (const x of source)`. C'est du *pull* : le producteur ne va pas plus vite que le consommateur (contre-pression gratuite).

## Énoncé
Dans `exercise.ts` :
1. `paginate(fetchPage)` : `fetchPage(cursor?)` renvoie `{ items, nextCursor }` (`nextCursor: null` = dernière page). Génère tous les éléments, page après page, en ne demandant une page **que lorsque la précédente est consommée**.
2. `takeAsync(source, n)` : les `n` premiers éléments ; arrête la source ensuite (pas de page supplémentaire).
3. `batch(source, size)` : regroupe en tableaux de `size` (le dernier peut être plus petit).
4. `mapAsync(source, fn, concurrency)` : applique `fn` (asynchrone) avec au plus `concurrency` appels en cours, **en conservant l'ordre**. Doit commencer à produire des résultats avant d'avoir lu toute la source.
5. `collect(source)` : tout dans un tableau.

## Contraintes
- Pas de `any`. Ne jamais lire toute la source avant de produire (sauf `collect`).

## Exemples
```ts
for await (const user of takeAsync(paginate(api.listUsers), 50)) { ... }
for await (const group of batch(paginate(api.listUsers), 100)) await db.insertMany(group);
```

## Lancer la moulinette
```bash
npm run check -- 20
```

## Indices
<details><summary>Indice 1 — paginate</summary>

```ts
let cursor: string | undefined;
do { const page = await fetchPage(cursor); yield* page.items; cursor = page.nextCursor ?? undefined; } while (cursor !== undefined);
```
</details>
<details><summary>Indice 2 — mapAsync ordonné</summary>

Garde une file de promesses en cours (dans l'ordre de lecture). Tant que la file est pleine, `yield await queue.shift()`. À la fin de la source, vide la file. L'ordre de sortie est celui de la file.
</details>

## Questions d'entretien liées
- Comment parcourir 10 millions de lignes d'une API ou d'une base sans exploser la mémoire ?
- Qu'est-ce que la contre-pression (backpressure) ?
