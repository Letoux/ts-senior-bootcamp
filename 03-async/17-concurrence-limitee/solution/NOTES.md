# Notes — 17 Concurrence limitée

## Pourquoi cette solution
- **Pool de workers** (`mapConcurrent`) : `limit` boucles asynchrones qui piochent dans un index partagé. Simple, sans file explicite, et l'ordre des résultats est garanti par l'index `i`. `next++` n'a pas de problème de concurrence : en JS, aucun autre code ne s'exécute entre deux instructions synchrones.
- **Arrêt à la première erreur** : un drapeau `failed` empêche les workers de prendre une nouvelle tâche ; les tâches déjà en cours se terminent (on ne peut pas les interrompre sans `AbortSignal`).
- **Limiteur** (`createLimiter`) : un sémaphore asynchrone. La file contient des fonctions « démarre-moi » ; `finally` libère la place dans tous les cas. `Promise.resolve().then(task)` transforme une exception synchrone en rejet au lieu de casser le compteur `active`.
- `Object.defineProperties` avec des *getters* expose un état vivant sur la fonction.

## Pièges
- `for (const x of items) await fn(x)` : séquentiel (concurrence 1).
- `Promise.all(items.map(fn))` : concurrence illimitée → saturation de l'API, du pool de connexions, de la mémoire.
- Découper en paquets (`chunk` puis `Promise.all` par paquet) marche, mais chaque paquet attend son élément le plus lent : un pool est plus efficace.

## Questions d'entretien
- *« Et si on veut aussi limiter à X requêtes par seconde ? »* — C'est du rate limiting (token bucket, exo 47), complémentaire.
- *« Que fait `p-limit` ? »* — Exactement `createLimiter`.
