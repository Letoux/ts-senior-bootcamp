# 21 — Conditions de course en JS mono-thread
★ Prioritaire · ⏱ ~75 min · Niveau : avancé

## Objectif
Comprendre que « mono-thread » ne veut pas dire « sans race condition », et savoir protéger une section critique asynchrone (mutex), sérialiser par clé, et fusionner des requêtes identiques (*single flight*).

## Le pont depuis Java
En Java, deux threads peuvent s'entrelacer **n'importe où** ; on protège avec `synchronized`, `ReentrantLock`, des `Atomic*`. En JS, un bloc synchrone n'est jamais interrompu… mais chaque **`await` est un point où d'autres tâches s'intercalent**. Le pattern *check-then-act* coupé par un `await` est donc aussi dangereux qu'en Java. Voir `BuggyInventoryService` dans `inventory.ts` : 10 réservations simultanées sur un stock de 5 réussissent toutes.

## Énoncé
Dans `exercise.ts` :
1. `Mutex` : `runExclusive(fn)` exécute `fn` (asynchrone) quand le verrou est libre, dans l'ordre d'arrivée (FIFO), et libère le verrou **même si `fn` échoue**. `isLocked` indique si une tâche est en cours.
2. `KeyedMutex` : un verrou **par clé** (`runExclusive(key, fn)`) : deux clés différentes ne se bloquent pas. Les verrous inutilisés sont supprimés (`size` = nombre de clés ayant des tâches en cours ou en attente).
3. `singleFlight(fn)` : renvoie une fonction `(key) => Promise<V>` qui, si un appel pour la même clé est **déjà en cours**, renvoie la même promesse au lieu de rappeler `fn`. Une fois réglée (succès ou échec), l'appel suivant relance `fn`.
4. `SafeInventoryService.reserve(sku, qty)` : corrige le bug avec un verrou par SKU. Lève `OutOfStockError` si le stock est insuffisant.

## Contraintes
- Pas de bibliothèque (`async-mutex`…). Pas de `any`.

## Exemples
```ts
const mutex = new Mutex();
await Promise.all([1, 2, 3].map((i) => mutex.runExclusive(async () => { /* une seule à la fois */ })));

const getConfig = singleFlight((env: string) => fetchConfig(env));
await Promise.all([getConfig("prod"), getConfig("prod")]); // un seul fetchConfig
```

## Lancer la moulinette
```bash
npm run check -- 21
```

## Indices
<details><summary>Indice 1 — Mutex par chaînage de promesses</summary>

Garde la promesse de la dernière tâche (`tail`). Une nouvelle tâche s'exécute après `tail` : `const run = tail.then(fn)` (en ignorant l'erreur de la précédente) ; puis `tail = run.catch(() => {})`.
</details>
<details><summary>Indice 2 — KeyedMutex</summary>

Une `Map<string, { tail: Promise<void>; count: number }>`. Incrémente `count` à l'entrée, décrémente à la sortie, supprime l'entrée à 0.
</details>
<details><summary>Indice 3 — singleFlight</summary>

Une `Map<K, Promise<V>>`. Si la clé est présente, renvoie la promesse. Sinon crée-la, stocke-la, et retire-la dans un `.finally()`… mais attention à ne retirer que **cette** promesse.
</details>

## Questions d'entretien liées
- JS est mono-thread : comment peut-il y avoir une race condition ?
- Le mutex en mémoire suffit-il si l'application tourne sur 3 instances ? (Non : verrou en base, `SELECT ... FOR UPDATE`, mise à jour conditionnelle `UPDATE ... WHERE stock >= ?`, verrou distribué, ou verrouillage optimiste avec version.)
- Qu'est-ce que le *cache stampede* et comment `singleFlight` aide-t-il ?
