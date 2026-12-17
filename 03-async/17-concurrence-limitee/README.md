# 17 — Limiter la concurrence
★ Prioritaire · ⏱ ~60 min · Niveau : intermédiaire

## Objectif
Exécuter beaucoup de tâches asynchrones **N à la fois** : appeler une API tierce limitée, traiter des fichiers, migrer des données. `Promise.all` sur 10 000 éléments lance 10 000 requêtes simultanées : c'est le bug classique.

## Le pont depuis Java
En Java : `Executors.newFixedThreadPool(n)` + `invokeAll`, ou un `Semaphore`. En Node, pas de threads : on construit un **pool de promesses** (des « workers » logiques qui piochent dans une file) ou un sémaphore asynchrone.

## Énoncé
Dans `exercise.ts` :
1. `mapConcurrent(items, limit, fn)` :
   - au plus `limit` appels de `fn` en cours en même temps ;
   - résultats **dans l'ordre d'entrée** ;
   - dès qu'une tâche échoue, la promesse est rejetée avec cette erreur et **aucune nouvelle tâche** n'est lancée ;
   - `fn` reçoit `(item, index)` ;
   - `RangeError` (promesse rejetée) si `limit` n'est pas un entier ≥ 1.
2. `createLimiter(concurrency)` : renvoie une fonction `limit(task)` qui exécute `task` (fonction renvoyant une promesse) dès qu'une place est libre, et renvoie sa promesse. Ordre FIFO. Propriétés en lecture : `activeCount`, `pendingCount`. Une tâche qui échoue libère sa place.

## Contraintes
- Pas de bibliothèque (`p-limit`, `p-map`…). Pas de `any`.

## Exemples
```ts
const pages = await mapConcurrent(urls, 5, (url) => fetch(url).then((r) => r.text()));
const limit = createLimiter(2);
await Promise.all(ids.map((id) => limit(() => api.get(id))));
```

## Lancer la moulinette
```bash
npm run check -- 17
```

## Indices
<details><summary>Indice 1 — mapConcurrent avec des workers</summary>

Un index partagé `next = 0`. Lance `min(limit, items.length)` workers, chacun fait :
```ts
while (next < items.length && !failed) { const i = next++; results[i] = await fn(items[i], i); }
```
Pas de problème de concurrence sur `next++` : le JS est mono-thread et rien ne s'intercale entre la lecture et l'incrément.
</details>
<details><summary>Indice 2 — createLimiter</summary>

Une file de fonctions « démarre-moi ». `limit(task)` renvoie `new Promise((resolve, reject) => { queue.push(() => task().then(resolve, reject).finally(() => { active--; next(); })); next(); })`.
</details>

## Questions d'entretien liées
- Comment appeler une API limitée à 10 requêtes simultanées pour 5 000 éléments ?
- Différence entre limiter la concurrence et limiter le débit (rate limiting, exo 47) ?
